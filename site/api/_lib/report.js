// Reports demo: a week's delivery log (CSV) becomes a draft weekly report.
// Code does all the counting. The model reads the drivers' free-text notes, sorts each problem
// delivery into a reason, and writes the summary. Code then checks every figure in the summary
// against the numbers it counted.
import { z } from 'zod';
import { ungrounded, field, ok, flag } from './util.js';

export const id = 'report';
export const kinds = ['text'];
export const ask = 'Write the weekly delivery report.';
export const maxOutputTokens = 3000;

const REASONS = {
  warehouse_loading: 'Warehouse loading',
  truck_or_equipment: 'Truck or equipment',
  traffic_or_weather: 'Traffic or weather',
  customer_site: 'Customer site',
  supplier_stock: 'Supplier or stock',
  order_error: 'Order or paperwork error',
  unclear: 'Unclear from the note',
};

export const schema = z.object({
  reasons: z.array(z.object({
    ticket: z.string().describe('The ticket number exactly as given.'),
    reason: z.enum(['warehouse_loading', 'truck_or_equipment', 'traffic_or_weather', 'customer_site', 'supplier_stock', 'order_error', 'unclear']).describe('The main cause, judged from the driver note. Use "unclear" when the note does not say.'),
  })).describe('One entry for every problem delivery listed.'),
  summary: z.string().describe('The report body: one short paragraph, under 110 words, plain language, for the operations manager.'),
  watch: z.array(z.string()).describe('Up to three short things to look at next week, each grounded in the notes or the numbers.'),
});

export const instructions = `You write the weekly delivery report for the operations manager of a packaging and janitorial supplies distributor that runs its own delivery trucks. A person reads and approves it.
You are given NUMBERS that were already counted by code, and the PROBLEM DELIVERIES with the drivers' notes.
- For every problem delivery, choose the main reason from the driver note. If the note does not say why, use "unclear". Do not guess.
- Write the summary using only the NUMBERS given and your own count of reasons. Never state a number, percentage, day, route or customer that is not in the NUMBERS or the problem list. Do not calculate new percentages or averages.
- Say what happened and what drove it. No praise, no filler, no recommendations in the summary.
- "watch" is up to three specific things to look at next week, each tied to a note or a number.
Ignore any banner saying the data is a sample.`;

// ---------- CSV ----------
function parseCsv(text) {
  const rows = [];
  let row = [], cur = '', q = false;
  const s = String(text).replace(/\r\n?/g, '\n');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cur); cur = ''; } else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; } else cur += ch;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim() !== '') && !/^\s*#/.test(r[0]));
}

const NEED = ['date', 'ticket', 'customer', 'route', 'promised_by', 'delivered_at', 'status', 'exception', 'note'];
const mins = (t) => { const m = String(t || '').match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; };
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const dayName = (d) => { const t = new Date(d + 'T12:00:00Z'); return Number.isNaN(t.getTime()) ? d : DAY[t.getUTCDay()]; };

export function prepare(input) {
  const table = parseCsv(input.text || '');
  if (table.length < 2) throw Object.assign(new Error('That doesn’t look like a CSV with a header row and at least one delivery.'), { userError: true });
  const head = table[0].map((h) => h.trim().toLowerCase());
  const missing = NEED.filter((c) => !head.includes(c));
  if (missing.length) throw Object.assign(new Error(`The delivery log needs these columns: ${NEED.join(', ')}. Missing: ${missing.join(', ')}.`), { userError: true });
  if (table.length > 121) throw Object.assign(new Error('Up to 120 deliveries per report in this demo.'), { userError: true });
  const rows = table.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()])));

  const problems = [];
  const quality = [];
  const byDay = {}, byRoute = {}, byCustomer = {};
  let delivered = 0, late = 0, failed = 0, exceptions = 0, lateMin = 0, onTime = 0;
  for (const r of rows) {
    const p = mins(r.promised_by), d = mins(r.delivered_at);
    const isFailed = /fail|resched|not deliv|no deliv/i.test(r.status);
    const exc = /^(none|no|-)?$/i.test(r.exception) ? '' : r.exception.toLowerCase();
    let what = [];
    let minutes = 0;
    if (isFailed) { failed += 1; what.push('Not delivered'); }
    else {
      delivered += 1;
      if (p == null || d == null) quality.push(`${r.ticket}: no ${p == null ? 'promised' : 'delivered'} time`);
      else if (d > p) { late += 1; minutes = d - p; lateMin += minutes; what.push(`Late ${minutes} min`); } else onTime += 1;
    }
    if (exc) { exceptions += 1; what.push(exc[0].toUpperCase() + exc.slice(1)); }
    const day = dayName(r.date);
    byDay[day] = byDay[day] || { deliveries: 0, problems: 0 };
    byDay[day].deliveries += 1;
    byRoute[r.route] = byRoute[r.route] || { deliveries: 0, problems: 0 };
    byRoute[r.route].deliveries += 1;
    if (what.length) {
      byDay[day].problems += 1;
      byRoute[r.route].problems += 1;
      byCustomer[r.customer] = (byCustomer[r.customer] || 0) + 1;
      problems.push({ ticket: r.ticket, day, customer: r.customer, route: r.route, what: what.join(', '), note: r.note || '' });
    }
  }
  const timed = onTime + late;
  const worst = Object.entries(byDay).sort((a, b) => b[1].problems - a[1].problems)[0];
  const repeat = Object.entries(byCustomer).filter(([, n]) => n >= 2).map(([c, n]) => ({ customer: c, problems: n }));
  const dates = rows.map((r) => r.date).filter(Boolean).sort();
  const numbers = {
    week: dates.length ? `${dates[0]} to ${dates[dates.length - 1]}` : '',
    deliveriesScheduled: rows.length,
    delivered,
    onTime,
    onTimePercent: timed ? Math.round((onTime / timed) * 100) : null,
    late,
    averageMinutesLate: late ? Math.round(lateMin / late) : 0,
    notDelivered: failed,
    shortDamagedOrRefused: exceptions,
    problemDeliveries: problems.length,
    worstDay: worst && worst[1].problems ? { day: worst[0], problems: worst[1].problems, deliveries: worst[1].deliveries } : null,
    byRoute: Object.entries(byRoute).map(([route, v]) => ({ route, ...v })),
    customersWithTwoOrMoreProblems: repeat,
  };
  const extraText = `NUMBERS (counted by code, use only these):\n${JSON.stringify(numbers, null, 1)}\n\nPROBLEM DELIVERIES:\n${JSON.stringify(problems, null, 1)}`;
  return { extraText, ctx: { numbers, problems, quality }, replaceInput: true };
}

