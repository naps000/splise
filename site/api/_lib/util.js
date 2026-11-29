// Small helpers shared by the demo checkers. Pure functions, no I/O.

export const norm = (s) => String(s ?? '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').replace(/\b(llc|inc|co|company|corp|ltd|the)\b/g, ' ').replace(/\s+/g, ' ').trim();

export const money = (n) => (n == null || !Number.isFinite(Number(n)) ? '' : Number(n).toLocaleString('en-US', { style: 'currency', currency: 'USD' }));

export const num = (v) => {
  if (v == null || v === '') return null;
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[$,\s]/g, ''));
  return Number.isFinite(n) ? n : null;
};

export const near = (a, b, tol = 0.011) => a != null && b != null && Math.abs(a - b) <= tol;

export const qty = (n) => (n == null ? '' : Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100));

export const idKey = (s) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// Words that matter when comparing two item descriptions.
const STOP = new Set(['the', 'and', 'of', 'in', 'x', 'ft', 'lb', 'box', 'bag', 'pc', 'pcs', 'ea', 'sht', 'sheet', 'sheets', 'a', 'for', 'with', 'per']);
export const words = (s) => norm(String(s ?? '').replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1x')).split(' ').filter((w) => w && !STOP.has(w));

// Share of the shorter description's words found in the other one (0..1).
export function overlap(a, b) {
  const A = new Set(words(a));
  const B = new Set(words(b));
  if (!A.size || !B.size) return 0;
  let hit = 0;
  for (const w of A) if (B.has(w)) hit += 1;
  return hit / Math.min(A.size, B.size);
}

// Number-like tokens in a piece of text: 12, 4,977.14, 12/02/2026, 94%, SO-88214.
// Returns a Map of normalised token -> the text as written. Used to check that a drafted reply or
// report only states figures that exist in the records.
export function figures(text) {
  const out = new Map();
  const s = String(text ?? '');
  for (const m of s.matchAll(/[A-Za-z]{1,4}-?\d[\d-]*|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?|\d{1,2}:\d{2}|\$?\d[\d,]*(?:\.\d+)?%?/g)) {
    const raw = m[0].replace(/[,.]$/, '');
    let t = raw.replace(/[$,]/g, '').toUpperCase();
    const pct = t.endsWith('%');
    if (pct) t = t.slice(0, -1);
    if (/^\d+\.\d+$/.test(t)) t = String(parseFloat(t));
    if (t) out.set(pct ? t + '%' : t, raw);
  }
  return out;
}

// Figures that appear in `draft` but nowhere in `sources`, as written. Small bare counts (0..10) are ignored.
// A percentage only passes if it is one of `percents` (the percentages code actually computed).
export function ungrounded(draft, sources, { percents = [] } = {}) {
  const allowed = new Set();
  for (const src of sources) for (const f of figures(typeof src === 'string' ? src : JSON.stringify(src)).keys()) allowed.add(f.replace(/%$/, ''));
  // A date in the records as 12/02/2026 also grounds "12/02" and "12/2".
  for (const f of [...allowed]) {
    const d = f.match(/^(\d{1,2})\/(\d{1,2})\/\d{2,4}$/);
    if (d) { allowed.add(`${d[1]}/${d[2]}`); allowed.add(`${+d[1]}/${+d[2]}`); }
  }
  const pct = new Set(percents.filter((n) => n != null).map((n) => String(n)));
  const bad = [];
  for (const [f, raw] of figures(draft)) {
    if (f.endsWith('%')) { if (!pct.has(f.slice(0, -1))) bad.push(raw); continue; }
    if (allowed.has(f)) continue;
    if (/^\d+$/.test(f) && Number(f) <= 10) continue;
    const d = f.match(/^(\d{1,2})\/(\d{1,2})$/);
    if (d && (allowed.has(`${+d[1]}/${+d[2]}`) || allowed.has(`${d[1].padStart(2, '0')}/${d[2].padStart(2, '0')}`))) continue;
    bad.push(raw);
  }
  return bad;
}

// View-model helpers. The browser kit renders these shapes; see demo/shared/kit.js.
export const field = (label, value, extra = {}) => ({ label, value: value == null || value === '' ? '' : String(value), ...extra });
export const ok = (id, title, detail) => ({ id, title, status: 'ok', detail });
export const flag = (id, title, detail, options) => ({ id, title, status: 'flag', detail, options: options || [{ id: 'ack', label: 'Seen, carry on' }, { id: 'hold', label: 'Hold for a closer look' }] });
