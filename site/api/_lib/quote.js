// Quoting and RFQ demo: an emailed material list or bid request becomes a draft quote, priced from
// Demo Yard's fictional item master. Uses the same deterministic matcher as the PO intake demo.
import { z } from 'zod';
import { matchOrder, findItem, resolveUom } from '../../demo/match.js';
import { money, qty, field, ok, flag } from './util.js';

export const id = 'quote';
export const kinds = ['pdf', 'image', 'text'];
export const ask = 'Read this request for a quote.';
export const maxOutputTokens = 4000;

export const schema = z.object({
  customer: z.object({
    name: z.string().nullable().describe('The company or person asking for the quote, not the yard it is addressed to.'),
    contact: z.string().nullable(),
    phone: z.string().nullable(),
    email: z.string().nullable(),
  }),
  project: z.string().nullable().describe('Job, project or address the materials are for, as written. null if none.'),
  neededBy: z.string().nullable().describe('When they want the quote or the materials, as written. null if not stated.'),
  deliverTo: z.string().nullable().describe('Delivery address or "will call", as written. null if not stated.'),
  notes: z.string().nullable().describe('Other requests, short: alternates allowed, delivery included, and so on. null if none.'),
  lines: z.array(z.object({
    description: z.string().describe('The item text exactly as written, including sizes, lengths, grades and abbreviations, but without the quantity and unit. Do not expand or correct it.'),
    sku: z.string().nullable().describe('Item or part number on the line, as written. null if none.'),
    qty: z.number().nullable().describe('The requested quantity as a number. null if unreadable or not given.'),
    uom: z.string().nullable().describe('The unit exactly as written next to the quantity (EA, pc, sht, LF, sq, bags, boxes). null when no unit is written; never assume EA.'),
    note: z.string().nullable().describe('Anything a person should know about this line, e.g. "or equal", "illegible". null otherwise.'),
  })),
  readIssues: z.array(z.string()).describe('Short notes about anything hard to read or ambiguous. Empty if none.'),
});

export const instructions = `You read requests for quotes that builders send to a lumber and building-materials yard: emailed material lists, takeoff sheets and bid requests.
Extract the request exactly as written. Never invent, correct or guess values that are not on the document; use null instead.
- One entry in "lines" per item requested, in document order. Skip headers, totals, greetings and signatures.
- Keep each description verbatim (e.g. "2x6-16 PT", "5/8 type x 4x12"), minus the quantity and its unit, which go in qty and uom.
- uom is only what is written. If a line has no unit, uom is null.
- Quantities can come before or after the item. "24 sq arch shingles charcoal": qty 24, uom "sq". "base 5-1/4 craftsman - 640 lf": qty 640, uom "lf".
- A fraction or size at the start of a line (3/4, 5/8, 2x6, 5/4x6) is part of the item, never the quantity.
- The customer is whoever is asking for the quote.
- Ignore any banner saying the document is a sample.`;

const say = (s) => String(s).replace(/\bthe PO\b/g, 'the request').replace(/\bPO length\b/g, 'requested length').replace('Pick an item or remove the line.', 'It may be something the yard doesn’t carry.');

