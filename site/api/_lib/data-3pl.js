// Fictional receiving records for "Demo Logistics", a made-up third-party warehouse (3PL).
// Used by the logistics paperwork demo. Every client, supplier, carrier and number here is invented.

export const COMPANY = 'Demo Logistics (fictional)';

// Inbound loads the warehouse is expecting for its clients (advance ship notices).
// received = quantity already booked in against the line.
export const INBOUND = [
  {
    asn: 'ASN-70418', client: 'Harbor Street Coffee Co.', clientPo: 'HSC-2291', supplier: 'Cascade Cup & Lid Manufacturing', aka: ['cascade cup'],
    expected: '2026-11-30', pallets: 12,
    lines: [
      { sku: 'CUP-12-HC', desc: 'Hot cup 12 oz white, case of 1,000', uom: 'CS', qty: 240, received: 0 },
      { sku: 'LID-90-BK', desc: 'Sip lid 90 mm black, case of 1,000', uom: 'CS', qty: 240, received: 0 },
      { sku: 'SLV-1216', desc: 'Cup sleeve 12 to 16 oz kraft, case of 1,200', uom: 'CS', qty: 96, received: 0 },
    ],
  },
  {
    asn: 'ASN-70422', client: 'Juniper Home Goods', clientPo: 'JHG-5530', supplier: 'Pinecrest Textile Mills', aka: ['pinecrest textile'],
    expected: '2026-11-30', pallets: 9,
    lines: [
      { sku: 'TWL-BATH-GRY', desc: 'Bath towel grey, case of 24', uom: 'CS', qty: 180, received: 0 },
      { sku: 'TWL-HAND-GRY', desc: 'Hand towel grey, case of 48', uom: 'CS', qty: 96, received: 0 },
      { sku: 'MAT-BATH-WHT', desc: 'Bath mat white, case of 12', uom: 'CS', qty: 60, received: 0 },
    ],
  },
  {
    asn: 'ASN-70431', client: 'Larkspur Pet Supply', clientPo: 'LPS-1187', supplier: 'Ironwood Pet Foods', aka: ['ironwood pet'],
    expected: '2026-12-01', pallets: 14,
    lines: [
      { sku: 'DOG-AD-30', desc: 'Adult dog food chicken and rice, 30 lb bag', uom: 'BAG', qty: 420, received: 0 },
      { sku: 'CAT-IN-15', desc: 'Indoor cat food, 15 lb bag', uom: 'BAG', qty: 200, received: 0 },
      { sku: 'TREAT-BX-12', desc: 'Dog treats peanut butter, box of 12', uom: 'BX', qty: 60, received: 0 },
    ],
  },
  {
    asn: 'ASN-70402', client: 'Larkspur Pet Supply', clientPo: 'LPS-1171', supplier: 'Ironwood Pet Foods', aka: ['ironwood pet'],
    expected: '2026-11-20', pallets: 6,
    lines: [
      { sku: 'DOG-AD-30', desc: 'Adult dog food chicken and rice, 30 lb bag', uom: 'BAG', qty: 300, received: 300 },
    ],
  },
];
