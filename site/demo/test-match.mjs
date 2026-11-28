import { matchLine, matchCustomer } from './match.js';
const cases = [
  ['2x4x8 SPF stud grade', 120, 'pcs'],
  ['2x4 92 5/8 studs', 120, ''],
  ['2x6-16 #2', 40, ''],
  ['7/16 osb', 25, 'sht'],
  ['3/4 t&g', 10, 'sht'],
  ['3" deck screws 5#', 6, 'bx'],
  ['80# concrete', 4, 'bags'],
  ['housewrap 9x150', 2, 'rolls'],
  ['2x8x12 PT', 600, 'bf'],
  ['2x10x14 DF #2', 18, 'pc'],
  ['LVL 1-3/4 x 11-7/8 x 20\'', 3, 'pcs'],
  ['16d sinkers', 2, 'box'],
  ['1/2" drywall 4x12', 60, 'sht'],
  ['5/8 type x 4x8', 30, ''],
  ['casing 2-1/4 colonial primed 7\'', 40, 'pc'],
  ['base 3-1/4 primed fj 16\'', 400, 'lf'],
  ['quarter round', 20, 'pc'],
  ['drywall screws 1-5/8 25 lb', 1, 'box'],
  ['composite deck board 5/4x6x16 grey', 40, 'pc', 'TT-99812'],
  ['2x4x10', 2, 'units'],
  ['hurricane ties', 1, 'bx'],
  ['1/2 rebar 20\'', 30, 'pc'],
  ['2x4', 50, 'pc'],
  ['joist hangers 2x10', 36, 'ea'],
  ['7/16 OSB 4x8', 60, 'sht', 'OSB716'],
  ['ACQ 4x4x10', 8, ''],
  ['R-13 kraft batts 15"', 12, 'bags'],
];
for (const [d, q, u, sku] of cases) {
  const r = matchLine({ description: d, qty: q, uom: u, sku });
  console.log(r.status.padEnd(6), d.padEnd(38), '→', (r.sku || '-').padEnd(12), r.qty, r.uom, '|', r.reasons.join(' / '), '|', r.candidates.slice(0, 3).map((c) => c.sku + ':' + c.score).join(' '));
}
console.log(matchCustomer('Hollow Oak Builders LLC'), matchCustomer('Smith Homes'));
