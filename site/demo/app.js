// Splise PO intake demo — browser side.
// Sends the chosen document to /api/extract, then lets a person check, fix and release the draft.
import { CATALOG, CUSTOMERS, YARD } from '/demo/catalog.js';
import { resolveUom, findItem } from '/demo/match.js';

const SAMPLES = [
  { id: 'hollow-oak', file: '/demo/samples/hollow-oak-po-24-1187.pdf', kind: 'pdf', mediaType: 'application/pdf', label: 'Typed PDF', title: 'Hollow Oak Builders · PO 24-1187', blurb: 'A clean framing package. Most lines carry the yard’s item numbers or the builder’s own part numbers.' },
  { id: 'brightwater', file: '/demo/samples/brightwater-email.txt', kind: 'text', label: 'Email text', title: 'Brightwater Framing Co. · email', blurb: 'Typed on a phone at 6:42 am: “2x6-16 #2”, board feet, and a “3/4 t&g” with no panel type.' },
  { id: 'larkspur', file: '/demo/samples/larkspur-po-7712-scan.jpg', kind: 'image', mediaType: 'image/jpeg', label: 'Scanned image', title: 'Larkspur Custom Homes · PO 7712', blurb: 'A slightly crooked scan of a drywall and trim order, with base ordered in linear feet.' },
  { id: 'tall-timber', file: '/demo/samples/tall-timber-ttr-0459.pdf', kind: 'pdf', mediaType: 'application/pdf', label: 'PDF with exceptions', title: 'Tall Timber Remodeling · TTR-0459', blurb: 'A part number the yard doesn’t carry, “2 units”, a box of something sold each, and a 2x4 with no length.' },
];

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => (n == null || !Number.isFinite(n) ? '' : n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
const fmtQty = (n) => (n == null ? '' : Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));

const state = { doc: null, busy: false, data: null, lines: [], customer: null, released: false, config: null };

// ---------- setup ----------
function renderPicker() {
  $('#picker').innerHTML = SAMPLES.map((s) => `
    <button type="button" class="card" data-id="${s.id}" aria-pressed="false">
      <span class="card-kind">${esc(s.label)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.blurb)}</p>
      <span class="tag">Sample, not a client job</span>
    </button>`).join('');
  $('#picker').addEventListener('click', async (e) => {
    const b = e.target.closest('.card');
    if (!b || state.busy) return;
    const s = SAMPLES.find((x) => x.id === b.dataset.id);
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
}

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
  const meta = doc.kind === 'text' ? `Email text · ${doc.text.length.toLocaleString()} characters` : `${doc.kind === 'pdf' ? 'PDF' : 'Image'} · ${(doc.size / 1024).toFixed(0)} KB`;
  $('#doc-meta').textContent = `${meta}${doc.sample ? ' · Sample, not a client job' : ' · your file'}`;
  setStatus('');
  $('#result').hidden = true;
  $('#read-btn').disabled = !state.config?.configured;
  $('#run').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
}

function setupOwn() {
  $('#file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
    const isImg = /^image\/(png|jpeg|webp)$/.test(f.type);
    if (!isPdf && !isImg) return setStatus('<span class="err">Use a PDF, JPG, PNG or WebP file.</span>', true);
    if (f.size > 3 * 1024 * 1024) return setStatus('<span class="err">That file is over 3 MB.</span>', true);
    choose({ kind: isPdf ? 'pdf' : 'image', name: f.name, mediaType: isPdf ? 'application/pdf' : f.type, data: await toBase64(f), url: URL.createObjectURL(f), size: f.size, sample: false, label: isPdf ? 'Your PDF' : 'Your image' }, null);
  });
  $('#use-paste').addEventListener('click', () => {
    const t = $('#paste').value.trim();
    if (t.length < 10) return setStatus('<span class="err">Paste a bit more of the email first.</span>', true);
    choose({ kind: 'text', name: 'Pasted email text', text: t, sample: false, label: 'Your text' }, null);
  });
}

function setStatus(html, show) {
  $('#status').innerHTML = html;
  if (show) $('#run').hidden = false;
}

async function loadConfig() {
  try {
    const r = await fetch('/api/extract', { cache: 'no-store' });
    state.config = await r.json();
  } catch {
    state.config = { configured: false };
  }
  if (!state.config.configured) {
    const b = $('#config-banner');
    b.hidden = false;
    b.textContent = 'AI extraction is not configured on this deployment, so the Read button is off. Nothing on this page will show model output until it is.';
  } else {
    $('#foot-model').textContent = `Model: ${state.config.model} via Vercel AI Gateway`;
  }
}

