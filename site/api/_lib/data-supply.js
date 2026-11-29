// Fictional customer-service records for "Demo Supply Co.", a made-up packaging and janitorial
// supplies distributor. Used by the customer email demo. Every customer, order, price and person is invented.

export const TODAY = '2026-11-30'; // the demo's "today", so dates in the samples line up

export const CUSTOMER_CONTACTS = [
  { acct: 'HSC100', name: 'Harbor Street Café Group', domain: 'harborstreet.example' },
  { acct: 'NGF220', name: 'Northgate Foodservice', domain: 'northgatefs.example' },
  { acct: 'LKB310', name: 'Lakeside Bakery', domain: 'lakesidebakery.example' },
  { acct: 'TPC415', name: 'Tall Pine Catering', domain: 'tallpinecatering.example' },
];

export const SALES_ORDERS = [
  {
    so: 'SO-88214', acct: 'HSC100', customerPo: 'HSC-20417', status: 'Scheduled',
    delivery: { date: '12/02/2026', window: 'AM (7:00 to 11:00)', route: 'Truck 3', shipTo: 'Harbor Street Café #3, 418 Pier Ave, Long Beach' },
    lines: 4, total: 1486.20,
    backorders: [{ item: 'Sip lid 90 mm black, 4 cases', eta: '12/05/2026', note: 'Supplier confirmed a ship date of 12/03/2026.' }],
    notes: 'Deliver before 10 am. Dock at rear entrance.',
  },
  {
    so: 'SO-88190', acct: 'TPC415', customerPo: 'TPC-0451', status: 'Delivered',
    delivery: { date: '11/24/2026', window: 'PM', route: 'Truck 1', shipTo: '907 Alder Court, Long Beach' },
    lines: 6, total: 1884.60,
    invoice: { number: 'INV-55102', date: '11/24/2026', total: 1884.60, lines: [{ item: 'Hinged container 9 x 9 in fiber', qty: 30, uom: 'CS', price: 42.00, amount: 1260.00 }] },
    pod: { signedBy: 'R. Okafor', time: '11/24/2026 2:40 pm', note: '2 cases hinged containers crushed, refused by customer and returned on truck.' },
    credits: [],
  },
  {
    so: 'SO-88231', acct: 'NGF220', customerPo: 'NGF-7781', status: 'Scheduled',
    delivery: { date: '12/01/2026', window: 'AM (7:00 to 11:00)', route: 'Truck 2', shipTo: 'Northgate Commissary, 2600 Industrial Pkwy, Unit 4, Reno' },
    lines: 4, total: 2140.35,
    backorders: [],
    notes: 'Changes to a scheduled delivery are accepted until 3:00 pm the business day before.',
  },
];

export const COMPANY_INFO = {
  name: 'Demo Supply Co. (fictional)',
  desk: 'Customer service',
  hours: 'Monday to Friday 7:00 am to 5:00 pm',
  phone: '(555) 010-9000',
  policies: [
    'Credits and refunds are approved by Accounts Receivable, not customer service.',
    'Changes to a scheduled delivery are accepted until 3:00 pm the business day before.',
    'Pricing for items not on the customer’s price list comes from Inside Sales.',
  ],
};
