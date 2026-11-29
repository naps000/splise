// Fictional accounts-payable records for "Demo Fabrication", a made-up metal fabrication shop.
// Used by the invoice and AP entry demo. Every vendor, order, price and person here is invented.

export const COMPANY = 'Demo Fabrication (fictional)';

// ---------- suppliers the shop buys from ----------
export const VENDORS = [
  { id: 'V-1010', name: 'Cascade Ridge Steel Supply', aka: ['cascade ridge'], terms: 'NET 30' },
  { id: 'V-1024', name: 'Northfork Fasteners & Hardware', aka: ['northfork'], terms: 'NET 30' },
  { id: 'V-1031', name: 'Pinecrest Powder Coating', aka: ['pinecrest'], terms: '2% 10 NET 30' },
  { id: 'V-1046', name: 'Summit Welding Gas & Supply', aka: ['summit welding'], terms: 'NET 15' },
];

// ---------- the shop's purchase orders ----------
// cost = what the shop agreed to pay. received = quantity booked in so far.
export const PURCHASE_ORDERS = [
  { po: 'DF-4407', vendor: 'V-1010', date: '2026-11-09', lines: [
    { sku: 'HR-A36-PL250', desc: 'A36 hot rolled plate 1/4 in x 48 x 96', uom: 'SHT', qty: 40, cost: 212.00, received: 40 },
    { sku: 'TUBE-2X2-120', desc: 'Square tube 2 x 2 x 0.120 wall, 24 ft', uom: 'PC', qty: 120, cost: 61.50, received: 120 },
    { sku: 'ANG-2X2-188', desc: 'Angle 2 x 2 x 3/16, 20 ft', uom: 'PC', qty: 80, cost: 34.25, received: 80 },
  ] },
  { po: 'DF-4413', vendor: 'V-1024', date: '2026-11-12', lines: [
    { sku: 'HCS-38-16-1', desc: 'Hex cap screw 3/8-16 x 1 in grade 5 zinc, box of 100', uom: 'BOX', qty: 40, cost: 18.40, received: 40 },
    { sku: 'FW-38-USS', desc: 'Flat washer 3/8 USS zinc, box of 100', uom: 'BOX', qty: 50, cost: 6.20, received: 46 },
    { sku: 'WN-M8', desc: 'Weld nut M8 plain steel, box of 250', uom: 'BOX', qty: 60, cost: 22.50, received: 60 },
  ] },
  { po: 'DF-4419', vendor: 'V-1031', date: '2026-11-13', lines: [
    { sku: 'PC-BLK-SG', desc: 'Powder coat black semi-gloss, per rack', uom: 'RACK', qty: 12, cost: 185.00, received: 12 },
    { sku: 'PC-BLAST', desc: 'Sandblast prep, per rack', uom: 'RACK', qty: 12, cost: 65.00, received: 12 },
    { sku: 'PC-MASK', desc: 'Masking labor, per hour', uom: 'HR', qty: 6.5, cost: 48.00, received: 6.5 },
  ] },
  { po: 'DF-4426', vendor: 'V-1046', date: '2026-11-18', lines: [
    { sku: 'GAS-AR75', desc: 'Argon 75 / CO2 25 mix, 300 cf cylinder', uom: 'CYL', qty: 8, cost: 74.00, received: 8 },
    { sku: 'WIRE-ER70-035', desc: 'MIG wire ER70S-6 .035, 44 lb spool', uom: 'SPL', qty: 10, cost: 96.00, received: 10 },
  ] },
];

// ---------- supplier bills already entered (for the duplicate check) ----------
export const POSTED_BILLS = [
  { vendor: 'V-1031', invoice: 'PB-88213', date: '2026-11-17', total: 3312.00, po: 'DF-4419', entered: '2026-11-18' },
  { vendor: 'V-1010', invoice: 'CR-60377', date: '2026-11-03', total: 8214.40, po: 'DF-4388', entered: '2026-11-04' },
];