// ---------- read ----------
async function read() {
  if (!state.doc || state.busy) return;
  state.busy = true;
  $('#read-btn').disabled = true;
  setStatus('<span class="spinner" aria-hidden="true"></span>Reading the document…');
  const d = state.doc;
  const body = d.kind === 'text' ? { kind: 'text', text: d.text } : { kind: d.kind, mediaType: d.mediaType, data: d.data };
  const t0 = performance.now();
  let res, out;
  try {
    res = await fetch('/api/extract', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    out = await res.json();
  } catch {
    out = { message: 'The request failed. Check your connection and try again.' };
  }
  const elapsed = (performance.now() - t0) / 1000;
  state.busy = false;
  $('#read-btn').disabled = false;
  if (!res || !res.ok) {
    setStatus(`<span class="err">${esc(out?.message || 'Something went wrong.')}</span> Nothing was read.`);
    return;
  }
  state.data = out;
  state.released = false;
  state.customer = out.matched.customer.acct ? { ...out.matched.customer } : { acct: '', status: 'review', reason: out.matched.customer.reason };
  state.customer.reason = out.matched.customer.reason;
  state.lines = out.matched.lines.map((l) => ({ ...l, open: l.status === 'review', note: '' }));
  const nOk = state.lines.filter((l) => l.status === 'ok').length;
  const nRev = state.lines.length - nOk;
  setStatus(`<span class="ok">Read in ${elapsed.toFixed(1)} s</span> <span class="muted">· measured on this run, request to answer (model call ${(out.timing.modelMs / 1000).toFixed(1)} s, matching ${out.timing.matchMs} ms) · ${state.lines.length} lines: ${nOk} matched, ${nRev} to check</span>`);
  renderResult();
  $('#result').hidden = false;
  $('#result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// ---------- result ----------
function renderSource() {
  const d = state.doc;
  $('#src-tag').textContent = d.sample ? 'Sample, not a client job' : d.label;
  const body = $('#source-body');
  if (d.kind === 'pdf') renderPdf(body, d);
  else if (d.kind === 'image') body.innerHTML = `<img alt="Source document image" src="${d.url}">`;
  else body.innerHTML = `<pre>${esc(d.text)}</pre>`;
}

// PDFs are drawn with pdf.js so they show on phones too; if it can't load, fall back to the browser's viewer.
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
      const scale = (Math.max(body.clientWidth, 320) / base.width) * (window.devicePixelRatio || 1);
      const vp = page.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height; c.className = 'pdf-page';
      c.setAttribute('aria-label', `Page ${i} of the source PDF`);
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      body.appendChild(c);
    }
  } catch {
    body.insertAdjacentHTML('beforeend', `<iframe title="Source PDF" src="${d.url}#view=FitH"></iframe>`);
  }
}

function renderResult() {
  $('#erp-msg').innerHTML = '';
  $('#erp').classList.remove('released');
  $('#erp-state').textContent = 'Draft';
  renderSource();
  renderHead();
  renderLines();
  $('#raw').textContent = JSON.stringify({ model: state.data.model, usage: state.data.usage, timing: state.data.timing, extracted: state.data.extracted }, null, 2);
}

function fld(label, value, cls = '') {
  return `<div class="fld ${cls}"><span class="lbl">${label}</span><div class="val" title="${esc(value)}">${esc(value || '—')}</div></div>`;
}

function renderHead() {
  const x = state.data.extracted;
  const c = state.customer;
  const pill = c.status === 'ok' ? '<span class="pill pill-ok">Matched</span>' : c.acct ? '<span class="pill pill-done">Set</span>' : '<span class="pill pill-flag">Check</span>';
  const opts = ['<option value="">Pick an account…</option>', ...CUSTOMERS.map((k) => `<option value="${k.acct}" ${k.acct === c.acct ? 'selected' : ''}>${k.acct} · ${esc(k.name)}</option>`), `<option value="NEW" ${c.acct === 'NEW' ? 'selected' : ''}>NEW · set up a new account</option>`].join('');
  const acctField = state.released
    ? fld(`Account ${pill}`, c.acct === 'NEW' ? 'NEW' : `${c.acct} · ${c.name || ''}`, 'wide')
    : `<div class="fld wide"><label for="acct">Account ${pill}</label><select id="acct">${opts}</select></div>`;
  const ship = [x.shipTo?.name, x.shipTo?.address].filter(Boolean).join(', ');
  $('#erp-head').innerHTML = [
    acctField,
    fld('Customer on PO', x.customer?.name, 'wide'),
    fld('Cust PO #', x.poNumber),
    fld('PO date', x.poDate),
    fld('Required', x.requiredDate),
    fld('Job / lot', x.jobRef),
    fld('Ship to', ship, 'wide'),
    fld('Terms', c.terms || ''),
    fld('Branch', YARD.branch),
  ].join('') + `<div class="fld wide small muted" style="grid-column:1/-1">${esc(c.reason || '')}${x.notes ? ' · PO notes: ' + esc(x.notes) : ''}</div>`;
  const sel = $('#acct');
  if (sel) sel.addEventListener('change', () => {
    const k = CUSTOMERS.find((q) => q.acct === sel.value);
    state.customer = sel.value === 'NEW' ? { acct: 'NEW', status: 'set', name: x.customer?.name, terms: 'COD', reason: 'New account to be set up before release in a real system.' } : k ? { acct: k.acct, name: k.name, terms: k.terms, status: 'set', reason: `Account ${k.acct} chosen by you.` } : { acct: '', status: 'review', reason: 'Pick an account.' };
    renderHead();
    updateFoot();
  });
}

