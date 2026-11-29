// Invoice and AP entry demo: a supplier invoice becomes an unposted draft bill.
// The model only reads. Everything below `build` is plain code checking the read against Demo Fabrication's records.
import { z } from 'zod';
import { VENDORS, PURCHASE_ORDERS, POSTED_BILLS } from './data-fab.js';
import { norm, money, num, near, qty, idKey, overlap, field, ok, flag } from './util.js';

export const id = 'invoice';
export const kinds = ['pdf', 'image', 'text'];
export const ask = 'Read this supplier invoice.';
export const maxOutputTokens = 3000;

export const schema = z.object({
  vendor: z.object({
    name: z.string().nullable().describe('The supplier that issued the invoice (who is asking to be paid), not the company being billed.'),
    address: z.string().nullable(),
    email: z.string().nullable(),
  }),
  billTo: z.string().nullable().describe('The company being billed, as written.'),
  invoiceNumber: z.string().nullable(),
  invoiceDate: z.string().nullable().describe('As written.'),
  dueDate: z.string().nullable().describe('As written. null if not stated.'),
  terms: z.string().nullable().describe('Payment terms as written, e.g. "Net 30". null if not stated.'),
  poNumber: z.string().nullable().describe("The buyer's purchase order number this invoice refers to. null if none is written."),
  lines: z.array(z.object({
    description: z.string().describe('Item text as written.'),
    sku: z.string().nullable().describe('Item or part number printed on the line, as written. null if none.'),
    qty: z.number().nullable(),
    uom: z.string().nullable().describe('Unit as written. null if none.'),
    unitPrice: z.number().nullable(),
    amount: z.number().nullable().describe('The line total as printed. Do not calculate it.'),
  })).describe('Goods or services billed, one per line. Do not include freight, surcharges, fees or tax here.'),
  subtotal: z.number().nullable().describe('As printed. null if not printed.'),
  charges: z.array(z.object({ label: z.string(), amount: z.number() })).describe('Freight, fuel surcharges, fees and similar charges printed apart from the item lines. Empty if none.'),
  tax: z.number().nullable().describe('As printed. null if not printed.'),
  total: z.number().nullable().describe('The amount due as printed. Do not calculate it.'),
  paymentInstructions: z.string().nullable().describe('Bank account, remit-to or payment instructions on the document, short. null if none.'),
  stamps: z.string().nullable().describe('Any stamp or banner such as COPY, PAST DUE, REMINDER or SECOND NOTICE. null if none. Ignore banners that say the document is a sample.'),
  readIssues: z.array(z.string()).describe('Short notes about anything hard to read. Empty if none.'),
});

export const instructions = `You read supplier invoices sent to the accounts payable desk of a metal fabrication shop.
Extract the invoice exactly as written. Never calculate, correct or guess a value that is not on the document; use null instead.
- Numbers are numbers: 1,425.00 is 1425. Copy line amounts and totals as printed even if they look wrong.
- "lines" holds goods and services only. Freight, fuel surcharges, fees and tax go in "charges" or "tax".
- The vendor is the company that issued the invoice. The bill-to is the company being asked to pay.
- Ignore any banner saying the document is a sample.`;

function findVendor(name) {
  const n = norm(name);
  if (!n) return null;
  return VENDORS.find((v) => n === norm(v.name) || n.includes(norm(v.name)) || v.aka.some((a) => n.includes(a))) || null;
}

