// Fictional item master for "Demo Yard", a made-up lumber and building-materials dealer.
// Every SKU, description and price here is invented for the Splise demo.
// Prices are fictional USD in a 2025–26 US lumber-yard retail range. They are not quotes.
//
// uom:  the unit the yard stocks and prices in (PC, SHT, BOX, BAG, EA, ROLL, BDL, PAIL, TUBE, LF).
// conv: other units a customer might order in, as "how many of that unit make one stock unit".
//       e.g. a 2x4x8 has conv.BF = 5.333 (one piece is 5.333 board feet) and conv.LF = 8.
// alias: customer part numbers or old SKUs the yard has on file for this item.

const lumber = [];
const NOMINAL = { '2x4': [2, 4], '2x6': [2, 6], '2x8': [2, 8], '2x10': [2, 10], '2x12': [2, 12], '4x4': [4, 4], '6x6': [6, 6], '1x4': [1, 4], '1x6': [1, 6] };
const price = (bf, rate) => Math.round(bf * rate * 100) / 100;

function addLumber(prefix, dim, lengths, species, rate, extra = {}) {
  const [t, w] = NOMINAL[dim];
  for (const L of lengths) {
    const bf = Math.round(((t * w * L) / 12) * 1000) / 1000;
    lumber.push({
      sku: `${prefix}${dim.replace('x', '')}${String(L).padStart(2, '0')}`,
      desc: `${dim}x${L} ${species}`,
      cat: extra.cat || 'Dimensional lumber',
      uom: 'PC',
      price: price(bf, rate),
      conv: { BF: bf, LF: L, MBF: bf / 1000 },
      dims: { t, w, len: L },
      tags: extra.tags || [],
    });
  }
}

addLumber('SPF', '2x4', [8, 10, 12, 14, 16], 'SPF #2&Btr KD', 0.82, { tags: ['spf', 'kd', 'grade2'] });
addLumber('SPF', '2x6', [8, 10, 12, 14, 16], 'SPF #2&Btr KD', 0.86, { tags: ['spf', 'kd', 'grade2'] });
addLumber('DF', '2x8', [10, 12, 14, 16], 'Doug Fir #2 KD', 1.12, { tags: ['df', 'kd', 'grade2'] });
addLumber('DF', '2x10', [10, 12, 14, 16, 20], 'Doug Fir #2 KD', 1.18, { tags: ['df', 'kd', 'grade2'] });
addLumber('DF', '2x12', [12, 16, 20], 'Doug Fir #2 KD', 1.26, { tags: ['df', 'kd', 'grade2'] });
addLumber('PT', '2x4', [8, 12, 16], 'SYP #2 pressure treated ground contact', 1.22, { cat: 'Treated lumber', tags: ['pt', 'syp', 'grade2', 'gc'] });
addLumber('PT', '2x6', [8, 12, 16], 'SYP #2 pressure treated ground contact', 1.24, { cat: 'Treated lumber', tags: ['pt', 'syp', 'grade2', 'gc'] });
addLumber('PT', '2x8', [12, 16], 'SYP #2 pressure treated ground contact', 1.28, { cat: 'Treated lumber', tags: ['pt', 'syp', 'grade2', 'gc'] });
addLumber('PT', '4x4', [8, 10, 12], 'SYP #2 pressure treated ground contact', 1.30, { cat: 'Treated lumber', tags: ['pt', 'syp', 'grade2', 'gc', 'post'] });
addLumber('PT', '6x6', [10, 12], 'SYP #2 pressure treated ground contact', 1.38, { cat: 'Treated lumber', tags: ['pt', 'syp', 'grade2', 'gc', 'post'] });