function lineView(l) {
  const it = l.sku ? findItem(l.sku) : null;
  const price = it ? it.price : null;
  const ext = it && l.qty != null ? price * l.qty : null;
  return { it, price, ext };
}

function statusPill(l) {
  if (l.status === 'ok') return '<span class="pill pill-ok">Matched</span>';
  if (l.status === 'confirmed') return '<span class="pill pill-done">Confirmed</span>';
  if (l.status === 'removed') return '<span class="pill pill-off">Removed</span>';
  return '<span class="pill pill-flag">Check</span>';
}

function renderLines() {
  const tb = $('#erp-grid tbody');
  tb.innerHTML = state.lines.map((l, i) => {
    const { it, price, ext } = lineView(l);
    const cls = l.status === 'review' ? 'is-review' : l.status === 'removed' ? 'is-removed' : '';
    const row = `<tr class="row ${cls}" data-i="${i}" aria-expanded="${l.open}">
      <td>${l.n}</td>
      <td>${esc(it ? it.sku : '—')}</td>
      <td class="desc">${esc(it ? it.desc : 'No item picked')}<span class="po">PO: ${esc(l.src.qty ?? '?')} ${esc(l.src.uom || '')} · ${esc(l.src.description)}${l.src.sku ? ' · #' + esc(l.src.sku) : ''}</span></td>
      <td class="r">${fmtQty(l.qty)}</td>
      <td>${esc(it ? it.uom : '')}</td>
      <td class="r">${money(price)}</td>
      <td class="r">${money(ext)}</td>
      <td>${statusPill(l)}</td></tr>`;
    return row + (l.open ? detailRow(l, i) : '');
  }).join('');
  updateFoot();
}