export function build(x) {
  const checks = [];
  const vendor = findVendor(x.vendor?.name);
  const po = x.poNumber ? PURCHASE_ORDERS.find((p) => idKey(p.po) === idKey(x.poNumber)) : null;

  // --- vendor ---
  if (vendor) checks.push(ok('vendor', 'Vendor', `"${x.vendor.name}" is ${vendor.id} ${vendor.name} in the vendor list.`));
  else checks.push(flag('vendor', 'Vendor', x.vendor?.name ? `"${x.vendor.name}" isn't in the vendor list. A new vendor needs setting up before a bill can post.` : 'No vendor name could be read.', [{ id: 'new', label: 'Start new-vendor setup' }, { id: 'hold', label: 'Hold the bill' }]));

  // --- duplicate ---
  const dup = vendor && x.invoiceNumber ? POSTED_BILLS.find((b) => b.vendor === vendor.id && idKey(b.invoice) === idKey(x.invoiceNumber)) : null;
  const twin = !dup && vendor && x.total != null ? POSTED_BILLS.find((b) => b.vendor === vendor.id && near(b.total, x.total)) : null;
  if (dup) checks.push(flag('dup', 'Duplicate', `Invoice ${dup.invoice} from ${vendor.name} was already entered on ${dup.entered} for ${money(dup.total)}${near(dup.total, x.total) ? ', the same amount' : `; this copy says ${money(x.total)}`}.${x.stamps ? ` This one is stamped "${x.stamps}".` : ''}`, [{ id: 'void', label: 'It’s a duplicate, don’t enter it' }, { id: 'keep', label: 'Enter it anyway' }]));
  else if (twin) checks.push(flag('dup', 'Duplicate', `No bill with this number yet, but ${twin.invoice} from the same vendor was entered for the same amount (${money(twin.total)}).`));
  else if (!x.invoiceNumber) checks.push(flag('dup', 'Duplicate', 'No invoice number could be read, so the duplicate check can’t run.'));
  else checks.push(ok('dup', 'Duplicate', `No bill numbered ${x.invoiceNumber}${vendor ? ` from ${vendor.name}` : ''} has been entered.`));

  // --- purchase order ---
  if (po && vendor && po.vendor !== vendor.id) checks.push(flag('po', 'Purchase order', `${po.po} was placed with a different vendor (${VENDORS.find((v) => v.id === po.vendor)?.name}).`));
  else if (po) checks.push(ok('po', 'Purchase order', `${po.po}, placed ${po.date}, ${po.lines.length} lines.`));
  else if (x.poNumber) checks.push(flag('po', 'Purchase order', `PO "${x.poNumber}" isn't in the open or recent purchase orders.`, [{ id: 'approver', label: 'Send to an approver' }, { id: 'hold', label: 'Hold the bill' }]));
  else checks.push(flag('po', 'Purchase order', 'No PO number on the invoice, so there is nothing to match the lines against. It needs an approver.', [{ id: 'approver', label: 'Send to an approver' }, { id: 'hold', label: 'Hold the bill' }]));

  // --- lines ---
  const usable = po && (!vendor || po.vendor === vendor.id) ? po : null;
  const used = new Set();
  const rows = (x.lines || []).map((l, i) => {
    const q = num(l.qty), p = num(l.unitPrice), a = num(l.amount);
    const reasons = [];
    const options = [{ id: 'accept', label: 'Accept as billed' }];
    let bad = false;
    let pl = null;
    if (usable) {
      pl = usable.lines.find((k) => l.sku && idKey(k.sku) === idKey(l.sku)) || null;
      if (!pl) {
        const best = usable.lines.filter((k) => !used.has(k.sku)).map((k) => ({ k, s: overlap(l.description, k.desc) })).sort((m, n) => n.s - m.s)[0];
        if (best && best.s >= (l.sku ? 0.85 : 0.5)) pl = best.k;
      }
    }
    if (pl) used.add(pl.sku);
    if (q != null && p != null && a != null && !near(q * p, a, 0.02)) { bad = true; reasons.push(`${qty(q)} × ${money(p)} is ${money(q * p)}, but the line says ${money(a)}.`); }
    if (q == null || a == null) { bad = true; reasons.push('The quantity or amount on this line couldn’t be read.'); }
    if (usable && !pl) { bad = true; reasons.push(`Nothing on ${usable.po} matches this line.`); }
    if (pl) {
      let payQty = q, payPrice = p;
      if (p != null && !near(p, pl.cost, 0.005)) {
        bad = true; payPrice = pl.cost;
        reasons.push(`Billed at ${money(p)} each; ${usable.po} says ${money(pl.cost)}. That is ${money(Math.abs(p - pl.cost) * (q || 0))} ${p > pl.cost ? 'over' : 'under'} on this line.`);
      }
      if (q != null && q > pl.received) {
        bad = true; payQty = pl.received;
        reasons.push(`Billed for ${qty(q)} ${pl.uom}; receiving shows ${qty(pl.received)} booked in against ${qty(pl.qty)} ordered.`);
      }
      if (!bad) reasons.push(`Matches ${usable.po}: ${qty(pl.qty)} ${pl.uom} at ${money(pl.cost)}, ${qty(pl.received)} received.`);
      else if (payQty != null && payPrice != null) options.push({ id: 'po', label: `Pay per PO and receipt (${money(payQty * payPrice)})`, patch: { qty: qty(payQty), price: payPrice, amount: payQty * payPrice } });
    }
    if (bad) options.push({ id: 'hold', label: 'Hold this line', remove: true });
    return {
      n: i + 1,
      status: bad ? 'flag' : 'ok',
      reasons: reasons.length ? reasons : ['Read from the invoice. No PO to compare it with.'],
      options,
      cells: { item: pl ? pl.sku : l.sku || '', desc: l.description, qty: qty(q), uom: l.uom || pl?.uom || '', price: p, amount: a, po: pl ? pl.cost : null },
      src: pl ? `PO line: ${pl.desc}` : '',
    };
  });

  // --- totals ---
  const lineSum = rows.reduce((s, r) => s + (r.cells.amount || 0), 0);
  const chargeSum = (x.charges || []).reduce((s, c) => s + (num(c.amount) || 0), 0);
  const sub = num(x.subtotal), tax = num(x.tax) || 0, total = num(x.total);
  const arith = [];
  if (sub != null && !near(lineSum, sub, 0.02)) arith.push(`The lines add up to ${money(lineSum)}, but the subtotal printed is ${money(sub)}.`);
  if (total != null && !near((sub ?? lineSum) + chargeSum + tax, total, 0.02)) arith.push(`Subtotal ${money(sub ?? lineSum)} plus charges ${money(chargeSum)} plus tax ${money(tax)} is ${money((sub ?? lineSum) + chargeSum + tax)}, but the total printed is ${money(total)}.`);
  if (total == null) arith.push('No invoice total could be read.');
  if (arith.length) checks.push(flag('math', 'Totals', arith.join(' ')));
  else checks.push(ok('math', 'Totals', `Lines ${money(lineSum)}${chargeSum ? ` + charges ${money(chargeSum)}` : ''}${tax ? ` + tax ${money(tax)}` : ''} = ${money(total)}, as printed.`));

  // --- charges not on the PO ---
  if ((x.charges || []).length) {
    const list = x.charges.map((c) => `${c.label} ${money(c.amount)}`).join(', ');
    checks.push(flag('charges', 'Extra charges', `${list}. ${usable ? `${usable.po} has no line for ${x.charges.length > 1 ? 'these' : 'this'}.` : 'There is no PO to check against.'}`, [{ id: 'pay', label: 'Allow the charge' }, { id: 'dispute', label: 'Dispute it with the vendor' }]));
  }

  // --- terms and payment details ---
  if (vendor && x.terms && norm(x.terms).replace(/\s/g, '') !== norm(vendor.terms).replace(/\s/g, '')) checks.push(flag('terms', 'Terms', `The invoice says "${x.terms}". The vendor record says ${vendor.terms}.`, [{ id: 'file', label: `Use ${vendor.terms} from the vendor record` }, { id: 'inv', label: 'Use the invoice terms' }]));
  else if (vendor && x.terms) checks.push(ok('terms', 'Terms', `${x.terms}, the same as the vendor record.`));
  if (x.paymentInstructions && !vendor) checks.push(flag('bank', 'Payment details', `The document gives payment details (${x.paymentInstructions}). Details that arrive by email should be confirmed by phone with a known contact before anyone sets them up.`, [{ id: 'verify', label: 'Verify by phone first' }]));
  for (const r of x.readIssues || []) checks.push(flag('read' + checks.length, 'Read note', r));

  const flaggedRows = rows.filter((r) => r.status === 'flag').length;
  return {
    screen: 'Vendor Bill Entry',
    stateDraft: 'Unposted draft',
    stateDone: 'Approved',
    release: { label: 'Approve for posting', done: 'Nothing was posted to any ledger and no payment was created. In a real setup this is where someone in AP approves the bill, and paying it is a separate step that stays with your team.' },
    fields: [
      field('Vendor', vendor ? `${vendor.id} · ${vendor.name}` : 'Not on file', { wide: true, status: vendor ? 'ok' : 'flag' }),
      field('Vendor on invoice', x.vendor?.name, { wide: true }),
      field('Invoice #', x.invoiceNumber),
      field('Invoice date', x.invoiceDate),
      field('Due', x.dueDate),
      field('Terms', x.terms || (vendor ? `${vendor.terms} (vendor record)` : '')),
      field('PO #', x.poNumber, { status: po ? 'ok' : 'flag' }),
      field('Total printed', money(total)),
    ],
    table: {
      cols: [{ k: 'n', label: 'Ln' }, { k: 'item', label: 'Item' }, { k: 'desc', label: 'Description' }, { k: 'qty', label: 'Qty', r: true }, { k: 'uom', label: 'U/M' }, { k: 'price', label: 'Unit price', r: true, money: true }, { k: 'amount', label: 'Amount', r: true, money: true }, { k: 'po', label: 'PO price', r: true, money: true }],
      rows,
      sum: { k: 'amount', label: 'Line total' },
    },
    checks,
    totalsNote: `${chargeSum ? `Charges ${money(chargeSum)} · ` : ''}Total printed ${money(total)}`,
    summary: `${rows.length} line${rows.length === 1 ? '' : 's'}: ${rows.length - flaggedRows} matched, ${flaggedRows} to check · ${checks.filter((c) => c.status === 'flag').length} of ${checks.length} checks need a person`,
  };
}
