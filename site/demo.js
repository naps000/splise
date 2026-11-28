/* Splise demo: emailed PO -> draft sales order, with review.
   Runs entirely in the browser with prepared results. All data is fictional. */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var money = function (n) { return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };

  /* ---------------- data ---------------- */
  var CATALOG = [
    { sku: "CUP-12-HC", desc: "Hot cup 12 oz, white", uom: "CS", pack: "1,000 per case", price: 58.40 },
    { sku: "CUP-16-HC", desc: "Hot cup 16 oz, white", uom: "CS", pack: "1,000 per case", price: 64.10 },
    { sku: "LID-90-BK", desc: "Sip lid 90 mm, black (fits 12–20 oz)", uom: "CS", pack: "1,000 per case", price: 31.20 },
    { sku: "LID-90-CL", desc: "Flat lid 90 mm, clear (fits 12–20 oz)", uom: "CS", pack: "1,000 per case", price: 29.80 },
    { sku: "SLV-1216", desc: "Cup sleeve, 12–16 oz, kraft", uom: "CS", pack: "1,200 per case", price: 42.00 },
    { sku: "NAP-DIN-WH", desc: "Dinner napkin, 2-ply, white", uom: "CS", pack: "3,000 per case", price: 47.60 },
    { sku: "CLAM-9X9", desc: "Hinged container 9 × 9 in, fiber", uom: "CS", pack: "200 per case", price: 88.00 },
    { sku: "GLV-NIT-L", desc: "Nitrile glove, large, blue", uom: "BX", pack: "100 per box", price: 9.40 },
    { sku: "GLV-NIT-L-CS", desc: "Nitrile glove, large, blue, case of 10 boxes", uom: "CS", pack: "10 boxes per case", price: 89.00 },
    { sku: "TAPE-48-CL", desc: "Packing tape 48 mm × 100 m, clear", uom: "CS", pack: "36 rolls per case", price: 79.20 },
    { sku: "BOX-1210-RSC", desc: "Corrugated box 12 × 10 × 8 in", uom: "BD", pack: "25 per bundle", price: 21.75 },
    { sku: "FILM-18-80", desc: "Stretch film 18 in × 1,500 ft, 80 ga", uom: "RL", pack: "1 roll", price: 24.90 },
    { sku: "FORK-PP-BK", desc: "Fork, polypropylene, black", uom: "CS", pack: "1,000 per case", price: 26.30 }
  ];
  var bySku = {};
  CATALOG.forEach(function (c) { bySku[c.sku] = c; });

  var ORDERS = [
    {
      id: "hsc",
      from: "Harbor Street Café Group",
      email: "purchasing@harborstreet.example",
      time: "8:12 AM",
      subject: "PO HSC-20417, weekly restock",
      file: "HSC-20417.pdf",
      account: "C-1042",
      header: {
        customer: { v: "Harbor Street Café Group", src: "h-cust" },
        account: { v: "C-1042", src: "h-cust", note: "matched by name" },
        po: { v: "HSC-20417", src: "h-po" },
        orderDate: { v: "2026-11-24", src: "h-date" },
        reqDate: { v: "2026-12-02", src: "h-req" },
        shipTo: { v: "418 Pier Ave, Long Beach, CA 90802", src: "h-ship" }
      },
      doc: {
        co: "Harbor Street Café Group", addr: "Accounts Payable · 77 Market St, Long Beach, CA 90802",
        po: "HSC-20417", date: "11/24/2026", req: "12/02/2026", ship: "Harbor Street Café #3<br>418 Pier Ave<br>Long Beach, CA 90802",
        note: "Please deliver before 10 am. Dock at rear entrance."
      },
      lines: [
        { said: "CUP-12-HC 12oz hot cup", code: "CUP-12-HC", qty: 4, unit: "CS", sku: "CUP-12-HC", how: "exact code" },
        { said: "LID-90-BK sip lid black", code: "LID-90-BK", qty: 4, unit: "CS", sku: "LID-90-BK", how: "exact code" },
        { said: "SLV-1216 sleeves", code: "SLV-1216", qty: 2, unit: "CS", sku: "SLV-1216", how: "exact code" },
        { said: "NAP-DIN-WH dinner napkins", code: "NAP-DIN-WH", qty: 1, unit: "CS", sku: "NAP-DIN-WH", how: "exact code" }
      ],
      issues: []
    },
    {
      id: "lkb",
      type: "email",
      from: "Lakeside Bakery",
      email: "marco@lakesidebakery.example",
      contact: "Marco",
      time: "9:05 AM",
      subject: "order for friday",
      file: "no attachment",
      account: "C-1877",
      header: {
        customer: { v: "Lakeside Bakery", src: "h-cust" },
        account: { v: "C-1877", src: "h-cust", note: "matched by sender email" },
        po: { v: "5512", src: "h-po" },
        orderDate: { v: "2026-11-26", src: "h-date" },
        reqDate: { v: "2026-11-27", src: "h-req", note: "“Friday” read as Nov 27" },
        shipTo: { v: "12 Shore Rd, Tahoe City, CA 96145", src: "h-ship", note: "from the account record" }
      },
      doc: {
        fromName: "Marco Reyes", date: "Wed, Nov 26, 2026, 9:05 AM", subject: "order for friday",
        body: 'Hi team,<br><br><span class="src" data-src="lw">same as last week</span> but <span class="src" data-src="l0">double the cups</span> please. Also add <span class="src" data-src="l3">2 cases of the black forks</span>.<br><br>Need it <span class="src" data-src="h-req">Friday</span> if you can. Our PO is <span class="src" data-src="h-po">5512</span>.<br><br>Thanks,<br><span class="src" data-src="h-cust">Marco</span>'
      },
      lines: [
        { said: "“double the cups”", qty: 4, unit: "CS", sku: "CUP-12-HC", how: "last week had 2 cs on SO-10391, doubled", src: "l0" },
        { said: "lids, from last week", qty: 2, unit: "CS", sku: "LID-90-BK", how: "copied from SO-10391", src: "lw", issue: "ratio" },
        { said: "napkins, from last week", qty: 1, unit: "CS", sku: "NAP-DIN-WH", how: "copied from SO-10391", src: "lw" },
        { said: "“2 cases of the black forks”", qty: 2, unit: "CS", sku: "FORK-PP-BK", how: "only black fork in your catalog", src: "l3" }
      ],
      issues: [
        {
          key: "ratio", line: 1, src: "lw",
          text: "Cups went from 2 to 4 cases, but lids stayed at 2.",
          why: "On their last 6 orders, Lakeside bought lids and cups one for one.",
          options: [
            { id: "double", label: "Make it 4 cs of lids", apply: { sku: "LID-90-BK", qty: 4 }, suggested: true },
            { id: "keep", label: "Keep 2 cs of lids", apply: { sku: "LID-90-BK", qty: 2 } },
            { id: "ask", label: "Ask Marco", ask: "You doubled the cups. Do you want the lids doubled too (4 cases instead of 2)?" }
          ]
        }
      ]
    },
    {
      id: "ngf",
      contact: "Dana",
      from: "Northgate Foodservice",
      email: "orders@northgatefs.example",
      time: "9:47 AM",
      subject: "Order 7781 – need ASAP",
      file: "Northgate_PO_7781.pdf",
      account: "C-2210",
      header: {
        customer: { v: "Northgate Foodservice", src: "h-cust" },
        account: { v: "C-2210", src: "h-cust", note: "matched by email domain" },
        po: { v: "NGF-7781", src: "h-po", note: "“7781” on the PDF, customer prefix added" },
        orderDate: { v: "2026-11-25", src: "h-date" },
        reqDate: { v: "", src: "h-req", issue: "date" },
        shipTo: { v: "2600 Industrial Pkwy, Unit 4, Reno, NV 89502", src: "h-ship" }
      },
      doc: {
        co: "NORTHGATE FOODSERVICE", addr: "Purchasing · 2600 Industrial Pkwy, Reno, NV 89502",
        po: "7781", date: "Nov 25 2026", req: "ASAP", ship: "Northgate Commissary<br>2600 Industrial Pkwy, Unit 4<br>Reno, NV 89502",
        note: "Same as last time on the gloves. Call Dana with questions."
      },
      lines: [
        { said: "GL-L  Nitrile gloves large", code: "GL-L", qty: 12, unit: "CS", sku: null, how: "customer code GL-L, seen on 3 past orders", issue: "uom" },
        { said: "Clamshell 9x9 hinged", code: "", qty: 6, unit: "CS", sku: "CLAM-9X9", how: "matched by description" },
        { said: "Lids for 16oz cups", code: "", qty: 3, unit: "CS", sku: null, how: "two catalog items fit", issue: "ambiguous" },
        { said: "Packing tape clear 2\"", code: "", qty: 2, unit: "CS", sku: "TAPE-48-CL", how: "matched by description, 2 in = 48 mm" }
      ],
      issues: [
        {
          key: "date", field: "reqDate", src: "h-req",
          text: "No delivery date. The PO says “ASAP”.",
          why: "Splise won’t make up a date. Your next truck to Reno is Monday, Dec 1.",
          options: [
            { id: "nextday", label: "Next truck to Reno, Dec 1", apply: { reqDate: "2026-12-01" } },
            { id: "ask", label: "Ask the customer", ask: "What date do you need PO 7781 by? It says ASAP, and our next truck to Reno is Monday, Dec 1. Does that work?" }
          ]
        },
        {
          key: "uom", line: 0, src: "l0",
          text: "12 cases ordered, but GLV-NIT-L is sold by the box (100 per box).",
          why: "Their past 3 orders used the case item, GLV-NIT-L-CS (10 boxes).",
          options: [
            { id: "case", label: "12 × GLV-NIT-L-CS (120 boxes)", apply: { sku: "GLV-NIT-L-CS", qty: 12 }, suggested: true },
            { id: "box", label: "12 × GLV-NIT-L (12 boxes)", apply: { sku: "GLV-NIT-L", qty: 12 } },
            { id: "ask", label: "Ask the customer", ask: "Gloves (GL-L): did you mean 12 cases of 10 boxes, as on your last orders, or 12 boxes?" }
          ]
        },
        {
          key: "ambiguous", line: 2, src: "l2",
          text: "“Lids for 16oz cups” matches two items.",
          why: "Both 90 mm lids fit 16 oz cups. Northgate has bought neither before.",
          options: [
            { id: "sip", label: "LID-90-BK sip lid, black", apply: { sku: "LID-90-BK" } },
            { id: "flat", label: "LID-90-CL flat lid, clear", apply: { sku: "LID-90-CL" } },
            { id: "ask", label: "Ask the customer", ask: "Lids for 16 oz cups: black sip lids (LID-90-BK) or clear flat lids (LID-90-CL)?" }
          ]
        }
      ]
    }
  ];

  var FIELD_LABELS = [
    ["customer", "Customer"], ["account", "Account"], ["po", "Customer PO"], ["orderDate", "Order date"],
    ["reqDate", "Requested delivery"], ["shipTo", "Ship to", "wide"]
  ];

  /* ---------------- state ---------------- */
  var state;
  var nextSO = 10482;
  function freshState() {
    return { current: null, phase: "idle", picks: {}, saved: {}, timers: [], reviewStart: 0 };
  }
  state = freshState();

  var app = $("#app");
  if (!app) return;
  var inboxEl = $("#inbox"), docEl = $("#doc"), draftEl = $("#draft"), docName = $("#doc-name"), draftStatus = $("#draft-status");

  var instant = false;
  function later(fn, ms) {
    if (instant) { fn(); return 0; }
    var t = setTimeout(fn, reduce ? 0 : ms); state.timers.push(t); return t;
  }
  function clearTimers() { state.timers.forEach(clearTimeout); state.timers = []; }

  /* ---------------- tabs (narrow screens) ---------------- */
  function showPane(name) {
    $$(".tabs [role=tab]").forEach(function (t) { t.setAttribute("aria-selected", String(t.dataset.pane === name)); });
    $$(".pane").forEach(function (p) { p.classList.toggle("is-shown", p.dataset.pane === name); });
  }
  $$(".tabs [role=tab]").forEach(function (t) { t.addEventListener("click", function () { showPane(t.dataset.pane); }); });

  /* ---------------- pipeline ---------------- */
  var STEPS = ["receive", "read", "check", "review", "save"];
  function setStep(step, doneAll) {
    var idx = STEPS.indexOf(step);
    $$("#pipeline span").forEach(function (s, i) {
      s.classList.toggle("done", doneAll ? true : i < idx);
      s.classList.toggle("active", !doneAll && i === idx);
    });
  }

  /* ---------------- inbox ---------------- */
  function renderInbox() {
    inboxEl.innerHTML = ORDERS.map(function (o) {
      var saved = state.saved[o.id];
      var st = saved ? (saved.held ? '<span class="state" style="color:var(--accent)">Held · question drafted</span>' : '<span class="state ok">Saved as ' + saved.so + "</span>")
        : (o.issues.length ? '<span class="state">New</span>' : '<span class="state">New</span>');
      return '<li><button class="mail" type="button" data-id="' + o.id + '" aria-current="' + (state.current && state.current.id === o.id) + '">' +
        '<span class="from"><span>' + esc(o.from) + '</span><time>' + o.time + "</time></span>" +
        '<span class="subj">' + esc(o.subject) + "</span>" +
        (o.type === "email" ? '<span class="att">Email body, no attachment</span>' : '<span class="att">PDF · ' + esc(o.file) + "</span>") + st + "</button></li>";
    }).join("");
    var fresh = ORDERS.filter(function (o) { return !state.saved[o.id]; }).length;
    $("#inbox-count").textContent = fresh ? fresh + " new" : "all done";
    $$(".mail", inboxEl).forEach(function (b) { b.addEventListener("click", function () { open(b.dataset.id); }); });
  }

  /* ---------------- source document ---------------- */
  function renderDoc(o) {
    var d = o.doc;
    if (o.type === "email") {
      docName.textContent = "Email body, no attachment";
      docEl.innerHTML =
        '<article class="paper mailbody" aria-label="Order email from ' + esc(o.from) + '">' +
        '<div class="mailhead"><div><b>From</b> ' + esc(d.fromName) + " &lt;" + esc(o.email) + "&gt;</div><div><b>Subject</b> " + esc(d.subject) + "</div><div><b>Date</b> " + esc(d.date) + "</div></div>" +
        '<div class="mailtext">' + d.body + "</div></article>";
      return;
    }
    var rows = o.lines.map(function (l, i) {
      return '<tr class="src" data-src="l' + i + '"><td>' + (i + 1) + "</td><td>" + esc(l.code || "") + "</td><td>" + esc(l.said.replace(l.code, "").trim() || l.said) + '</td><td class="num">' + l.qty + "</td><td>" + l.unit + "</td></tr>";
    }).join("");
    docName.textContent = o.file;
    docEl.innerHTML =
      '<article class="paper" aria-label="Purchase order ' + esc(d.po) + ' as received">' +
      '<div class="doc-top"><div><div class="doc-co src" data-src="h-cust">' + esc(d.co) + '</div><div>' + esc(d.addr) + '</div></div><div class="doc-title">PURCHASE ORDER</div></div>' +
      '<div class="doc-grid">' +
      '<div><b>PO number</b><span class="src" data-src="h-po">' + esc(d.po) + "</span></div>" +
      '<div><b>Order date</b><span class="src" data-src="h-date">' + esc(d.date) + "</span></div>" +
      '<div><b>Ship to</b><span class="src" data-src="h-ship">' + d.ship + "</span></div>" +
      '<div><b>Deliver by</b><span class="src" data-src="h-req">' + esc(d.req) + "</span></div>" +
      "</div>" +
      "<table><thead><tr><th>#</th><th>Item</th><th>Description</th><th>Qty</th><th>Unit</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      '<p class="doc-note">Notes: ' + esc(d.note) + "</p></article>";
  }

  function showCatalog() {
    clearTimers();
    docName.textContent = "Item master export, 13 items";
    docEl.innerHTML = '<div class="paper" style="font-family:var(--sans)"><p style="margin-bottom:10px;color:#5a6675">Splise checks each PO line against this list, meaning the item, the unit you sell it in and the pack size.</p><div class="catalog-wrap"><table class="catalog"><thead><tr><th>SKU</th><th>Description</th><th>Unit</th><th>Pack</th><th class="r">Price</th></tr></thead><tbody>' +
      CATALOG.map(function (c) { return '<tr><td class="mono">' + c.sku + "</td><td>" + esc(c.desc) + "</td><td>" + c.uom + "</td><td>" + c.pack + '</td><td class="r mono">' + money(c.price) + "</td></tr>"; }).join("") +
      "</tbody></table></div></div>";
    showPane("doc");
    if (state.current) state.current = null, renderInbox(), draftEl.innerHTML = '<p class="doc-empty">Pick an email to see Splise’s draft.</p>', draftStatus.textContent = "waiting", setStep("receive");
  }

  /* ---------------- linking source <-> draft ---------------- */
  function light(src, on) {
    $$('[data-src="' + src + '"]', app).forEach(function (el) {
      el.classList.toggle(el.closest(".lines") || el.classList.contains("field") ? "is-lit" : "lit", on);
    });
  }
  function bindLinks() {
    $$("[data-src]", draftEl).forEach(function (el) {
      var src = el.dataset.src;
      el.addEventListener("mouseenter", function () { light(src, true); });
      el.addEventListener("mouseleave", function () { light(src, false); });
      el.addEventListener("focusin", function () { light(src, true); });
      el.addEventListener("focusout", function () { light(src, false); });
    });
  }

  /* ---------------- draft rendering ---------------- */
  function lineView(o, i) {
    var l = o.lines[i];
    var issue = o.issues.filter(function (x) { return x.line === i; })[0];
    var pick = issue && state.picks[issue.key];
    var opt = pick && issue.options.filter(function (p) { return p.id === pick; })[0];
    var sku = l.sku, qty = l.qty;
    if (opt && opt.apply) { sku = opt.apply.sku || sku; qty = opt.apply.qty || qty; }
    var item = sku ? bySku[sku] : null;
    var status;
    if (issue && !pick) status = '<span class="chip flag">Needs a decision</span>';
    else if (opt && opt.ask) status = '<span class="chip ask">Asking customer</span>';
    else if (issue) status = '<span class="chip ok">Resolved</span>';
    else status = '<span class="chip ok">Matched</span>';
    return { sku: sku, qty: qty, item: item, status: status, issue: issue, pick: pick, opt: opt };
  }

  function renderDraft(o, phase) {
    var h = o.header;
    var fieldsHTML = FIELD_LABELS.map(function (f) {
      var key = f[0], label = f[1], spec = h[key];
      var val = spec.v;
      if (key === "reqDate") {
        var p = state.picks.date, dateIssue = o.issues.filter(function (x) { return x.key === "date"; })[0];
        if (p && dateIssue) { var dopt = dateIssue.options.filter(function (x) { return x.id === p; })[0]; if (dopt.apply) val = dopt.apply.reqDate; }
      }
      var shown = phase === "read-start" ? "" : val;
      var cls = shown ? "v" : "v empty";
      var note = spec.note && shown ? '<span class="note">' + esc(spec.note) + "</span>" : '<span class="note"></span>';
      return '<div class="field' + (f[2] ? " wide" : "") + '" data-src="' + spec.src + '" data-key="' + key + '">' +
        '<span class="k">' + label + "</span>" +
        '<div class="' + cls + '" tabindex="0">' + (shown ? esc(shown) : (phase === "read-start" ? "…" : "Not on the PO")) + "</div>" + note + "</div>";
    }).join("");

    var linesHTML = "";
    if (phase === "check" || phase === "review" || phase === "done") {
      linesHTML = o.lines.map(function (l, i) {
        var v = lineView(o, i);
        var checking = phase === "check" && !l._checked;
        var itemCell = v.item ? '<span class="sku mono">' + v.sku + '</span><span class="desc">' + esc(v.item.desc) + "</span>" : '<span class="desc">No single match</span>';
        var row = '<li class="line" data-src="' + (l.src || "l" + i) + '" tabindex="0">' +
          '<div class="said"><span>' + esc(l.said) + '</span><span class="how">' + esc(l.how) + "</span></div>" +
          '<div class="item">' + itemCell + "</div>" +
          '<div class="qty mono">' + v.qty + " " + (v.item ? v.item.uom : l.unit) + "</div>" +
          '<div class="st">' + (checking ? '<span class="chip wait">Checking</span>' : v.status) + "</div>";
        if (v.issue && phase !== "check") row += '<div class="line-issue">' + issueHTML(v.issue) + "</div>";
        return row + "</li>";
      }).join("");
      linesHTML = '<div class="lines"><div class="lines-head" aria-hidden="true"><span>On the PO</span><span>Matched item</span><span class="r">Qty</span><span>Status</span></div><ol class="line-list">' + linesHTML + "</ol></div>";
    }

    var headerIssues = "";
    if (phase === "review" || phase === "done") {
      o.issues.filter(function (x) { return x.field; }).forEach(function (x) { headerIssues += issueHTML(x); });
    }

    var log = "";
    if (phase !== "read-start") {
      var nFields = FIELD_LABELS.filter(function (f) { return h[f[0]].v; }).length;
      log += '<div class="log" aria-live="polite"><span>Read ' + (o.type === "email" ? "the email" : o.file) + ": " + nFields + " of 6 header fields, " + o.lines.length + " lines.</span>";
      if (phase !== "read") {
        var matched = o.lines.filter(function (l) { return l.sku; }).length;
        log += "<span>Matched " + matched + " of " + o.lines.length + " lines to your catalog.</span>";
        log += o.issues.length ? '<span class="flag">' + o.issues.length + (o.issues.length === 1 ? " item needs" : " items need") + " a decision.</span>" : '<span class="ok">Nothing to decide on this one, so it’s ready to approve.</span>';
      }
      log += "</div>";
    }

    draftEl.innerHTML = '<div class="fields">' + fieldsHTML + "</div>" + headerIssues + linesHTML + log + actionsHTML(o, phase);
    bindLinks();
    bindIssues(o);
    bindActions(o);
  }

  function issueHTML(x) {
    var pick = state.picks[x.key];
    return '<div class="issue" data-src="' + x.src + '"><p><b>' + esc(x.text) + "</b></p><p class=\"why\">" + esc(x.why) + '</p><div class="opts" role="group" aria-label="Choose how to resolve">' +
      x.options.map(function (p) {
        return '<button type="button" class="opt" data-issue="' + x.key + '" data-opt="' + p.id + '" aria-pressed="' + (pick === p.id) + '">' + esc(p.label) + (p.suggested ? " · suggested" : "") + "</button>";
      }).join("") + "</div></div>";
  }

  function bindIssues(o) {
    $$(".opt", draftEl).forEach(function (b) {
      b.addEventListener("click", function () {
        state.picks[b.dataset.issue] = state.picks[b.dataset.issue] === b.dataset.opt ? undefined : b.dataset.opt;
        var y = draftEl.scrollTop;
        renderDraft(o, "review");
        draftEl.scrollTop = y;
        var again = $('.opt[data-issue="' + b.dataset.issue + '"][data-opt="' + b.dataset.opt + '"]', draftEl);
        if (again) again.focus();
      });
    });
  }

  function openCount(o) { return o.issues.filter(function (x) { return !state.picks[x.key]; }).length; }
  function asks(o) {
    return o.issues.map(function (x) { var p = state.picks[x.key]; var opt = p && x.options.filter(function (q) { return q.id === p; })[0]; return opt && opt.ask; }).filter(Boolean);
  }
  function total(o) {
    var t = 0;
    o.lines.forEach(function (l, i) { var v = lineView(o, i); if (v.item && !(v.opt && v.opt.ask)) t += v.item.price * v.qty; });
    return t;
  }

  function actionsHTML(o, phase) {
    if (phase !== "review") return "";
    var left = openCount(o), q = asks(o);
    var label = q.length ? "Hold and draft question" : "Approve and save";
    var hint = left ? left + (left === 1 ? " item needs" : " items need") + " a decision" : (q.length ? q.length + " question" + (q.length > 1 ? "s" : "") + " for the customer" : "Order total " + money(total(o)));
    return '<div class="actions"><span class="hint" id="approve-hint">' + hint + '</span><button type="button" class="btn btn-primary btn-small" id="approve" ' + (left ? "disabled" : "") + ' aria-describedby="approve-hint">' + label + "</button></div>";
  }

  function bindActions(o) {
    var btn = $("#approve", draftEl);
    if (btn) btn.addEventListener("click", function () { finish(o); });
  }

  /* ---------------- finishing ---------------- */
  function csvFor(o, so) {
    var rows = [["sales_order", "customer_po", "account", "line", "sku", "qty", "uom", "unit_price", "requested_date"]];
    var req = o.header.reqDate.v;
    if (state.picks.date === "nextday") req = "2026-12-01";
    var n = 0;
    o.lines.forEach(function (l, i) {
      var v = lineView(o, i);
      if (!v.item || (v.opt && v.opt.ask)) return;
      n++;
      rows.push([so, o.header.po.v, o.account, String(n), v.sku, String(v.qty), v.item.uom, v.item.price.toFixed(2), req]);
    });
    return rows.map(function (r) { return r.join(","); }).join("\n");
  }

  function finish(o) {
    var seconds = Math.max(1, Math.round((Date.now() - state.reviewStart) / 1000));
    var q = asks(o);
    setStep("save", !q.length);
    if (q.length) {
      state.saved[o.id] = { held: true };
      draftStatus.textContent = "held";
      draftEl.innerHTML = '<div class="result held" role="status"><h3>On hold, with a question for ' + esc(o.contact || o.from) + ' drafted below</h3><p>It stays a draft until they reply. Splise matches the reply to PO ' + esc(o.doc.po || o.header.po.v) + ', fills in the open lines, and you approve it then.</p></div>' +
        '<div class="outbox"><b>To:</b> ' + esc(o.email) + "\n<b>Subject:</b> Re: " + esc(o.subject) + "\n\nHi " + esc(o.contact || "there") + ",\n\nThanks for PO " + esc(o.doc.po || o.header.po.v) + ". Before we ship, a quick check:\n\n" + q.map(function (s, i) { return (i + 1) + ". " + esc(s); }).join("\n") + "\n\nThanks,\nOrder desk</div>" +
        '<p class="hint" style="color:var(--muted);font-size:.85rem">In the demo nothing is sent. In a pilot, your team sends it from your own mailbox.</p>' +
        '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-small" type="button" id="back-review">Change my answers</button></div>';
      $("#back-review").addEventListener("click", function () { delete state.saved[o.id]; renderInbox(); review(o); });
      renderInbox();
      return;
    }
    var so = "SO-" + (nextSO++);
    state.saved[o.id] = { so: so };
    draftStatus.textContent = "saved";
    var csv = csvFor(o, so);
    draftEl.innerHTML =
      '<div class="result" role="status"><h3>Saved as sales order ' + so + "</h3>" +
      "<p>You reviewed this order in <b>" + seconds + " seconds</b>. In a pilot we measure this against your team’s real entry time.</p>" +
      "<p>Customer PO " + esc(o.header.po.v) + " is recorded against " + so + ", so the same PO arriving twice won’t create a second order.</p>" +
      '<div class="row"><button class="btn btn-ghost btn-small" type="button" id="resend">Send this PO again</button><button class="btn btn-ghost btn-small" type="button" id="copy-csv">Copy import file</button><button class="btn btn-ghost btn-small" type="button" id="dl-csv">Download CSV</button></div></div>' +
      '<div class="log" id="dup-log"></div>' +
      '<div><p class="k" style="font-size:.75rem;font-weight:600;color:var(--muted);margin-bottom:6px">Import file for your ERP</p><pre class="csv" id="csv">' + esc(csv) + "</pre></div>";
    $("#resend").addEventListener("click", function () {
      var logEl = $("#dup-log");
      logEl.innerHTML = '<span>' + o.time.replace("AM", "AM") + " · New email from " + esc(o.email) + " with " + esc(o.file) + "</span>" +
        '<span class="ok">PO ' + esc(o.header.po.v) + " is already on " + so + ", so this copy was skipped.</span>";
    });
    $("#copy-csv").addEventListener("click", function (e) {
      var b = e.currentTarget;
      var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy import file"; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(csv).then(done, function () { selectCsv(); });
      else selectCsv();
    });
    $("#dl-csv").addEventListener("click", function () {
      try {
        var blob = new Blob([csv + "\n"], { type: "text/csv" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = so + ".csv";
        document.body.appendChild(a); a.click(); a.remove();
      } catch (err) { selectCsv(); }
    });
    renderInbox();
  }
  function selectCsv() {
    var pre = $("#csv"); if (!pre) return;
    var r = document.createRange(); r.selectNodeContents(pre);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }

  /* ---------------- run sequence ---------------- */
  function review(o) {
    state.phase = "review";
    setStep("review");
    draftStatus.textContent = o.issues.length ? "needs review" : "ready";
    renderDraft(o, "review");
    state.reviewStart = Date.now();
  }

  function open(id) {
    clearTimers();
    var o = ORDERS.filter(function (x) { return x.id === id; })[0];
    state.current = o;
    renderInbox();
    if (state.saved[id]) {
      renderDoc(o);
      setStep("save", true);
      draftStatus.textContent = state.saved[id].held ? "held" : "saved";
      draftEl.innerHTML = state.saved[id].held
        ? '<div class="result held"><h3>On hold until the customer answers</h3><p>Reset the demo if you want to go through it again.</p></div>'
        : '<div class="result"><h3>Already saved as ' + state.saved[id].so + '</h3><p>Reset the demo if you want to go through it again.</p></div>';
      showPane("draft");
      return;
    }
    o.lines.forEach(function (l) { l._checked = false; });
    Object.keys(state.picks).forEach(function (k) { if (o.issues.some(function (x) { return x.key === k; })) delete state.picks[k]; });

    setStep("receive");
    draftStatus.textContent = "reading";
    renderDoc(o);
    renderDraft(o, "read-start");
    if (window.innerWidth <= 1080 && !instant) showPane("draft");

    // Read: fill header fields one by one, lighting their source.
    var keys = FIELD_LABELS.map(function (f) { return f[0]; });
    later(function () { setStep("read"); }, 350);
    keys.forEach(function (k, i) {
      later(function () {
        var spec = o.header[k];
        var field = $('.field[data-key="' + k + '"] .v', draftEl);
        if (field) {
          field.className = spec.v ? "v filled" : "v empty";
          field.textContent = spec.v ? spec.v : "Not on the PO";
          var noteEl = field.parentNode.querySelector(".note");
          if (noteEl && spec.note) noteEl.textContent = spec.note;
        }
        $$('.src[data-src="' + spec.src + '"]', docEl).forEach(function (s) { s.classList.add("seen", "lit"); });
        later(function () { $$('.src[data-src="' + spec.src + '"]', docEl).forEach(function (s) { s.classList.remove("lit"); }); }, 380);
      }, 600 + i * 260);
    });
    var t = 600 + keys.length * 260;
    // Check: show lines, resolve one by one.
    later(function () {
      setStep("check");
      draftStatus.textContent = "checking";
      renderDraft(o, "check");
      o.lines.forEach(function (l, i) {
        later(function () {
          l._checked = true;
          $$('.src[data-src="' + (l.src || "l" + i) + '"]', docEl).forEach(function (s) { s.classList.add("seen"); });
          var y = draftEl.scrollTop;
          renderDraft(o, "check");
          draftEl.scrollTop = y;
        }, 320 + i * 360);
      });
      later(function () { review(o); }, 520 + o.lines.length * 360);
    }, t + 200);
  }

  $("#show-catalog").addEventListener("click", showCatalog);
  $("#reset-demo").addEventListener("click", function () {
    clearTimers();
    state = freshState();
    nextSO = 10482;
    renderInbox();
    setStep("receive");
    $$("#pipeline span").forEach(function (s) { s.classList.remove("done", "active"); });
    docName.textContent = "Original document";
    docEl.innerHTML = '<p class="doc-empty">Pick an email to open its purchase order.</p>';
    draftEl.innerHTML = '<p class="doc-empty">Open an email and the draft sales order shows up here.</p>';
    draftStatus.textContent = "waiting";
    showPane("inbox");
  });

  renderInbox();
  // Open the interesting order in its review state, so the demo shows its result before anyone clicks.
  instant = true;
  open("ngf", { quiet: true });
  instant = false;
  showPane("draft");

  /* ---------------- contact form: opens a mailto: draft to hello@splise.io ---------------- */
  var form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#c-email"), name = $("#c-name"), company = $("#c-company");
      var volume = $("#c-volume"), message = $("#c-msg"), note = $("#form-note");
      if (!name.value.trim() || !email.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
        note.textContent = "Add your name and a work email so the draft is complete.";
        (name.value.trim() ? email : name).focus();
        return;
      }
      var lines = [
        "Name: " + name.value.trim(),
        "Work email: " + email.value.trim(),
        "Company: " + (company && company.value.trim() ? company.value.trim() : "(not given)"),
        "Emailed POs per day: " + (volume && volume.value ? volume.value : "(not given)"),
        "ERP / notes: " + (message && message.value.trim() ? message.value.trim() : "(none)"),
        "",
        "I'll attach up to 5 recent POs in this email (prices can be blacked out)."
      ];
      var subject = "5-PO teardown request" + (company && company.value.trim() ? " from " + company.value.trim() : "");
      var href = "mailto:hello@splise.io?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      note.textContent = "Your email app should open a message to hello@splise.io. Attach the POs there before you send; this page can't attach files for you.";
      window.location.href = href;
    });
  }
})();
