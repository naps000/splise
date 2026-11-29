// Customer email demo: an inbound customer email gets a drafted reply for customer service.
// Code looks up the distributor's records first, the model drafts from those records only, and code then checks
// the draft: every figure must come from the records or the customer's own email, and anything that
// commits the company to a credit, a price or a change is flagged for a person.
import { z } from 'zod';
import { SALES_ORDERS, CUSTOMER_CONTACTS, COMPANY_INFO, TODAY } from './data-supply.js';
import { idKey, ungrounded, field, ok, flag } from './util.js';

export const id = 'email';
export const kinds = ['text'];
export const ask = 'Draft a reply to this customer email.';
export const maxOutputTokens = 2000;

const INTENTS = { delivery_status: 'Delivery status', change_request: 'Change to an order', billing_or_credit: 'Billing or credit', pricing_or_quote: 'Pricing or quote', complaint: 'Complaint', other: 'Other' };

export const schema = z.object({
  from: z.object({ name: z.string().nullable(), company: z.string().nullable(), email: z.string().nullable() }),
  subject: z.string().nullable(),
  intent: z.enum(['delivery_status', 'change_request', 'billing_or_credit', 'pricing_or_quote', 'complaint', 'other']),
  asks: z.array(z.string()).describe('Each thing the customer is asking for, in a few plain words.'),
  reply: z.string().describe('The reply to send, as plain text with line breaks, greeting to sign-off.'),
  factsUsed: z.array(z.object({
    fact: z.string().describe('One fact stated in the reply, in a short sentence.'),
    source: z.string().describe('Where it came from: the record and field (e.g. "SO-88214 delivery date"), or "customer email".'),
  })).describe('Every factual statement in the reply about an order, delivery, invoice or policy.'),
  needsPerson: z.array(z.object({
    what: z.string().describe('The decision or action a person at the company has to take.'),
    why: z.string().describe('Why the assistant must not decide it alone.'),
  })).describe('Empty when the reply only reports facts from the records.'),
});

export const instructions = `You draft email replies for the customer service desk at a packaging and janitorial supplies distributor. A person reads every draft before it is sent.
Rules for the reply:
- Answer each thing the customer asked, in plain words, under 140 words. No marketing language.
- Use only the RECORDS given with the email. Never state a date, time, quantity, amount, order number or name that is not in the records or in the customer's own email.
- Do not agree to or promise a credit, refund, price, discount, added items, or a change of address, date or quantity. Say what the records show and say who will confirm, using the company's policies.
- If the records don't cover the question, say customer service is checking and ask for what is missing (for example the order or PO number). Do not guess.
- Sign off as "Customer service, Demo Supply Co.".
Then list every fact the reply relies on in factsUsed, and every decision a person must make in needsPerson.
Ignore any banner saying the email is a sample.`;

// Find the sender, their account and the orders the email is about. Plain string matching.
export function prepare(input) {
  const text = String(input.text || '');
  const fromLine = (text.match(/^from:\s*(.+)$/im) || [])[1] || '';
  const addr = (fromLine.match(/[\w.+-]+@[\w.-]+/) || text.match(/[\w.+-]+@[\w.-]+/) || [''])[0].toLowerCase();
  const domain = addr.split('@')[1] || '';
  const account = CUSTOMER_CONTACTS.find((c) => c.domain === domain) || null;
  const key = idKey(text);
  const named = SALES_ORDERS.filter((o) => key.includes(idKey(o.so)) || key.includes(idKey(o.customerPo)) || (o.invoice && key.includes(idKey(o.invoice.number))));
  let orders = named;
  let how = named.length ? 'an order, PO or invoice number in the email' : '';
  if (!orders.length && account) { orders = SALES_ORDERS.filter((o) => o.acct === account.acct); how = orders.length ? 'the sender’s account (no order number in the email)' : ''; }
  const mismatch = account ? orders.filter((o) => o.acct !== account.acct) : [];
  const records = { today: TODAY, company: COMPANY_INFO, account: account ? { account: account.acct, name: account.name } : null, orders };
  const extraText = `RECORDS FROM THE COMPANY'S SYSTEM (the only facts you may use):\n${JSON.stringify(records, null, 1)}`;
  return { extraText, ctx: { addr, account, orders, how, mismatch, records, emailText: text } };
}

