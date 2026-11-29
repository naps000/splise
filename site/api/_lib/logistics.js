// Logistics paperwork demo: a bill of lading, delivery note or packing slip becomes a draft receipt
// against a load that Demo Logistics (a made-up 3PL warehouse) is expecting for one of its clients.
// The model only reads; `build` is plain code.
import { z } from 'zod';
import { INBOUND } from './data-3pl.js';
import { norm, qty, idKey, overlap, num, field, ok, flag } from './util.js';

export const id = 'logistics';
export const kinds = ['pdf', 'image', 'text'];
export const ask = 'Read this delivery document.';
export const maxOutputTokens = 3000;

export const schema = z.object({
  docType: z.enum(['bill_of_lading', 'delivery_note', 'packing_slip', 'proof_of_delivery', 'other']),
  docNumber: z.string().nullable().describe('The BOL, delivery note or packing slip number, as written.'),
  date: z.string().nullable().describe('Ship or delivery date as written.'),
  shipper: z.string().nullable().describe('The supplier who shipped the goods (ship-from), not the carrier.'),
  carrier: z.string().nullable().describe('The trucking company. null if the supplier delivered on its own truck or it is not stated.'),
  proNumber: z.string().nullable().describe('Carrier PRO or tracking number. null if none.'),
  trailer: z.string().nullable().describe('Trailer number and seal number as written, e.g. "Trailer 5381, seal 0044719". null if none.'),
  consignee: z.string().nullable().describe('Who the goods are delivered to, as written, including any "c/o" or "for" name.'),
  references: z.array(z.string()).describe('Every reference number on the document that could identify the order: ASN, PO, order or customer reference numbers, exactly as written. Do not include the document number itself or the PRO number.'),
  lines: z.array(z.object({
    description: z.string().describe('Item text as written.'),
    sku: z.string().nullable().describe('Item number printed on the line. null if none.'),
    qty: z.number().nullable().describe('Quantity shipped or delivered on this document, as written. If both an ordered and a shipped quantity are printed, use the shipped one.'),
    uom: z.string().nullable(),
    note: z.string().nullable().describe('Anything written against this line, such as "24 B/O" or "damaged". null if none.'),
  })),
  packages: z.string().nullable().describe('Pallet count as written, e.g. "12 pallets". null if none.'),
  weight: z.string().nullable().describe('As written, with the unit. null if none.'),
  receivedBy: z.string().nullable().describe('Name of the person who signed for the delivery. null if nobody signed.'),
  signed: z.boolean().nullable().describe('true if there is a receiving signature, false if the signature box is empty, null if the document has no place for one.'),
  exceptions: z.string().nullable().describe('Shortages, damage or other exceptions written on the document, including handwriting or stamps. null if none.'),
  readIssues: z.array(z.string()).describe('Short notes about anything hard to read. Empty if none.'),
});

export const instructions = `You read inbound delivery paperwork (bills of lading, delivery notes, packing slips) at the receiving dock of a third-party warehouse that stores goods for client companies.
Extract the document exactly as written. Never correct or guess a value that is not on the document; use null instead.
- One entry in "lines" per item shipped. qty is what this document says was shipped or delivered.
- Handwritten or stamped remarks about shortages, backorders or damage matter: put them in the line note or in "exceptions".
- The shipper is the supplier, the carrier is the trucking company, the consignee is who receives the goods.
- Ignore any banner saying the document is a sample.`;

const DOC = { bill_of_lading: 'Bill of lading', delivery_note: 'Delivery note', packing_slip: 'Packing slip', proof_of_delivery: 'Proof of delivery', other: 'Delivery document' };
const lineHit = (l, k) => (l.sku && idKey(k.sku) === idKey(l.sku)) || overlap(l.description, k.desc) >= 0.5;