const items = [
  ...lumber,
  // Precut studs
  { sku: 'SPF24STUD', desc: '2x4x92-5/8 SPF stud precut', cat: 'Dimensional lumber', uom: 'PC', price: 4.19, conv: { BF: 5.146, LF: 7.719 }, dims: { t: 2, w: 4, len: 7.719 }, tags: ['spf', 'stud', 'precut', 'kd'] },
  { sku: 'SPF24STUD104', desc: '2x4x104-5/8 SPF stud precut', cat: 'Dimensional lumber', uom: 'PC', price: 5.29, conv: { BF: 5.813, LF: 8.719 }, dims: { t: 2, w: 4, len: 8.719 }, tags: ['spf', 'stud', 'precut', 'kd'] },
  { sku: 'SPF26STUD', desc: '2x6x92-5/8 SPF stud precut', cat: 'Dimensional lumber', uom: 'PC', price: 7.39, conv: { BF: 7.719, LF: 7.719 }, dims: { t: 2, w: 6, len: 7.719 }, tags: ['spf', 'stud', 'precut', 'kd'] },
  // Engineered lumber, sold by the linear foot
  { sku: 'LVL1311875', desc: 'LVL beam 1-3/4 x 11-7/8', cat: 'Engineered lumber', uom: 'LF', price: 7.85, conv: {}, tags: ['lvl', 'beam', 'engineered'], size: '1-3/4 x 11-7/8' },
  { sku: 'LVL1391425', desc: 'LVL beam 1-3/4 x 9-1/4', cat: 'Engineered lumber', uom: 'LF', price: 6.40, conv: {}, tags: ['lvl', 'beam', 'engineered'], size: '1-3/4 x 9-1/4' },
  { sku: 'IJ11875', desc: 'I-joist 11-7/8 in, 2-5/16 flange', cat: 'Engineered lumber', uom: 'LF', price: 3.15, conv: {}, tags: ['ijoist', 'joist', 'engineered'], size: '11-7/8' },
  // Sheet goods
  { sku: 'OSB716', desc: '7/16 OSB sheathing 4x8', cat: 'Panels', uom: 'SHT', price: 14.85, conv: { EA: 1, PC: 1 }, panel: { th: '7/16', size: '4x8' }, tags: ['osb', 'sheathing'] },
  { sku: 'OSB716-9', desc: '7/16 OSB sheathing 4x9', cat: 'Panels', uom: 'SHT', price: 17.40, conv: { EA: 1, PC: 1 }, panel: { th: '7/16', size: '4x9' }, tags: ['osb', 'sheathing'] },
  { sku: 'OSB2332TG', desc: '23/32 OSB subfloor tongue and groove 4x8', cat: 'Panels', uom: 'SHT', price: 19.85, conv: { EA: 1, PC: 1 }, panel: { th: '23/32', size: '4x8' }, tags: ['osb', 'subfloor', 'tg'] },
  { sku: 'PLY1532CDX', desc: '15/32 CDX plywood 4x8', cat: 'Panels', uom: 'SHT', price: 27.90, conv: { EA: 1, PC: 1 }, panel: { th: '15/32', size: '4x8' }, tags: ['plywood', 'cdx'] },
  { sku: 'PLY1932CDX', desc: '19/32 CDX plywood 4x8', cat: 'Panels', uom: 'SHT', price: 34.75, conv: { EA: 1, PC: 1 }, panel: { th: '19/32', size: '4x8' }, tags: ['plywood', 'cdx'] },
  { sku: 'PLY2332TG', desc: '23/32 plywood subfloor tongue and groove 4x8', cat: 'Panels', uom: 'SHT', price: 44.20, conv: { EA: 1, PC: 1 }, panel: { th: '23/32', size: '4x8' }, tags: ['plywood', 'subfloor', 'tg'] },
  { sku: 'PLY12ACX', desc: '1/2 ACX sanded plywood 4x8', cat: 'Panels', uom: 'SHT', price: 42.10, conv: { EA: 1, PC: 1 }, panel: { th: '1/2', size: '4x8' }, tags: ['plywood', 'acx', 'sanded'] },
  { sku: 'PLY34PT', desc: '3/4 pressure treated plywood 4x8', cat: 'Panels', uom: 'SHT', price: 58.40, conv: { EA: 1, PC: 1 }, panel: { th: '3/4', size: '4x8' }, tags: ['plywood', 'pt'] },
  // Drywall
  { sku: 'GYP12-48', desc: '1/2 drywall regular 4x8', cat: 'Drywall', uom: 'SHT', price: 13.20, conv: { EA: 1, PC: 1 }, panel: { th: '1/2', size: '4x8' }, tags: ['drywall'] },
  { sku: 'GYP12-412', desc: '1/2 drywall regular 4x12', cat: 'Drywall', uom: 'SHT', price: 19.10, conv: { EA: 1, PC: 1 }, panel: { th: '1/2', size: '4x12' }, tags: ['drywall'] },
  { sku: 'GYP12MR-48', desc: '1/2 drywall moisture resistant 4x8', cat: 'Drywall', uom: 'SHT', price: 17.60, conv: { EA: 1, PC: 1 }, panel: { th: '1/2', size: '4x8' }, tags: ['drywall', 'mr'] },
  { sku: 'GYP58X-48', desc: '5/8 drywall type X fire rated 4x8', cat: 'Drywall', uom: 'SHT', price: 16.90, conv: { EA: 1, PC: 1 }, panel: { th: '5/8', size: '4x8' }, tags: ['drywall', 'typex'] },
  { sku: 'GYP58X-412', desc: '5/8 drywall type X fire rated 4x12', cat: 'Drywall', uom: 'SHT', price: 24.80, conv: { EA: 1, PC: 1 }, panel: { th: '5/8', size: '4x12' }, tags: ['drywall', 'typex'] },
  { sku: 'JCAP45', desc: 'Joint compound all purpose 4.5 gal pail', cat: 'Drywall', uom: 'PAIL', price: 21.40, conv: { EA: 1 }, tags: ['compound', 'mud'] },
  { sku: 'JTAPE500', desc: 'Paper joint tape 500 ft roll', cat: 'Drywall', uom: 'ROLL', price: 6.25, conv: { EA: 1 }, tags: ['tape'] },
  { sku: 'CBEAD8', desc: 'Corner bead metal 8 ft', cat: 'Drywall', uom: 'PC', price: 3.10, conv: { EA: 1, LF: 8 }, tags: ['cornerbead'] },
  // Fasteners
  { sku: 'N16DSINK50', desc: '16d sinker nails vinyl coated 50 lb box', cat: 'Fasteners', uom: 'BOX', price: 79.00, conv: { LB: 50 }, tags: ['nail', '16d', 'sinker'] },
  { sku: 'N8DCOM50', desc: '8d common nails bright 50 lb box', cat: 'Fasteners', uom: 'BOX', price: 82.00, conv: { LB: 50 }, tags: ['nail', '8d', 'common'] },
  { sku: 'N10DHDG50', desc: '10d common nails hot dip galvanized 50 lb box', cat: 'Fasteners', uom: 'BOX', price: 118.00, conv: { LB: 50 }, tags: ['nail', '10d', 'common', 'galv'] },
  { sku: 'NC21-312', desc: 'Framing nails 21 deg plastic collated 3-1/4 x .131 bright, 4000 ct box', cat: 'Fasteners', uom: 'BOX', price: 64.50, conv: {}, tags: ['nail', 'collated', 'framing', 'strip'] },
  { sku: 'NC21-312G', desc: 'Framing nails 21 deg plastic collated 3-1/4 x .131 galv, 2000 ct box', cat: 'Fasteners', uom: 'BOX', price: 71.00, conv: {}, tags: ['nail', 'collated', 'framing', 'strip', 'galv'] },
  { sku: 'SCRDK3-5', desc: 'Deck screws 3 in coated 5 lb box', cat: 'Fasteners', uom: 'BOX', price: 34.90, conv: { LB: 5 }, tags: ['screw', 'deck'] },
  { sku: 'SCRDK212-5', desc: 'Deck screws 2-1/2 in coated 5 lb box', cat: 'Fasteners', uom: 'BOX', price: 33.50, conv: { LB: 5 }, tags: ['screw', 'deck'] },
  { sku: 'SCRDW158-25', desc: 'Drywall screws 1-5/8 coarse thread 25 lb box', cat: 'Fasteners', uom: 'BOX', price: 89.00, conv: { LB: 25 }, tags: ['screw', 'drywall'] },
  { sku: 'SCRDW114-25', desc: 'Drywall screws 1-1/4 coarse thread 25 lb box', cat: 'Fasteners', uom: 'BOX', price: 86.00, conv: { LB: 25 }, tags: ['screw', 'drywall'] },
  { sku: 'JH210', desc: 'Joist hanger 2x10 galvanized', cat: 'Connectors', uom: 'EA', price: 2.35, conv: { PC: 1 }, tags: ['hanger', 'joist', 'galv'], size: '2x10' },
  { sku: 'JH28', desc: 'Joist hanger 2x8 galvanized', cat: 'Connectors', uom: 'EA', price: 1.95, conv: { PC: 1 }, tags: ['hanger', 'joist', 'galv'], size: '2x8' },
  { sku: 'JH26', desc: 'Joist hanger 2x6 galvanized', cat: 'Connectors', uom: 'EA', price: 1.55, conv: { PC: 1 }, tags: ['hanger', 'joist', 'galv'], size: '2x6' },
  { sku: 'HTIE25', desc: 'Hurricane tie galvanized 18 ga', cat: 'Connectors', uom: 'EA', price: 0.89, conv: { PC: 1 }, tags: ['hurricane', 'tie', 'galv'] },
  { sku: 'PBASE44', desc: 'Post base 4x4 adjustable galvanized', cat: 'Connectors', uom: 'EA', price: 11.60, conv: { PC: 1 }, tags: ['post', 'base', 'galv'], size: '4x4' },
  { sku: 'ADH10', desc: 'Construction adhesive subfloor 28 oz tube', cat: 'Fasteners', uom: 'TUBE', price: 7.45, conv: { EA: 1 }, tags: ['adhesive', 'subfloor'] },
  // Trim and millwork
  { sku: 'TRCAS214-7', desc: 'Casing colonial primed finger joint 11/16 x 2-1/4 x 7 ft', cat: 'Trim', uom: 'PC', price: 8.20, conv: { LF: 7, EA: 1 }, tags: ['casing', 'primed', 'fj', 'colonial'] },
  { sku: 'TRCAS312-7', desc: 'Casing craftsman primed finger joint 11/16 x 3-1/2 x 7 ft', cat: 'Trim', uom: 'PC', price: 10.90, conv: { LF: 7, EA: 1 }, tags: ['casing', 'primed', 'fj', 'craftsman'] },
  { sku: 'TRBASE314-16', desc: 'Base colonial primed finger joint 9/16 x 3-1/4 x 16 ft', cat: 'Trim', uom: 'PC', price: 17.60, conv: { LF: 16, EA: 1 }, tags: ['base', 'primed', 'fj', 'colonial'] },
  { sku: 'TRBASE514-16', desc: 'Base craftsman primed finger joint 5/8 x 5-1/4 x 16 ft', cat: 'Trim', uom: 'PC', price: 26.40, conv: { LF: 16, EA: 1 }, tags: ['base', 'primed', 'fj', 'craftsman'] },
  { sku: 'TRQR34-8', desc: 'Quarter round primed 3/4 x 8 ft', cat: 'Trim', uom: 'PC', price: 4.10, conv: { LF: 8, EA: 1 }, tags: ['quarter', 'round', 'primed'] },
  { sku: 'TRCRN358-16', desc: 'Crown primed finger joint 9/16 x 3-5/8 x 16 ft', cat: 'Trim', uom: 'PC', price: 22.30, conv: { LF: 16, EA: 1 }, tags: ['crown', 'primed', 'fj'] },
  { sku: 'BRD14-8P', desc: '1x4x8 primed finger joint board', cat: 'Trim', uom: 'PC', price: 7.10, conv: { LF: 8, EA: 1 }, dims: { t: 1, w: 4, len: 8 }, tags: ['board', 'primed', 'fj'] },
  { sku: 'BRD16-8P', desc: '1x6x8 primed finger joint board', cat: 'Trim', uom: 'PC', price: 10.40, conv: { LF: 8, EA: 1 }, dims: { t: 1, w: 6, len: 8 }, tags: ['board', 'primed', 'fj'] },
  // Concrete and masonry
  { sku: 'CON80', desc: 'Concrete mix 80 lb bag', cat: 'Concrete', uom: 'BAG', price: 6.45, conv: { EA: 1, PLT: 1 / 42 }, tags: ['concrete', 'mix'], weight: 80 },
  { sku: 'CON60', desc: 'Concrete mix 60 lb bag', cat: 'Concrete', uom: 'BAG', price: 5.15, conv: { EA: 1, PLT: 1 / 56 }, tags: ['concrete', 'mix'], weight: 60 },
  { sku: 'CONFS50', desc: 'Fast setting concrete mix 50 lb bag', cat: 'Concrete', uom: 'BAG', price: 8.90, conv: { EA: 1 }, tags: ['concrete', 'fast', 'setting'], weight: 50 },
  { sku: 'MORS80', desc: 'Mortar mix type S 80 lb bag', cat: 'Concrete', uom: 'BAG', price: 9.75, conv: { EA: 1 }, tags: ['mortar', 'types'], weight: 80 },
  { sku: 'RB4-20', desc: 'Rebar #4 (1/2 in) x 20 ft grade 40', cat: 'Concrete', uom: 'PC', price: 11.20, conv: { LF: 20, EA: 1 }, tags: ['rebar'], size: '#4', len: 20 },
  { sku: 'RB5-20', desc: 'Rebar #5 (5/8 in) x 20 ft grade 60', cat: 'Concrete', uom: 'PC', price: 16.80, conv: { LF: 20, EA: 1 }, tags: ['rebar'], size: '#5', len: 20 },
  { sku: 'SONO10', desc: 'Concrete form tube 10 in x 4 ft', cat: 'Concrete', uom: 'EA', price: 12.40, conv: { PC: 1 }, tags: ['form', 'tube'] },
  // Building envelope and roofing
  { sku: 'HWRAP9150', desc: 'House wrap 9 ft x 150 ft roll', cat: 'Envelope', uom: 'ROLL', price: 168.00, conv: { EA: 1 }, tags: ['housewrap', 'wrap'] },
  { sku: 'FELT15', desc: 'Roofing felt #15, 432 sq ft roll', cat: 'Roofing', uom: 'ROLL', price: 29.50, conv: { EA: 1 }, tags: ['felt', 'underlayment'] },
  { sku: 'SHGL-AR-CHR', desc: 'Architectural shingles, charcoal, 33.3 sq ft bundle', cat: 'Roofing', uom: 'BDL', price: 42.90, conv: { SQ: 1 / 3 }, tags: ['shingle', 'architectural', 'charcoal'] },
  { sku: 'SHGL-AR-WWD', desc: 'Architectural shingles, weathered wood, 33.3 sq ft bundle', cat: 'Roofing', uom: 'BDL', price: 42.90, conv: { SQ: 1 / 3 }, tags: ['shingle', 'architectural', 'weathered'] },
  { sku: 'DRIP10W', desc: 'Drip edge aluminum white 10 ft', cat: 'Roofing', uom: 'PC', price: 8.60, conv: { LF: 10, EA: 1 }, tags: ['drip', 'edge', 'white'] },
  { sku: 'INSR13-15', desc: 'Insulation R-13 kraft faced 15 in x 93 in, 40 sq ft bag', cat: 'Insulation', uom: 'BAG', price: 46.00, conv: { EA: 1 }, tags: ['insulation', 'r13', 'batt', 'kraft'] },
  { sku: 'INSR19-15', desc: 'Insulation R-19 kraft faced 15 in x 93 in, 48.9 sq ft bag', cat: 'Insulation', uom: 'BAG', price: 58.00, conv: { EA: 1 }, tags: ['insulation', 'r19', 'batt', 'kraft'] },
  { sku: 'FOAM12', desc: 'Spray foam sealant gaps and cracks 12 oz', cat: 'Insulation', uom: 'EA', price: 6.70, conv: {}, tags: ['foam', 'sealant'] },
];