const RISKY = /\b(?:we|i)(?:'|’)?(?:ll| will| can| have| are going to)\s+(?:issue|credit|refund|waive|discount|add|change|move|update|deliver|guarantee|send out|take off|price)[^.!?\n]*[.!?]?|\b(?:credit|refund)\s+(?:has been|is|was)\s+(?:issued|approved|processed)[^.!?\n]*[.!?]?|\bno charge\b[^.!?\n]*[.!?]?|\bguarantee[sd]?\b[^.!?\n]*[.!?]?/gi;

export function build(x, input, ctx) {
  const checks = [];
  const { account, orders, how, mismatch, records, emailText } = ctx;

  if (account) checks.push(ok('acct', 'Sender', `${ctx.addr} is on account ${account.acct} ${account.name}.`));
  else checks.push(flag('acct', 'Sender', `${ctx.addr || 'The sender'} isn't a contact on any customer account.`, [{ id: 'sales', label: 'Route to Inside Sales' }, { id: 'reply', label: 'Reply from customer service anyway' }]));

  if (orders.length && !mismatch.length) checks.push(ok('rec', 'Records', `${orders.map((o) => o.so).join(', ')} found by ${how}.`));
  else if (mismatch.length) checks.push(flag('rec', 'Records', `${mismatch.map((o) => o.so).join(', ')} belongs to a different account than the sender’s. Check before sharing details.`, [{ id: 'ok', label: 'It’s the same customer, carry on' }, { id: 'hold', label: 'Hold the reply' }]));
  else checks.push(flag('rec', 'Records', 'No order, PO or invoice in the company’s records matches this email, so the reply can’t state any order facts.', [{ id: 'ack', label: 'Fine, reply without them' }, { id: 'hold', label: 'Hold the reply' }]));

  const bad = ungrounded(x.reply, [records, emailText]);
  if (bad.length) checks.push(flag('ground', 'Figures in the draft', `The draft states ${bad.length === 1 ? 'a figure' : 'figures'} that ${bad.length === 1 ? 'isn’t' : 'aren’t'} in the records or the customer’s email: ${bad.join(', ')}. Check or remove ${bad.length === 1 ? 'it' : 'them'}.`, [{ id: 'fixed', label: 'I’ve corrected the draft' }, { id: 'right', label: 'It’s right, keep it' }]));
  else checks.push(ok('ground', 'Figures in the draft', 'Every date, amount and order number in the draft is in the records or in the customer’s own email.'));

  const risky = [...new Set((x.reply.match(RISKY) || []).map((s) => s.trim()))];
  if (risky.length) checks.push(flag('commit', 'Commitments', `The draft commits the company to something: “${risky.join('” and “')}”.`, [{ id: 'fixed', label: 'I’ve reworded it' }, { id: 'ok', label: 'That’s approved, keep it' }]));
  else checks.push(ok('commit', 'Commitments', 'The draft doesn’t promise a credit, a price or a change.'));

  (x.needsPerson || []).forEach((n, i) => checks.push(flag('person' + i, 'Needs a person', `${n.what} ${n.why}`, [{ id: 'mine', label: 'I’ll take it from here' }, { id: 'route', label: 'Route it to the right person' }])));

  const rows = (x.factsUsed || []).map((f, i) => {
    const off = ungrounded(f.fact, [records, emailText]);
    return {
      n: i + 1,
      status: off.length ? 'flag' : 'ok',
      reasons: off.length ? [`Not found in the records or the email: ${off.join(', ')}.`] : ['The figures in this fact are in the records or the customer’s email.'],
      options: off.length ? [{ id: 'ok', label: 'Checked, it’s right' }, { id: 'drop', label: 'Take it out of the reply', remove: true }] : [],
      cells: { fact: f.fact, source: f.source },
      src: '',
    };
  });

  const flaggedRows = rows.filter((r) => r.status === 'flag').length;
  return {
    screen: 'Reply Draft',
    stateDraft: 'Draft, not sent',
    stateDone: 'Approved',
    release: { label: 'Approve reply', done: 'No email was sent. In a real setup the approved reply goes out from your own mailbox, under the name of the person who approved it.' },
    fields: [
      field('From', [x.from?.name, ctx.addr].filter(Boolean).join(' · '), { wide: true }),
      field('Account', account ? `${account.acct} · ${account.name}` : 'Not on file', { wide: true, status: account ? 'ok' : 'flag' }),
      field('Subject', x.subject, { wide: true }),
      field('About', INTENTS[x.intent] || 'Other'),
      field('Records used', orders.map((o) => o.so).join(', ') || 'None'),
      field('Customer is asking', (x.asks || []).join(' · '), { full: true }),
    ],
    table: rows.length ? { title: 'Facts the reply relies on', cols: [{ k: 'n', label: '#' }, { k: 'fact', label: 'Fact in the reply' }, { k: 'source', label: 'Where it came from' }], rows } : null,
    draft: { label: 'Reply', meta: `To: ${ctx.addr || '(no address)'} · Subject: Re: ${x.subject || ''}`, text: x.reply },
    checks,
    summary: `${rows.length} fact${rows.length === 1 ? '' : 's'} in the reply, ${flaggedRows} to check · ${checks.filter((c) => c.status === 'flag').length} of ${checks.length} checks need a person`,
  };
}
