// Deterministic matcher for the Splise PO intake demo.
// Runs on the server after the model has read the document, and again in the browser
// when someone edits a line. No line results are stored or scripted: everything below
// is computed from the extracted text and the fictional item master in catalog.js.

import { CATALOG, CUSTOMERS } from './catalog.js';

// ---------- text normalisation ----------
const SYN = [
  [/\bpressure[\s-]*treated\b|\bp\/t\b|\bp\.t\.?\b|\bptd\b|\btreated\b|\bac2\b|\bacq\b|\bmca\b/g, ' pt '],
  [/\bground[\s-]*contact\b/g, ' gc '],
  [/(?:#|\bno\.?\s*)2\s*(?:&|and)?\s*(?:btr|better)\b|\b2\s*&\s*btr\b|\b2btr\b|#\s*2\b|\bno\.?\s*2\b/g, ' grade2 '],
  [/\bkiln[\s-]*dried\b/g, ' kd '],
  [/\bdoug(?:las)?[\s-]*fir\b|\bd\.?\s*fir\b|\bdf\b/g, ' df '],
  [/\bs-p-f\b/g, ' spf '],
  [/\bplywd\b|\bplywood\b|\bply\b/g, ' plywood '],
  [/\bt\s*&\s*g\b|\btongue\s*(?:&|and)?\s*groove\b|\bt\+g\b/g, ' tg '],
  [/\bsub[\s-]*floor(?:ing)?\b|\bsubflr\b/g, ' subfloor '],
  [/\bsheathing\b|\bsheath\b|\bshtg\b/g, ' sheathing '],
  [/\bgypsum\b|\bgyp\b|\bsheetrock\b|\bwallboard\b|\bdry[\s-]*wall\b|\brock\b/g, ' drywall '],
  [/\bmoisture[\s-]*res(?:istant|ist)?\b|\bgreen\s*board\b|\bgreenboard\b|\bm\/r\b/g, ' mr '],
  [/\btype[\s-]*x(?![a-z])|\bfire[\s-]*(?:rated|code)\b|\bfirecode\b/g, ' typex '],
  [/\bhot[\s-]*dip(?:ped)?\b|\bhdg\b|\bgalvanized\b|\bgalv\.?\b|\bgal\b(?!lon)/g, ' galv '],
  [/(\d+)\s*penny\b/g, ' $1d '],
  [/\bsinkers?\b/g, ' sinker '],
  [/\bcollated\b|\bstrip\b|\b21\s*(?:°|deg(?:ree)?s?)\b|\b21-degree\b/g, ' collated '],
  [/\bscrews?\b|\bscr\b/g, ' screw '],
  [/\bnails?\b/g, ' nail '],
  [/\bjoist\s*hangers?\b|\bhangers?\b|\bjh\b/g, ' hanger '],
  [/\bh-?ties?\b|\bhurricane\s*(?:ties?|clips?)?\b|\brafter\s*ties?\b/g, ' hurricane tie '],
  [/\bcasings?\b|\bcsg\b/g, ' casing '],
  [/\bbase\s*board\b|\bbaseboard\b|\bbsbd\b|\bbase\s*mo?u?ld(?:ing)?\b/g, ' base '],
  [/\b1\/4\s*round\b|\bqtr\.?\s*round\b|\bquarter[\s-]*round\b|\bqr\b/g, ' quarter round '],
  [/\bprimed\b|\bprmd\b|\bpr\b/g, ' primed '],
  [/\bfinger[\s-]*joint(?:ed)?\b|\bf\/j\b|\bfj\b/g, ' fj '],
  [/\bconc\.?\b/g, ' concrete '],
  [/\bre-?bar\b/g, ' rebar '],
  [/\bsono\s*tubes?\b|\bform\s*tubes?\b|\bsonotubes?\b/g, ' form tube '],
  [/\bhouse[\s-]*wrap\b|\bbuilding\s*wrap\b/g, ' housewrap '],
  [/\barch(?:itectural)?\b|\bdimensional\s+shingles?\b/g, ' architectural shingle '],
  [/\bshingles?\b|\bshngls?\b/g, ' shingle '],
  [/\bdrip[\s-]*edge\b/g, ' drip edge '],
  [/\binsul(?:ation)?\b|\bbatts?\b/g, ' insulation batt '],
  [/\br-?(\d{2})\b/g, ' r$1 '],
  [/\bi-?joists?\b|\bi\s+joists?\b/g, ' ijoist '],
  [/\bglue\b|\bconstr(?:uction)?\s*adhesive\b|\badhesive\b/g, ' adhesive '],
  [/\bjoint\s*compound\b|\bmud\b|\ball[\s-]*purpose\b/g, ' compound '],
  [/\bcorner\s*bead\b|\bcornerbead\b/g, ' cornerbead '],
  [/\bspray\s*foam\b/g, ' foam '],
  [/\bcharcoal\b|\bchar\b/g, ' charcoal '],
  [/\bweathered\s*wood\b|\bwwd\b/g, ' weathered '],
  [/\bstuds?\b/g, ' stud '],
  [/\bpre-?cut\b/g, ' precut '],
  [/\bbeams?\b/g, ' beam '],
  [/\bposts?\b/g, ' post '],
];
const STOP = new Set(['x', 'the', 'and', 'of', 'for', 'in', 'ft', 'with', 'per', 'to', 'a', 'pcs', 'pc', 'ea', 'each', 'sht', 'shts', 'sheet', 'sheets', 'box', 'bx', 'bag', 'bags', 'roll', 'rolls', 'bdl', 'bundle', 'lf', 'bf', 'lin', 'feet', 'foot', 'inch', 'inches', 'deg', 'ct', 'sq', 'oz', 'gal', 'kd', 'regular', 'reg', 'std', 'standard', 'board', 'lumber', 'material', 'materials', 'mix', 'grade', 'qty', 'item', 'items', 'please', 'pls']);

export function norm(s) {
  let t = ` ${String(s || '').toLowerCase()} `;
  t = t.replace(/[“”″]/g, '"').replace(/[‘’′]/g, "'").replace(/[×*]/g, 'x').replace(/–|—/g, '-');
  const hasRebar = /re-?bar/.test(t);
  if (hasRebar) t = t.replace(/#\s*(\d)\b/g, ' no$1 ').replace(/\b1\/2\b/g, ' no4 ').replace(/\b5\/8\b/g, ' no5 ');
  t = t.replace(/(\d+)\s*(?:#(?!\s*\d)|lbs?\b|-lb\b|pound(?:s)?\b)/g, ' $1lb ').replace(/#\s*(1[05]|30)\b/g, ' $1lb ');
  for (const [re, rep] of SYN) t = t.replace(re, rep);
  t = t.replace(/(\d)\s+(\d{1,2}\/\d{1,2})\b/g, '$1-$2'); // 2 1/4 -> 2-1/4
  return t.replace(/\s+/g, ' ').trim();
}

function tokens(s) {
  const n = norm(s).replace(/(\d)\s*(?:"|in\b)/g, '$1 ').replace(/(\d)\s*'/g, '$1 ').replace(/(\d)\s*x\s*(?=\d)/g, '$1 x ').replace(/(\d)\s*x\s*(?=\d)/g, '$1 x ');
  return n
    .split(/[^a-z0-9/.\-&]+/)
    .map((w) => w.replace(/^[-.]+|[-.]+$/g, ''))
    .filter((w) => w && !STOP.has(w));
}

// ---------- feature extraction ----------
const PANEL_WORDS = /\b(osb|plywood|cdx|acx|drywall|sheathing|subfloor|tg|typex|mr)\b/;
// Nominal panel thickness as builders write it -> actual thickness in the item master.
const NOMINAL_TH = { '3/4': '23/32', '5/8': '19/32', '1/2': '15/32' };

export function features(desc) {
  const n = norm(String(desc || '').replace(/\s+x\s*\d+\s*(?:sht|shts|sheets?|pcs?|ea|bx|box|bags?|rolls?)\.?\s*$/i, '')).replace(/'|’/g, "'");
  const f = { n };
  const isPanel = PANEL_WORDS.test(n);
  if (isPanel) {
    const th = n.match(/(?:^|[^\d\-/])(7\/16|15\/32|19\/32|23\/32|1\/2|5\/8|3\/4)(?![\d/])/);
    if (th) f.th = th[1];
    const sz = n.match(/\b4\s*x\s*(8|9|10|12)\b/);
    if (sz) f.size = `4x${sz[1]}`;
    return f;
  }
  const m = n.match(/(?<![\d/.])([1246])\s*x\s*(4|6|8|10|12)(?![\d/])(?:\s*(?:x|-|\s)\s*(\d{1,3})(?:-(\d{1,2})\/(\d{1,2}))?\s*('|ft\b|feet\b|"|in\b)?)?/);
  if (m) {
    f.t = +m[1];
    f.w = +m[2];
    if (m[3]) {
      let v = +m[3];
      if (m[4]) v += +m[4] / +m[5];
      const unit = m[6];
      if (unit === '"' || unit === 'in' || v >= 30) f.len = Math.round((v / 12) * 1000) / 1000;
      else if (v >= 4 && v <= 24) f.len = v;
    }
  }
  if (!f.len) {
    const lm = n.match(/(?<![\d/.\-])(\d{1,2})\s*(?:'|ft\b|foot\b|feet\b)/) || n.match(/\bx\s*(\d{1,2})\s*$/);
    if (lm) f.lenFt = +lm[1];
  }
  return f;
}

// ---------- item master index ----------
const DF = new Map();
const IDX = CATALOG.map((it) => {
  const tk = new Set([...tokens(it.desc), ...it.tags.map((t) => norm(t))]);
  for (const t of tk) DF.set(t, (DF.get(t) || 0) + 1);
  return { it, tk };
});
const N = CATALOG.length;
const w = (t) => (DF.has(t) ? Math.log(1 + N / DF.get(t)) : 1.6);
const BY_SKU = new Map();
const skuKey = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
for (const it of CATALOG) {
  BY_SKU.set(skuKey(it.sku), it);
  for (const a of it.alias) BY_SKU.set(skuKey(a), it);
}
export const findBySku = (s) => BY_SKU.get(skuKey(s)) || null;
export const findItem = (sku) => CATALOG.find((i) => i.sku === sku) || null;

function scoreItem(entry, lf, ltk) {
  const { it, tk } = entry;
  let fs = 1;
  let boost = 0;
  const flags = [];
  if (lf.t) {
    if (it.dims) {
      if (it.dims.t !== lf.t || it.dims.w !== lf.w) return { s: 0 };
      if (lf.len) {
        if (Math.abs(it.dims.len - lf.len) > 0.02) return { s: 0 };
        boost = 0.5;
      } else {
        fs *= 0.7;
        boost = 0.3;
        flags.push('nolen');
      }
    } else if (it.size === `${lf.t}x${lf.w}` && it.tags.some((t) => ltk.has(t) && t !== 'galv')) {
      boost = 0.3;
    } else fs *= 0.3;
  } else if (it.dims) fs *= 0.4;

  if (it.panel) {
    if (lf.th) {
      if (lf.th === it.panel.th) boost = 0.35;
      else if (NOMINAL_TH[lf.th] === it.panel.th && !it.tags.includes('drywall')) {
        boost = 0.35;
        flags.push('nominal');
      } else return { s: 0 };
    } else {
      fs *= 0.6;
      flags.push('noth');
    }
    if (lf.size && lf.size !== it.panel.size) return { s: 0 };
    if (!lf.size && it.panel.size !== '4x8') fs *= 0.85;
  } else if (lf.th) fs *= 0.5;

  if (!it.dims && it.conv.LF && lf.lenFt && Math.abs(it.conv.LF - lf.lenFt) > 0.01) {
    fs *= 0.5;
    flags.push('lenmismatch');
  }
  // Variant words: an item that is treated, moisture resistant, fire rated or T&G should only
  // win when the PO says so.
  for (const v of ['pt', 'mr', 'typex', 'tg']) if (it.tags.includes(v) && !ltk.has(v)) fs *= 0.75;
  // Panel family: a PO that says OSB, plywood/CDX or drywall shouldn't match another family.
  const fam = (set) => ['osb', 'plywood', 'drywall'].filter((f) => set.has(f) || (f === 'plywood' && (set.has('cdx') || set.has('acx'))));
  const lfam = fam(ltk);
  if (it.panel && lfam.length && !fam(new Set(it.tags)).some((f) => lfam.includes(f))) fs *= 0.4;

  let inter = 0, lsum = 0, isum = 0;
  for (const t of ltk) {
    const wt = w(t);
    lsum += wt;
    if (tk.has(t)) inter += wt;
  }
  for (const t of tk) isum += w(t);
  const text = lsum ? 0.7 * (inter / lsum) + 0.3 * (inter / isum) : 0;
  const s = fs * (boost + (1 - boost) * text);
  return { s: Math.round(s * 1000) / 1000, flags };
}

// ---------- units of measure ----------
const UOM_MAP = [
  [/^(ea|each|pc|pcs|pce|pces|piece|pieces|ct|count|qty|no|nos|stk|stick|sticks)$/, 'PC'],
  [/^(sht|shts|sh|sheet|sheets|sht\.)$/, 'SHT'],
  [/^(bf|bdft|bd ft|bd\.? ?ft\.?|board feet|board ft|fbm)$/, 'BF'],
  [/^(mbf|mbd ft|m bf)$/, 'MBF'],
  [/^(lf|lin ft|lin\.? ?ft\.?|linear feet|linear ft|ln ft|l\/f|ft|feet|foot|')$/, 'LF'],
  [/^(bx|box|boxes|bxs)$/, 'BOX'],
  [/^(bag|bags|bg|bgs|sk|sack|sacks)$/, 'BAG'],
  [/^(roll|rolls|rl|rls|rol)$/, 'ROLL'],
  [/^(bdl|bdls|bundle|bundles|bndl|bndls|bun)$/, 'BDL'],
  [/^(pail|pails|bucket|buckets|bkt)$/, 'PAIL'],
  [/^(tube|tubes|tb)$/, 'TUBE'],
  [/^(lb|lbs|#|pound|pounds)$/, 'LB'],
  [/^(sq|sqs|square|squares)$/, 'SQ'],
  [/^(plt|pallet|pallets|skid|skids)$/, 'PLT'],
  [/^(unit|units|lift|lifts|bunk|bunks|pkg|pkgs|package|packages|lot|lots|load)$/, 'UNIT'],
];
export function normUom(u) {
  const s = String(u || '').trim().toLowerCase().replace(/\.$/, '');
  if (!s) return null;
  for (const [re, code] of UOM_MAP) if (re.test(s)) return code;
  return 'OTHER:' + s;
}
const COUNTISH = new Set(['PC', 'EA']);

// Convert a PO quantity/UOM into the item's stock unit. Returns { qty, ok, note }.
export function resolveUom(item, rawQty, rawUom, desc) {
  const q = Number(rawQty);
  const U = normUom(rawUom);
  const stock = item.uom;
  const lf = features(desc || '');
  const lenFt = lf.len || lf.lenFt;
  if (!Number.isFinite(q) || q <= 0) return { qty: null, ok: false, note: 'No readable quantity on this line.' };
  const label = rawUom ? String(rawUom).trim() : '';
  if (!U) {
    if (stock === 'LF' && lenFt) return { qty: q * lenFt, ok: false, note: `No UOM on the PO. Read as ${q} pieces at ${lenFt} ft = ${q * lenFt} LF. Check.` };
    return { qty: q, ok: true, note: `No UOM on the PO; read as ${stock}.` };
  }
  if (U === stock || (COUNTISH.has(U) && COUNTISH.has(stock))) return { qty: q, ok: true, note: '' };
  if (U === 'UNIT') return { qty: null, ok: false, note: `"${label}" isn't a pack size on file for this item. Enter the quantity in ${stock}.` };
  if (stock === 'LF' && COUNTISH.has(U)) {
    if (lenFt) return { qty: q * lenFt, ok: true, note: `${q} ${label} × ${lenFt} ft = ${q * lenFt} LF.` };
    return { qty: null, ok: false, note: `Ordered in ${label} but this item is sold by the LF and no length is given.` };
  }
  const c = item.conv[U];
  if (c) {
    const raw = q / c;
    const r = Math.round(raw);
    const fmt = (x) => (Math.round(x * 100) / 100).toString();
    if (Math.abs(raw - r) < 0.02 && r > 0) return { qty: r, ok: true, note: `${q} ${label} = ${r} ${stock} (${fmt(c)} ${U} per ${stock}).` };
    const up = Math.ceil(raw);
    return { qty: up, ok: false, note: `${q} ${label} = ${fmt(raw)} ${stock}; rounded up to ${up}. Check.` };
  }
  if (COUNTISH.has(U) && !['LF'].includes(stock)) return { qty: q, ok: true, note: `${label.toUpperCase()} read as ${stock}.` };
  return { qty: null, ok: false, note: `Ordered in "${label}" but this item is sold by ${stock}, with no ${U.replace('OTHER:', '')} quantity on file.` };
}

// ---------- line matching ----------
export function matchLine(line) {
  const desc = String(line.description || '').replace(/\s+x\s*\d+\s*(?:sht|shts|sheets?|pcs?|ea|bx|box|bags?|rolls?)\.?\s*$/i, '');
  const lf = features(desc);
  const ltk = new Set(tokens(desc));
  const reasons = [];
  let best = null;
  let viaSku = false;

  const scored = IDX.map((e) => ({ it: e.it, ...scoreItem(e, lf, ltk) }))
    .filter((x) => x.s > 0.05)
    .sort((a, b) => b.s - a.s);

  const skuHit = line.sku ? findBySku(line.sku) : null;
  if (skuHit) {
    best = { it: skuHit, s: 1, flags: [] };
    viaSku = true;
    const descScore = scored.find((x) => x.it.sku === skuHit.sku);
    if (desc && scored.length && scored[0].it.sku !== skuHit.sku && scored[0].s >= 0.6 && (!descScore || descScore.s < 0.35)) {
      reasons.push(`SKU ${line.sku} is on file as ${skuHit.desc}, but the description reads more like ${scored[0].it.desc}.`);
      best.conflict = true;
    } else reasons.push(`SKU ${line.sku} found in the item master.`);
  } else if (scored.length) {
    best = scored[0];
    if (line.sku) reasons.push(`SKU "${line.sku}" isn't in the item master; matched on description.`);
  }

  const candidates = (viaSku ? [{ it: best.it, s: 1 }, ...scored.filter((x) => x.it.sku !== best.it.sku)] : scored)
    .filter((x, i) => i === 0 || x.s >= 0.2)
    .slice(0, 4)
    .map((x) => ({ sku: x.it.sku, desc: x.it.desc, uom: x.it.uom, score: x.s }));

  const nolenOnly = best && !viaSku && (best.flags || []).includes('nolen') && best.s >= 0.15;
  if (!best || (best.s < 0.4 && !nolenOnly)) {
    return {
      status: 'review',
      sku: null,
      qty: null,
      uom: null,
      reasons: [line.sku ? `SKU "${line.sku}" isn't in the item master and nothing in the catalog matches the description.` : 'Nothing in the item master matches this description.', 'Pick an item or remove the line.'],
      candidates: candidates.filter((c) => c.score >= 0.3),
      score: best ? best.s : 0,
    };
  }

  let ok = !best.conflict;
  if (!viaSku) {
    const second = scored[1];
    const margin = second ? best.s - second.s : best.s;
    if (best.s < 0.6) {
      ok = false;
      reasons.push(`Closest item is a weak match (score ${best.s.toFixed(2)}).`);
    } else if (margin < 0.08) {
      ok = false;
      reasons.push(`Two items are close: ${best.it.desc} and ${second.it.desc}.`);
    } else reasons.push(`Description matches ${best.it.desc} (score ${best.s.toFixed(2)}).`);
    if (line.sku) ok = false;
    for (const fl of best.flags || []) {
      if (fl === 'nolen') { ok = false; reasons.push('No length given on the PO.'); }
      if (fl === 'noth') { ok = false; reasons.push('No thickness given on the PO.'); }
      if (fl === 'nominal') { ok = false; reasons.push(`${lf.th} read as ${NOMINAL_TH[lf.th]} (the actual thickness of a nominal ${lf.th} panel).`); }
      if (fl === 'lenmismatch') { ok = false; reasons.push(`The PO length (${lf.lenFt} ft) isn't stocked for this item.`); }
    }
  }

  const u = resolveUom(best.it, line.qty, line.uom, desc);
  if (u.note) reasons.push(u.note);
  if (!u.ok) ok = false;

  return {
    status: ok ? 'ok' : 'review',
    sku: best.it.sku,
    qty: u.qty,
    uom: best.it.uom,
    reasons,
    candidates,
    score: best.s,
  };
}

// ---------- customer matching ----------
export function matchCustomer(name) {
  const n = norm(name).replace(/[^a-z0-9 ]/g, ' ').replace(/\b(llc|inc|co|company|corp|ltd)\b/g, '').replace(/\s+/g, ' ').trim();
  if (!n) return { status: 'review', acct: null, reason: 'No customer name found on the document.' };
  for (const c of CUSTOMERS) {
    const cn = norm(c.name).replace(/[^a-z0-9 ]/g, ' ').replace(/\b(llc|inc|co|company|corp|ltd)\b/g, '').replace(/\s+/g, ' ').trim();
    if (n === cn || n.includes(cn) || c.aka.some((a) => n.includes(a))) return { status: 'ok', acct: c.acct, name: c.name, terms: c.terms, rep: c.rep, reason: `Matched account ${c.acct}.` };
  }
  return { status: 'review', acct: null, reason: `"${name}" isn't in the customer list. Pick an account or set up a new one.` };
}

export function matchOrder(extracted) {
  const lines = (extracted.lines || []).map((l, i) => ({ n: i + 1, src: l, ...matchLine(l) }));
  return { customer: matchCustomer(extracted.customer?.name || ''), lines };
}