// Customer part numbers on file (a common thing in dealer item masters).
const ALIASES = { SPF2408: ['HO-2408', '24-8SPF'], OSB716: ['HO-OSB716'], N16DSINK50: ['HO-16D'] };
for (const it of items) it.alias = ALIASES[it.sku] || [];

export const CATALOG = items;

// Fictional customer accounts for Demo Yard.
export const CUSTOMERS = [
  { acct: 'HOL100', name: 'Hollow Oak Builders', aka: ['hollow oak', 'hollowoak'], terms: 'NET 30', rep: 'DM' },
  { acct: 'BRI220', name: 'Brightwater Framing Co.', aka: ['brightwater', 'bright water framing'], terms: 'NET 30', rep: 'KS' },
  { acct: 'LAR310', name: 'Larkspur Custom Homes', aka: ['larkspur'], terms: 'NET 15', rep: 'DM' },
  { acct: 'TAL415', name: 'Tall Timber Remodeling', aka: ['tall timber'], terms: 'COD', rep: 'JR' },
  { acct: 'KES505', name: 'Kestrel Lane Homes', aka: ['kestrel lane', 'kestrel'], terms: 'NET 30', rep: 'KS' },
  { acct: 'CASH', name: 'Cash sale / walk-in', aka: [], terms: 'CASH', rep: 'HOUSE' },
];

export const YARD = { name: 'Demo Yard (fictional)', branch: '01 MAIN YARD' };