function detailRow(l, i) {
  const reasons = [...l.reasons, ...(l.src.note ? [`Model note: ${l.src.note}`] : []), ...(l.note ? [l.note] : [])];
  const why = `<ul class="why">${reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
  if (state.released) return `<tr class="detail okd"><td colspan="8">${why}</td></tr>`;
  if (l.status === 'ok' || l.status === 'confirmed' || l.status === 'removed') {
    return `<tr class="detail okd"><td colspan="8">${why}<div class="fix"><button type="button" data-act="edit" data-i="${i}">${l.status === 'removed' ? 'Restore and edit' : 'Change this line'}</button></div></td></tr>`;
  }
  const cand = l.candidates.filter((c) => c.sku);
  const curInCand = l.sku && cand.some((c) => c.sku === l.sku);
  const opts = [
    '<option value="">Pick an item…</option>',
    ...(l.sku && !curInCand ? [`<option value="${l.sku}" selected>${esc(l.sku)} · ${esc(findItem(l.sku)?.desc)}</option>`] : []),
    ...cand.map((c) => `<option value="${c.sku}" ${c.sku === l.sku ? 'selected' : ''}>${esc(c.sku)} · ${esc(c.desc)} (${c.score.toFixed(2)})</option>`),
  ].join('');
  const it = l.sku ? findItem(l.sku) : null;
  return `<tr class="detail"><td colspan="8">${why}
    <div class="fix">
      <label>Item<select class="item-sel" data-i="${i}">${opts}</select></label>
      <label>Search item master<input class="search" list="catalog-list" data-i="${i}" placeholder="sku or words"></label>
      <label>Qty${it ? ' (' + it.uom + ')' : ''}<input class="qty" type="number" min="0" step="any" inputmode="decimal" data-i="${i}" value="${l.qty ?? ''}"></label>
      <button type="button" class="go" data-act="confirm" data-i="${i}" ${it && l.qty > 0 ? '' : 'disabled'}>Confirm line</button>
      <button type="button" data-act="remove" data-i="${i}">Remove line</button>
    </div></td></tr>`;
}

function setItem(i, sku) {
  const l = state.lines[i];
  const it = findItem(sku);
  if (!it) return;
  l.sku = it.sku;
  const u = resolveUom(it, l.src.qty, l.src.uom, l.src.description);
  l.qty = u.qty;
  l.note = `You picked ${it.sku}. ${u.note || ''}`.trim();
  renderLines();
}

function updateFoot() {
  const active = state.lines.filter((l) => l.status !== 'removed');
  const nRev = state.lines.filter((l) => l.status === 'review').length;
  const total = active.reduce((s, l) => s + (lineView(l).ext || 0), 0);
  const custOk = Boolean(state.customer?.acct);
  $('#erp-totals').innerHTML = `<span>Lines ${active.length}</span><span>To check ${nRev}</span><span>Subtotal ${money(total)}</span><span class="muted">(fictional USD prices, not quotes)</span>`;
  const ready = !state.released && nRev === 0 && custOk && active.length > 0;
  $('#release-btn').disabled = !ready;
  $('#release-btn').title = ready ? '' : !custOk ? 'Pick an account first' : nRev ? 'Check the amber lines first' : '';
  if (!state.released) {
    $('#erp-msg').innerHTML = nRev || !custOk ? `<span class="muted">${[nRev ? `${nRev} line${nRev > 1 ? 's' : ''} to check` : '', !custOk ? 'account to pick' : ''].filter(Boolean).join(' and ')} before release.</span>` : '<span class="muted">Ready to release.</span>';
  }
}

function setupResult() {
  const dl = document.createElement('datalist');
  dl.id = 'catalog-list';
  dl.innerHTML = CATALOG.map((c) => `<option value="${c.sku}">${esc(c.desc)}</option>`).join('');
  document.body.appendChild(dl);

  $('#erp-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (btn) {
      const i = +btn.dataset.i;
      const l = state.lines[i];
      if (btn.dataset.act === 'confirm') { l.status = 'confirmed'; l.open = false; l.reasons = [...l.reasons, 'Confirmed by you.']; }
      if (btn.dataset.act === 'remove') { l.status = 'removed'; l.open = false; }
      if (btn.dataset.act === 'edit') { l.status = 'review'; l.open = true; }
      renderLines();
      return;
    }
    const tr = e.target.closest('tr.row');
    if (tr) { const l = state.lines[+tr.dataset.i]; l.open = !l.open; renderLines(); }
  });
  $('#erp-grid').addEventListener('change', (e) => {
    const i = +e.target.dataset.i;
    if (e.target.matches('.item-sel') && e.target.value) setItem(i, e.target.value);
    if (e.target.matches('.search')) {
      const v = e.target.value.trim().toUpperCase();
      const it = CATALOG.find((c) => c.sku.toUpperCase() === v);
      if (it) setItem(i, it.sku);
    }
    if (e.target.matches('.qty')) {
      const q = parseFloat(e.target.value);
      state.lines[i].qty = Number.isFinite(q) && q > 0 ? q : null;
      renderLines();
    }
  });
  $('#release-btn').addEventListener('click', release);
  $('#reset-btn').addEventListener('click', () => {
    $('#result').hidden = true;
    setStatus('');
    window.scrollTo({ top: 0 });
  });
  document.addEventListener('keydown', (e) => {
    if ($('#result').hidden) return;
    if (e.key === 'F10' && !$('#release-btn').disabled) { e.preventDefault(); release(); }
    if (e.key === 'F4') { e.preventDefault(); $('#reset-btn').click(); }
  });
}

function formatReleaseTime(d) {
  const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const zone = new Intl.DateTimeFormat([], { timeZoneName: 'short' }).formatToParts(d).find((p) => p.type === 'timeZoneName')?.value;
  return zone ? `${time} ${zone}` : time;
}

function release() {
  state.released = true;
  state.lines.forEach((l) => (l.open = false));
  const n = state.lines.filter((l) => l.status !== 'removed').length;
  renderHead();
  renderLines();
  $('#erp').classList.add('released');
  $('#erp-state').textContent = 'Released';
  $('#release-btn').disabled = true;
  const at = formatReleaseTime(new Date());
  $('#erp-msg').innerHTML = `<span class="done">Released at ${esc(at)}, in this browser only.</span> ${n} line${n === 1 ? '' : 's'}. Nothing was sent to any ERP, inbox or system. In a real setup this is the step where a person on your desk releases the order into your ERP.`;
}

// ---------- go ----------
renderPicker();
setupOwn();
setupResult();
$('#read-btn').addEventListener('click', read);
loadConfig().then(() => { if (state.doc) $('#read-btn').disabled = !state.config.configured; });