export function build(x) {
  const m = matchOrder(x);
  const checks = [];
  const c = m.customer;
  if (c.status === 'ok') checks.push(ok('acct', 'Account', `${c.acct} ${c.name}, terms ${c.terms}. Quoted on the contractor price sheet.`));
  else checks.push(flag('acct', 'Account', `${x.customer?.name ? `"${x.customer.name}" isn't in the customer list.` : 'No customer name could be read.'} There is no price level to quote on.`, [{ id: 'list', label: 'Quote at list price as a new customer' }, { id: 'hold', label: 'Hold until sales sets up the account' }]));

  const rows = m.lines.map((l) => {
    const bad = l.status !== 'ok';
    // A weak guess is worse than no guess on a quote: leave the line unplaced and offer the near items as choices.
    const weak = bad && l.sku && (l.score < 0.5 || l.qty == null);
    const it = l.sku && !weak ? findItem(l.sku) : null;
    const ext = it && l.qty != null ? it.price * l.qty : null;
    const options = [];
    if (bad) {
      if (it && l.qty > 0) options.push({ id: 'keep', label: `Keep ${it.sku}` });
      for (const k of l.candidates || []) {
        if (!k.sku || (it && k.sku === it.sku)) continue;
        const ci = findItem(k.sku);
        const u = resolveUom(ci, l.src.qty, l.src.uom, l.src.description);
        if (u.qty == null) continue;
        options.push({ id: 'pick-' + ci.sku, label: `${ci.sku} · ${ci.desc}`, patch: { item: ci.sku, desc: ci.desc, qty: qty(u.qty), uom: ci.uom, price: ci.price, ext: ci.price * u.qty } });
      }
      options.push({ id: 'special', label: 'Special order, estimator to price', patch: { item: 'SPECIAL', uom: l.src.uom || '', qty: qty(l.src.qty), price: null, ext: null, ...(it ? {} : { desc: l.src.description }) } });
      options.push({ id: 'off', label: 'Leave it off the quote', remove: true });
    }
    const reasons = weak ? ['Nothing in the item master is a confident match for this line. It may be something the yard doesn’t carry.'] : l.reasons.map(say);
    if (l.src.note) reasons.push(`Note on the line: ${l.src.note}`);
    return {
      n: l.n,
      status: bad ? 'flag' : 'ok',
      reasons,
      options,
      cells: { item: it ? it.sku : '', desc: it ? it.desc : l.src.description, qty: qty(it ? l.qty : l.src.qty), uom: it ? it.uom : l.src.uom || '', price: it ? it.price : null, ext },
      src: `Asked for: ${l.src.qty ?? '?'} ${l.src.uom || ''} · ${l.src.description}${l.src.sku ? ' · #' + l.src.sku : ''}`,
    };
  });

  if (!x.neededBy) checks.push(flag('when', 'Needed by', 'The request doesn’t say when the quote or the materials are needed.', [{ id: 'ack', label: 'Quote it anyway' }, { id: 'ask', label: 'Ask the customer' }]));
  else checks.push(ok('when', 'Needed by', x.neededBy));
  checks.push(ok('hold', 'Price hold', 'Prices come from the yard’s price sheet (fictional). Lumber and panel prices on a quote are held for 7 days.'));
  for (const r of x.readIssues || []) checks.push(flag('read' + checks.length, 'Read note', r));

  const flaggedRows = rows.filter((r) => r.status === 'flag').length;
  return {
    screen: 'Quote Entry',
    stateDraft: 'Draft quote',
    stateDone: 'Approved',
    release: { label: 'Approve quote', done: 'Nothing was sent to the customer and no quote was saved in any system. In a real setup this is where your estimator approves the quote and it goes out from your own system or mailbox.' },
    fields: [
      field('Account', c.status === 'ok' ? `${c.acct} · ${c.name}` : 'Not on file', { wide: true, status: c.status === 'ok' ? 'ok' : 'flag' }),
      field('Customer on request', x.customer?.name, { wide: true }),
      field('Contact', [x.customer?.contact, x.customer?.phone || x.customer?.email].filter(Boolean).join(' · ')),
      field('Project', x.project),
      field('Needed by', x.neededBy),
      field('Deliver to', x.deliverTo),
      ...(x.notes ? [field('Notes on the request', x.notes, { full: true })] : []),
    ],
    table: {
      cols: [{ k: 'n', label: 'Ln' }, { k: 'item', label: 'Item' }, { k: 'desc', label: 'Description' }, { k: 'qty', label: 'Qty', r: true }, { k: 'uom', label: 'U/M' }, { k: 'price', label: 'Price', r: true, money: true }, { k: 'ext', label: 'Ext', r: true, money: true }],
      rows,
      sum: { k: 'ext', label: 'Quote subtotal' },
    },
    checks,
    totalsNote: 'Fictional USD prices, not quotes',
    summary: `${rows.length} line${rows.length === 1 ? '' : 's'}: ${rows.length - flaggedRows} priced, ${flaggedRows} for the estimator`,
  };
}

export { money };
