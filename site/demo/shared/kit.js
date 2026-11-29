// Shared browser code for the Splise demos at /demo/invoices, /demo/logistics, /demo/quotes, /demo/email
// and /demo/reports. Each page calls start(config). The kit sends the chosen document to /api/read and
// renders what comes back: a mock system screen where a person clears every flag before releasing.
// The checks themselves run on the server (site/api/_lib); this file only draws and tracks decisions.

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => (n == null || n === '' || !Number.isFinite(Number(n)) ? '' : Number(n).toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

export function start(cfg) {
  const state = { doc: null, busy: false, data: null, rows: [], checks: [], released: false, config: null };
  const root = $('#demo-root');
  const own = cfg.own || {};

  root.innerHTML = `
  <section class="wrap step" aria-labelledby="pick-h">
    <h2 id="pick-h"><span class="num mono">1</span> ${esc(cfg.pickTitle)}</h2>
    <div class="picker" id="picker"></div>
    ${own.file || own.paste ? `<div class="own${own.file && own.paste ? '' : ' own-one'}">
      ${own.file ? `<div class="own-card">
        <h3>Upload your own</h3>
        <p class="muted small">PDF up to 3 pages, or a JPG, PNG or WebP photo. 3 MB max. Please use a sample, or black out prices and names first: the file goes to the model provider for this one read. We don't store it.</p>
        <label class="file-btn btn btn-ghost"><input type="file" id="file" accept="application/pdf,image/png,image/jpeg,image/webp">Choose a file</label>
      </div>` : ''}
      ${own.paste ? `<div class="own-card">
        <h3>${esc(own.pasteTitle || 'Paste your own')}</h3>
        ${own.pasteNote ? `<p class="muted small">${own.pasteNote}</p>` : ''}
        <textarea id="paste" rows="5" placeholder="${esc(own.pastePlaceholder || '')}" maxlength="12000"></textarea>
        <button class="btn btn-ghost" type="button" id="use-paste">Use this text</button>
      </div>` : ''}
    </div>` : ''}
  </section>

  <section class="wrap step" id="run" hidden aria-labelledby="run-h">
    <h2 id="run-h"><span class="num mono">2</span> ${esc(cfg.runTitle)}</h2>
    <div class="run-bar">
      <div><div class="doc-name" id="doc-name"></div><div class="muted small" id="doc-meta"></div></div>
      <button class="btn" type="button" id="read-btn">${esc(cfg.runButton)}</button>
    </div>
    <p class="status" id="status" role="status" aria-live="polite"></p>
  </section>

  <section class="step-wide" id="result" hidden aria-labelledby="res-h">
    <div class="wrap">
      <h2 id="res-h"><span class="num mono">3</span> ${esc(cfg.checkTitle)}</h2>
      <p class="muted">${esc(cfg.checkNote)}</p>
    </div>
    <div class="wrap split">
      <div class="source">
        <div class="pane-head">${esc(cfg.sourceLabel || 'Source document')} <span class="tag" id="src-tag"></span></div>
        <div class="source-body" id="source-body"></div>
      </div>
      <div class="erp" id="erp" aria-label="Mock system screen">
        <div class="erp-title"><span><span id="erp-screen"></span> · <span id="erp-state"></span></span><span class="erp-mock">Mock screen</span></div>
        <div class="erp-head" id="erp-head"></div>
        <div id="erp-draft"></div>
        <div id="erp-table"></div>
        <div class="checks" id="erp-checks"></div>
        <div class="erp-foot">
          <div class="erp-totals" id="erp-totals"></div>
          <div class="erp-keys">
            <button type="button" class="fkey" id="reset-btn"><b>F4</b> Start over</button>
            <button type="button" class="fkey fkey-go" id="release-btn" disabled><b>F10</b> <span id="release-label"></span></button>
          </div>
        </div>
        <div class="erp-msg" id="erp-msg" role="status" aria-live="polite"></div>
      </div>
    </div>
    <div class="wrap">
      <details class="raw"><summary>What the model returned for this run (raw)</summary><pre class="mono" id="raw"></pre></details>
    </div>
  </section>`;

  // ---------- pick ----------
  $('#picker').innerHTML = cfg.samples.map((s) => `
    <button type="button" class="card" data-id="${s.id}" aria-pressed="false">
      <span class="card-kind">${esc(s.label)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.blurb)}</p>
      <span class="tag">Sample, not a client job</span>
    </button>`).join('');
  $('#picker').addEventListener('click', async (e) => {
    const b = e.target.closest('.card');
    if (!b || state.busy) return;
    const s = cfg.samples.find((x) => x.id === b.dataset.id);
    const res = await fetch(s.file);
    const doc = { kind: s.kind, name: s.title, mediaType: s.mediaType, sample: true, label: s.label };
    if (s.kind === 'text') doc.text = await res.text();
    else {
      const blob = await res.blob();
      doc.data = await toBase64(blob);
      doc.url = URL.createObjectURL(blob);
      doc.size = blob.size;
    }
    choose(doc, b);
  });

  function toBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(',')[1]);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  function choose(doc, card) {
    if (state.doc?.url && state.doc.url !== doc.url) URL.revokeObjectURL(state.doc.url);
    state.doc = doc;
    document.querySelectorAll('.card').forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
    $('#run').hidden = false;
    $('#doc-name').textContent = doc.name;
    const meta = doc.kind === 'text' ? `Text · ${doc.text.length.toLocaleString()} characters` : `${doc.kind === 'pdf' ? 'PDF' : 'Image'} · ${(doc.size / 1024).toFixed(0)} KB`;
    $('#doc-meta').textContent = `${meta}${doc.sample ? ' · Sample, not a client job' : ' · yours'}`;
    setStatus('');
    $('#result').hidden = true;
    $('#read-btn').disabled = !state.config?.configured;
    $('#run').scrollIntoView({ behavior: smooth(), block: 'center' });
  }

  if (own.file) $('#file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
    const isImg = /^image\/(png|jpeg|webp)$/.test(f.type);
    if (!isPdf && !isImg) return setStatus('<span class="err">Use a PDF, JPG, PNG or WebP file.</span>', true);
    if (f.size > 3 * 1024 * 1024) return setStatus('<span class="err">That file is over 3 MB.</span>', true);
    choose({ kind: isPdf ? 'pdf' : 'image', name: f.name, mediaType: isPdf ? 'application/pdf' : f.type, data: await toBase64(f), url: URL.createObjectURL(f), size: f.size, sample: false, label: isPdf ? 'Your PDF' : 'Your image' }, null);
  });
  if (own.paste) $('#use-paste').addEventListener('click', () => {
    const t = $('#paste').value.trim();
    if (t.length < 10) return setStatus('<span class="err">Paste a bit more first.</span>', true);
    choose({ kind: 'text', name: own.pasteName || 'Pasted text', text: t, sample: false, label: 'Your text' }, null);
  });

  function setStatus(html, show) {
    $('#status').innerHTML = html;
    if (show) $('#run').hidden = false;
  }

  async function loadConfig() {
    try { state.config = await (await fetch('/api/read', { cache: 'no-store' })).json(); } catch { state.config = { configured: false }; }
    if (!state.config.configured) {
      const b = $('#config-banner');
      b.hidden = false;
      b.textContent = 'AI is not configured on this deployment, so the button in step 2 is off. Nothing on this page will show model output until it is.';
    } else $('#foot-model').textContent = `Model: ${state.config.model} via Vercel AI Gateway`;
    if (state.doc) $('#read-btn').disabled = !state.config.configured;
  }

  // ---------- read ----------
  async function read() {
    if (!state.doc || state.busy) return;
    state.busy = true;
    $('#read-btn').disabled = true;
    setStatus(`<span class="spinner" aria-hidden="true"></span>${esc(cfg.busyText || 'Reading the document…')}`);
    const d = state.doc;
    const body = d.kind === 'text' ? { demo: cfg.demo, kind: 'text', text: d.text } : { demo: cfg.demo, kind: d.kind, mediaType: d.mediaType, data: d.data };
    const t0 = performance.now();
    let res, out;
    try {
      res = await fetch('/api/read', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      out = await res.json();
    } catch { out = { message: 'The request failed. Check your connection and try again.' }; }
    const elapsed = (performance.now() - t0) / 1000;
    state.busy = false;
    $('#read-btn').disabled = false;
    if (!res || !res.ok) return setStatus(`<span class="err">${esc(out?.message || 'Something went wrong.')}</span> Nothing was read.`);
    state.data = out;
    state.released = false;
    const v = out.view;
    state.rows = (v.table?.rows || []).map((r) => ({ ...r, cells: { ...r.cells }, orig: { ...r.cells }, open: r.status === 'flag', choice: '' }));
    state.checks = v.checks.map((c) => ({ ...c, choice: '' }));
    setStatus(`<span class="ok">Done in ${elapsed.toFixed(1)} s</span> <span class="muted">· measured on this run, request to answer (model call ${(out.timing.modelMs / 1000).toFixed(1)} s, checks ${out.timing.checkMs} ms) · ${esc(v.summary)}</span>`);
    render();
    $('#result').hidden = false;
    $('#result').scrollIntoView({ behavior: smooth() });
  }

  // ---------- source ----------
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
  async function renderPdf(body, d) {
    body.innerHTML = `<p class="pdf-note small muted"><a href="${d.url}" target="_blank" rel="noopener">Open the PDF in a new tab</a></p>`;
    try {
      const pdfjs = await import(PDFJS + 'pdf.min.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
      const pdf = await pdfjs.getDocument({ data: Uint8Array.from(atob(d.data), (c) => c.charCodeAt(0)) }).promise;
      for (let i = 1; i <= Math.min(pdf.numPages, 3); i++) {
        const page = await pdf.getPage(i);
        const base = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: (Math.max(body.clientWidth, 320) / base.width) * (window.devicePixelRatio || 1) });
        const c = document.createElement('canvas');
        c.width = vp.width; c.height = vp.height; c.className = 'pdf-page';
        c.setAttribute('aria-label', `Page ${i} of the source PDF`);
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        body.appendChild(c);
      }
    } catch { body.insertAdjacentHTML('beforeend', `<iframe title="Source PDF" src="${d.url}#view=FitH"></iframe>`); }
  }

  function renderSource() {
    const d = state.doc;
    $('#src-tag').textContent = d.sample ? 'Sample, not a client job' : d.label;
    const body = $('#source-body');
    if (d.kind === 'pdf') renderPdf(body, d);
    else if (d.kind === 'image') body.innerHTML = `<img alt="Source document image" src="${d.url}">`;
    else body.innerHTML = `<pre>${esc(d.text)}</pre>`;
  }

  // ---------- mock screen ----------
  const pill = (s) => ({ ok: '<span class="pill pill-ok">OK</span>', flag: '<span class="pill pill-flag">Check</span>', done: '<span class="pill pill-done">Decided</span>', removed: '<span class="pill pill-off">Left out</span>' }[s] || '');

  function render() {
    const v = state.data.view;
    $('#erp').classList.toggle('released', state.released);
    $('#erp-screen').textContent = v.screen;
    $('#erp-state').textContent = state.released ? v.stateDone : v.stateDraft;
    $('#release-label').textContent = v.release.label;
    renderSource();
    $('#erp-head').innerHTML = v.fields.map((f) => `<div class="fld ${f.full ? 'full' : f.wide ? 'wide' : ''}"><span class="lbl">${esc(f.label)}${f.status === 'ok' ? ' <span class="pill pill-ok">Matched</span>' : f.status === 'flag' ? ' <span class="pill pill-flag">Check</span>' : ''}</span><div class="val${f.full ? ' wrapv' : ''}" title="${esc(f.value)}">${esc(f.value || '—')}</div></div>`).join('');
    $('#erp-draft').innerHTML = v.draft ? `<div class="draft"><label for="draft-text">${esc(v.draft.label)} <span class="muted">· ${esc(v.draft.meta || '')}</span></label><textarea id="draft-text" rows="${Math.min(16, Math.max(8, v.draft.text.split('\n').length + 3))}">${esc(v.draft.text)}</textarea><p class="small muted">You can edit this. The checks below ran on the draft as the model wrote it.</p></div>` : '';
    $('#raw').textContent = JSON.stringify({ model: state.data.model, usage: state.data.usage, timing: state.data.timing, extracted: state.data.extracted }, null, 2);
    renderTable();
    renderChecks();
    foot();
  }

  function renderTable() {
    const t = state.data.view.table;
    if (!t) { $('#erp-table').innerHTML = ''; return; }
    const n = t.cols.length + 1;
    const body = state.rows.map((r, i) => {
      const cls = r.status === 'flag' ? 'is-review' : r.status === 'removed' ? 'is-removed' : '';
      const tds = t.cols.map((c) => {
        const raw = r.cells[c.k];
        const val = c.k === 'n' ? r.n : c.money ? money(raw) : raw ?? '';
        if (c.k === 'desc' || c.k === 'fact') return `<td class="desc">${esc(val)}${r.src ? `<span class="po">${esc(r.src)}</span>` : ''}</td>`;
        return `<td class="${c.r ? 'r' : ''}${c.k === 'source' || c.k === 'customer' || c.k === 'what' || c.k === 'reason' ? ' sansv' : ''}">${esc(val)}</td>`;
      }).join('');
      const row = `<tr class="row ${cls}" data-i="${i}" aria-expanded="${r.open}">${tds}<td>${pill(r.status)}</td></tr>`;
      if (!r.open) return row;
      const why = `<ul class="why">${[...r.reasons, ...(r.choice ? [`You chose: ${r.choice}.`] : [])].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
      let fix = '';
      if (!state.released) {
        if (r.status === 'flag') fix = `<div class="fix">${r.options.map((o, k) => `<button type="button" class="${k === 0 ? 'go' : ''}" data-row="${i}" data-opt="${k}">${esc(o.label)}</button>`).join('')}</div>`;
        else if (r.options?.length) fix = `<div class="fix"><button type="button" data-row="${i}" data-opt="reopen">Change this decision</button></div>`;
      }
      return row + `<tr class="detail ${r.status === 'flag' ? '' : 'okd'}"><td colspan="${n}">${why}${fix}</td></tr>`;
    }).join('');
    $('#erp-table').innerHTML = `${t.title ? `<div class="tbl-title">${esc(t.title)}</div>` : ''}<div class="erp-grid-wrap"><table class="erp-grid"><thead><tr>${t.cols.map((c) => `<th class="${c.r ? 'r' : ''}">${esc(c.label)}</th>`).join('')}<th>Status</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }

  function renderChecks() {
    $('#erp-checks').innerHTML = `<div class="tbl-title">Checks run by code</div>` + state.checks.map((c, i) => {
      const buttons = !state.released && c.status === 'flag' ? `<div class="fix">${c.options.map((o, k) => `<button type="button" class="${k === 0 ? 'go' : ''}" data-check="${i}" data-opt="${k}">${esc(o.label)}</button>`).join('')}</div>`
        : !state.released && c.status === 'done' ? `<div class="fix"><button type="button" data-check="${i}" data-opt="reopen">Change this decision</button></div>` : '';
      return `<div class="check ${c.status}"><div class="check-head">${pill(c.status)}<b>${esc(c.title)}</b></div><p>${esc(c.detail)}${c.choice ? ` <span class="chose">You chose: ${esc(c.choice)}.</span>` : ''}</p>${buttons}</div>`;
    }).join('');
  }

  function foot() {
    const v = state.data.view;
    const active = state.rows.filter((r) => r.status !== 'removed');
    const rowFlags = state.rows.filter((r) => r.status === 'flag').length;
    const checkFlags = state.checks.filter((c) => c.status === 'flag').length;
    const bits = [];
    if (v.table) bits.push(`<span>${esc(v.table.title ? 'Rows' : 'Lines')} ${active.length}</span>`);
    bits.push(`<span>To check ${rowFlags + checkFlags}</span>`);
    if (v.table?.sum) bits.push(`<span>${esc(v.table.sum.label)} ${money(active.reduce((s, r) => s + (Number(r.cells[v.table.sum.k]) || 0), 0))}</span>`);
    if (v.totalsNote) bits.push(`<span class="muted">${esc(v.totalsNote)}</span>`);
    $('#erp-totals').innerHTML = bits.join('');
    const draftOk = !v.draft || ($('#draft-text')?.value || '').trim().length > 0;
    const ready = !state.released && rowFlags + checkFlags === 0 && draftOk;
    $('#release-btn').disabled = !ready;
    if (!state.released) {
      const todo = [rowFlags ? `${rowFlags} line${rowFlags > 1 ? 's' : ''}` : '', checkFlags ? `${checkFlags} check${checkFlags > 1 ? 's' : ''}` : ''].filter(Boolean).join(' and ');
      $('#erp-msg').innerHTML = todo ? `<span class="muted">${todo} to decide before you can ${esc(v.release.label.toLowerCase())}.</span>` : '<span class="muted">Nothing left to decide. Ready when you are.</span>';
    }
  }

  $('#erp').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-opt]');
    if (b && b.dataset.row != null) {
      const r = state.rows[+b.dataset.row];
      if (b.dataset.opt === 'reopen') { r.status = 'flag'; r.cells = { ...r.orig }; r.choice = ''; r.open = true; }
      else {
        const o = r.options[+b.dataset.opt];
        r.cells = { ...r.orig, ...(o.patch || {}) };
        r.status = o.remove ? 'removed' : 'done';
        r.choice = o.label;
        r.open = false;
      }
      renderTable(); foot();
      return;
    }
    if (b && b.dataset.check != null) {
      const c = state.checks[+b.dataset.check];
      if (b.dataset.opt === 'reopen') { c.status = 'flag'; c.choice = ''; } else { c.status = 'done'; c.choice = c.options[+b.dataset.opt].label; }
      renderChecks(); foot();
      return;
    }
    const tr = e.target.closest('tr.row');
    if (tr) { const r = state.rows[+tr.dataset.i]; r.open = !r.open; renderTable(); }
  });
  $('#erp').addEventListener('input', (e) => { if (e.target.id === 'draft-text') foot(); });

  function release() {
    const v = state.data.view;
    state.released = true;
    state.rows.forEach((r) => (r.open = false));
    const text = $('#draft-text')?.value;
    render();
    if (text != null && $('#draft-text')) { $('#draft-text').value = text; $('#draft-text').readOnly = true; }
    $('#release-btn').disabled = true;
    const d = new Date();
    const zone = new Intl.DateTimeFormat([], { timeZoneName: 'short' }).formatToParts(d).find((p) => p.type === 'timeZoneName')?.value || '';
    $('#erp-msg').innerHTML = `<span class="done">${esc(v.stateDone)} at ${esc(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))} ${esc(zone)}, in this browser only.</span> ${esc(v.release.done)}`;
  }

  $('#release-btn').addEventListener('click', release);
  $('#reset-btn').addEventListener('click', () => { $('#result').hidden = true; setStatus(''); window.scrollTo({ top: 0 }); });
  document.addEventListener('keydown', (e) => {
    if ($('#result').hidden) return;
    if (e.key === 'F10' && !$('#release-btn').disabled) { e.preventDefault(); release(); }
    if (e.key === 'F4') { e.preventDefault(); $('#reset-btn').click(); }
  });
  $('#read-btn').addEventListener('click', read);
  loadConfig();
}
