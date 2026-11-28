# Splise

Splise turns the purchase orders your customers email in (PDF, spreadsheet or a plain email) into draft sales orders for distributors. It finds the customer account and ship-to, matches each line to your item master, including the customer's own part numbers and units, and marks anything that looks off. Someone on your order desk approves every order before it goes into the ERP.

Website: https://splise.io

## How it works

1. **Receive.** Splise watches the inbox or folder where POs arrive and keeps the original attachment with the order.
2. **Read.** It pulls the PO number, dates, ship-to, items and quantities. If something isn't on the PO, the field is left empty.
3. **Check.** Each line is checked against your item master and cross-referenced customer part numbers. If a line doesn't fit, it says why, for example "ordered in CS, sold by BX".
4. **Review (your desk).** You see the draft next to the PDF and approve it, fix a line, or email the buyer a question.
5. **Save.** Approved orders go into your ERP by import file or API. The customer's PO number is stored, so a PO emailed twice doesn't become two orders.

It works with ERPs that take sales orders by import file or API, including NetSuite, Acumatica, Business Central, Prophet 21 and Sage 100. During the pilot Splise doesn't connect to your ERP; your team loads an import file.

## Pricing

- **Sample test, free.** Send 20 POs you've already keyed in. Within 5 business days you get the drafts back with every wrong line marked.
- **Pilot, $3,000 for 30 days.** One inbox and one PO layout, into one system. $1,500 is due at the start and the other $1,500 only if the measured review time beats the entry time clocked in week 1.
- **Monthly service, from $500 a month.** Fixes when a customer changes their PO, new layouts added, and a monthly report.

If you get fewer than about 10 emailed POs a day, a pilot probably won't pay for itself.

## Data

- Read access to one inbox, write access only to draft orders or the import file.
- AI providers used are ones whose business terms say they can't train on your data.
- POs and extracted data are deleted at the end of the pilot on request.
- Every order is logged: what was read, what each line matched, who approved it and when.
- Splise is not SOC 2 audited yet.
- The brand is anonymous; the contract carries the legal name of whoever you're paying.

## Contact

Use the form at https://splise.io/#contact.