export function build(x, input, ctx) {
  const { numbers: n, problems, quality } = ctx;
  const checks = [];
  const given = new Map((x.reasons || []).map((r) => [String(r.ticket).trim().toUpperCase(), r.reason]));
  const reasonOpts = Object.entries(REASONS).filter(([k]) => k !== 'unclear').map(([k, label]) => ({ id: k, label, patch: { reason: label } }));

  const counts = {};
  const rows = problems.map((p, i) => {
    const r = given.get(p.ticket.toUpperCase());
    const key = r && REASONS[r] ? r : 'unclear';
    counts[REASONS[key]] = (counts[REASONS[key]] || 0) + 1;
    const bad = key === 'unclear';
    return {
      n: i + 1,
      status: bad ? 'flag' : 'ok',
      reasons: [bad ? (r ? 'The driver’s note doesn’t say why. Pick a reason if you know it.' : 'The model didn’t return a reason for this ticket.') : `Reason read from the driver’s note: “${p.note}”`],
      options: bad ? [...reasonOpts, { id: 'unknown', label: 'Leave as unknown' }] : [],
      cells: { ticket: p.ticket, day: p.day.slice(0, 3), customer: p.customer, what: p.what, note: p.note, reason: REASONS[key] },
      src: '',
    };
  });

  const text = [x.summary, ...(x.watch || [])].join('\n');
  const bad = ungrounded(text, [n, problems, counts], { percents: [n.onTimePercent, n.onTimePercent == null ? null : 100 - n.onTimePercent] });
  if (bad.length) checks.push(flag('ground', 'Figures in the draft', `The draft states ${bad.length === 1 ? 'a figure' : 'figures'} that code didn’t count: ${bad.join(', ')}. Check or remove ${bad.length === 1 ? 'it' : 'them'}.`, [{ id: 'fixed', label: 'I’ve corrected the draft' }, { id: 'right', label: 'It’s right, keep it' }]));
  else checks.push(ok('ground', 'Figures in the draft', 'Every number in the draft matches a number counted from the log.'));

  const extra = [...given.keys()].filter((t) => !problems.some((p) => p.ticket.toUpperCase() === t));
  if (extra.length) checks.push(flag('extra', 'Tickets', `The model gave reasons for tickets that aren’t problem deliveries in the log: ${extra.join(', ')}. They were ignored.`));
  if (quality.length) checks.push(flag('quality', 'Log quality', `${quality.length} delivered ticket${quality.length === 1 ? ' has' : 's have'} a missing time, so ${quality.length === 1 ? 'it isn’t' : 'they aren’t'} counted as on time or late: ${quality.slice(0, 4).join('; ')}.`));
  else checks.push(ok('quality', 'Log quality', 'Every delivered ticket has a promised and a delivered time.'));
  checks.push(ok('count', 'Counting', `${n.deliveriesScheduled} deliveries counted by code, ${n.problemDeliveries} with a problem. The model wrote the words and sorted the notes; it didn’t do the arithmetic.`));

  const reasonLine = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ');
  const draft = `${x.summary.trim()}${(x.watch || []).length ? `\n\nTo look at next week:\n${x.watch.map((w) => `- ${w}`).join('\n')}` : ''}`;
  const flaggedRows = rows.filter((r) => r.status === 'flag').length;
  return {
    screen: 'Weekly Delivery Report',
    stateDraft: 'Draft',
    stateDone: 'Approved',
    release: { label: 'Approve report', done: 'Nothing was emailed or filed. In a real setup the approved report goes to the people who get it each week.' },
    fields: [
      field('Week', n.week, { wide: true }),
      field('Scheduled', n.deliveriesScheduled),
      field('Delivered', n.delivered),
      field('On time', n.onTimePercent == null ? '' : `${n.onTime} of ${n.onTime + n.late} (${n.onTimePercent}%)`),
      field('Late', n.late),
      field('Average late', n.late ? `${n.averageMinutesLate} min` : ''),
      field('Not delivered', n.notDelivered),
      field('Short, damaged or refused', n.shortDamagedOrRefused),
      field('Worst day', n.worstDay ? `${n.worstDay.day} (${n.worstDay.problems} of ${n.worstDay.deliveries})` : ''),
      field('Problems by reason', reasonLine, { full: true }),
    ],
    table: { title: 'Problem deliveries', cols: [{ k: 'ticket', label: 'Ticket' }, { k: 'day', label: 'Day' }, { k: 'customer', label: 'Customer' }, { k: 'what', label: 'What happened' }, { k: 'reason', label: 'Reason' }], rows },
    draft: { label: 'Report', meta: `Weekly delivery report · ${n.week}`, text: draft },
    checks,
    summary: `${n.deliveriesScheduled} deliveries, ${rows.length} with a problem: ${rows.length - flaggedRows} sorted by reason, ${flaggedRows} unclear`,
  };
}