export function build(x) {
  const checks = [];
  const refs = (x.references || []).filter(Boolean);
  const sn = norm(x.shipper);
  const fromSupplier = sn ? INBOUND.filter((a) => sn === norm(a.supplier) || sn.includes(norm(a.supplier)) || a.aka.some((k) => sn.includes(k))) : [];
  const isOpen = (a) => a.lines.some((l) => l.received < l.qty);

  let asn = INBOUND.find((a) => refs.some((r) => idKey(r) === idKey(a.asn) || idKey(r) === idKey(a.clientPo))) || null;
  let guessed = false;
  if (!asn && fromSupplier.length) {
    const scored = fromSupplier.filter(isOpen).map((a) => ({ a, s: (x.lines || []).filter((l) => a.lines.some((k) => lineHit(l, k))).length })).sort((m, n) => n.s - m.s);
    if (scored.length && scored[0].s > 0) { asn = scored[0].a; guessed = true; }
  }
  const supplierOk = asn ? fromSupplier.includes(asn) : fromSupplier.length > 0;

  if (asn && guessed) checks.push(flag('asn', 'Expected load', `${refs.length ? `Reference ${refs.map((r) => `"${r}"`).join(', ')} isn't an expected load.` : 'No reference number on the document.'} The closest open load from ${asn.supplier} is ${asn.asn} for ${asn.client}, and its items match, so the draft uses it.`, [{ id: 'use', label: `Yes, receive against ${asn.asn}` }, { id: 'hold', label: 'Hold the load and call the client' }]));
  else if (asn && !isOpen(asn)) checks.push(flag('asn', 'Expected load', `${asn.asn} for ${asn.client} was already received in full. This may be a second copy of the paperwork or an unexpected repeat shipment.`, [{ id: 'hold', label: 'Hold the load and call the client' }, { id: 'recv', label: 'Receive it as an extra' }]));
  else if (asn) checks.push(ok('asn', 'Expected load', `${asn.asn} for ${asn.client} (their PO ${asn.clientPo}), expected ${asn.expected}.`));
  else checks.push(flag('asn', 'Expected load', `${refs.length ? `Reference ${refs.join(', ')} isn't an expected load` : 'No reference number on the document'}, and nothing open from this supplier matches. The warehouse isn't expecting this.`, [{ id: 'hold', label: 'Hold the load and call the client' }]));

  if (asn && supplierOk) checks.push(ok('supplier', 'Supplier', `"${x.shipper}" is the supplier on ${asn.asn}.`));
  else if (asn) checks.push(flag('supplier', 'Supplier', `The document says the shipper is "${x.shipper || 'not readable'}". ${asn.asn} expects ${asn.supplier}.`));
  else checks.push(flag('supplier', 'Supplier', x.shipper ? `No open load is expected from "${x.shipper}".` : 'No shipper name could be read.'));

  const seen = new Set();
  const rows = (x.lines || []).map((l, i) => {
    const q = num(l.qty);
    const reasons = [];
    const options = [];
    let bad = false;
    let pl = null;
    if (asn) {
      pl = asn.lines.find((k) => l.sku && idKey(k.sku) === idKey(l.sku)) || null;
      if (!pl) {
        // No item number match: fall back to the wording, more strictly when the document printed a number we don't know.
        const best = asn.lines.filter((k) => !seen.has(k.sku)).map((k) => ({ k, s: overlap(l.description, k.desc) })).sort((a, b) => b.s - a.s)[0];
        if (best && best.s >= (l.sku ? 0.85 : 0.5)) pl = best.k;
      }
    }
    if (pl) seen.add(pl.sku);
    const openQty = pl ? pl.qty - pl.received : null;
    if (q == null) { bad = true; reasons.push('The shipped quantity couldn’t be read.'); }
    if (asn && !pl) {
      bad = true;
      reasons.push(`${asn.asn} doesn't list this item. It may be a substitution or a mis-pick by the supplier.`);
      options.push({ id: 'quarantine', label: 'Put it in the hold area, tell the client' }, { id: 'refuse', label: 'Refuse it', remove: true });
    }
    if (pl && q != null) {
      if (q < openQty) {
        bad = true;
        reasons.push(`${qty(q)} ${pl.uom} on this delivery against ${qty(openQty)} expected on ${asn.asn}. ${qty(openQty - q)} short.`);
        options.push({ id: 'short', label: `Receive ${qty(q)}, report ${qty(openQty - q)} short to the client` });
      } else if (q > openQty) {
        bad = true;
        reasons.push(`${qty(q)} ${pl.uom} on this delivery, but ${qty(openQty)} expected on ${asn.asn}. ${qty(q - openQty)} over.`);
        options.push({ id: 'over', label: `Receive all ${qty(q)}, report the overage` }, { id: 'cap', label: `Receive ${qty(openQty)}, hold ${qty(q - openQty)}`, patch: { recv: qty(openQty), variance: '0' } });
      } else reasons.push(`Matches ${asn.asn}: ${qty(openQty)} ${pl.uom} expected, ${qty(q)} delivered.`);
    }
    if (l.note) { bad = true; reasons.push(`Written on the line: “${l.note}”.`); if (!options.length) options.push({ id: 'ack', label: 'Noted, receive as counted' }); }
    if (bad && !options.length) options.push({ id: 'ack', label: 'Receive as read' }, { id: 'hold', label: 'Hold this line', remove: true });
    return {
      n: i + 1,
      status: bad ? 'flag' : 'ok',
      reasons,
      options,
      cells: { item: pl ? pl.sku : l.sku || '', desc: pl ? pl.desc : l.description, expected: pl ? qty(openQty) : '', recv: qty(q), uom: pl?.uom || l.uom || '', variance: pl && q != null ? (q - openQty > 0 ? '+' : '') + qty(q - openQty) : '' },
      src: `On the document: ${qty(q) || '?'} ${l.uom || ''} · ${l.description}`,
    };
  });

  // Expected lines that are not on this document at all.
  if (asn && isOpen(asn)) for (const k of asn.lines) {
    if (seen.has(k.sku) || k.received >= k.qty) continue;
    rows.push({
      n: rows.length + 1, status: 'flag',
      reasons: [`${asn.asn} expects ${qty(k.qty - k.received)} ${k.uom} of this, and it isn't on the document.`],
      options: [{ id: 'short', label: 'Report it short to the client' }, { id: 'later', label: 'It’s on a later truck, leave it open' }],
      cells: { item: k.sku, desc: k.desc, expected: qty(k.qty - k.received), recv: '0', uom: k.uom, variance: '-' + qty(k.qty - k.received) },
      src: 'Not on the document',
    });
  }

  const docPallets = num((x.packages || '').match(/\d+/)?.[0]);
  if (asn && docPallets != null && docPallets !== asn.pallets) checks.push(flag('pallets', 'Pallet count', `The document says ${x.packages}. ${asn.asn} was advised as ${asn.pallets} pallets.`, [{ id: 'count', label: 'Counted on the dock, document is right' }, { id: 'hold', label: 'Recount before receiving' }]));
  else if (asn && docPallets != null) checks.push(ok('pallets', 'Pallet count', `${x.packages}, the same as advised on ${asn.asn}.`));

  if (x.exceptions) checks.push(flag('exc', 'Exceptions noted', `Written on the document: “${x.exceptions}”.`, [{ id: 'claim', label: 'Receive, photograph and report to the client' }, { id: 'ack', label: 'Noted, nothing to report' }]));
  else checks.push(ok('exc', 'Exceptions noted', 'No shortage or damage remarks on the document.'));

  if (x.signed === false || (!x.receivedBy && x.signed !== true)) checks.push(flag('sign', 'Receiving signature', 'Nobody has signed for this delivery on the document.', [{ id: 'count', label: 'I’ve counted it, sign it in' }, { id: 'hold', label: 'Hold until it’s counted' }]));
  else checks.push(ok('sign', 'Receiving signature', `Signed for by ${x.receivedBy || 'the receiver'}.`));
  for (const r of x.readIssues || []) checks.push(flag('read' + checks.length, 'Read note', r));

  const flaggedRows = rows.filter((r) => r.status === 'flag').length;
  return {
    screen: 'Inbound Receiving',
    stateDraft: 'Draft receipt',
    stateDone: 'Received',
    release: { label: 'Post receipt', done: 'No stock was received into any system and nothing was sent to the client or the supplier. In a real setup this is where someone on the dock posts the receipt in your WMS.' },
    fields: [
      field('Client', asn ? asn.client : 'Not matched', { wide: true, status: asn ? 'ok' : 'flag' }),
      field('Expected load', asn ? `${asn.asn} · PO ${asn.clientPo}` : '', { wide: true, status: asn && !guessed ? 'ok' : 'flag' }),
      field('Supplier', x.shipper, { wide: true }),
      field('Reference on document', refs.join(', ')),
      field(DOC[x.docType] || 'Document', x.docNumber),
      field('Date', x.date),
      field('Carrier', x.carrier || 'Supplier truck'),
      field('PRO #', x.proNumber),
      field('Trailer / seal', x.trailer),
      field('Pallets', x.packages),
      field('Weight', x.weight),
    ],
    table: {
      cols: [{ k: 'n', label: 'Ln' }, { k: 'item', label: 'Item' }, { k: 'desc', label: 'Description' }, { k: 'expected', label: 'Expected', r: true }, { k: 'recv', label: 'This delivery', r: true }, { k: 'uom', label: 'U/M' }, { k: 'variance', label: 'Variance', r: true }],
      rows,
    },
    checks,
    summary: `${rows.length} line${rows.length === 1 ? '' : 's'}: ${rows.length - flaggedRows} matched, ${flaggedRows} to check · ${checks.filter((c) => c.status === 'flag').length} of ${checks.length} checks need a person`,
  };
}
