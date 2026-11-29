/* Contact form: builds the mailto: draft to hello@splise.io, including the optional call request.
   No backend and no storage: the details only exist in the visitor's own email draft.
   This listener runs before the one in demo.js and replaces it for this form. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var call = document.getElementById("c-call");
  var fields = document.getElementById("c-call-fields");
  var phone = document.getElementById("c-phone");
  var best = document.getElementById("c-besttime");
  var tz = document.getElementById("c-tz");
  var note = document.getElementById("form-note");
  var callInputs = [phone, best, tz];

  function browserTz() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; }
  }

  if (tz) {
    var list = document.getElementById("c-tz-list");
    try {
      if (list && Intl.supportedValuesOf) {
        Intl.supportedValuesOf("timeZone").forEach(function (z) {
          var o = document.createElement("option");
          o.value = z;
          list.appendChild(o);
        });
      }
    } catch (e) { /* the text input still works without suggestions */ }
  }

  function sync() {
    var on = !!(call && call.checked);
    fields.hidden = !on;
    callInputs.forEach(function (el) {
      el.required = on;
      el.disabled = !on;
    });
    if (on && !tz.value) tz.value = browserTz();
    if (!on) {
      callInputs.forEach(function (el) { el.value = ""; });
    }
  }
  if (call && fields && phone && best && tz) {
    call.addEventListener("change", function () {
      sync();
      if (call.checked) phone.focus();
    });
    sync();
  }

  form.addEventListener("submit", function (e) {
    e.stopImmediatePropagation();
    e.preventDefault();
    var name = document.getElementById("c-name");
    var email = document.getElementById("c-email");
    var company = document.getElementById("c-company");
    var volume = document.getElementById("c-volume");
    var message = document.getElementById("c-msg");
    if (!name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) {
      note.textContent = "Add your name and a work email so the draft is complete.";
      (name.value.trim() ? email : name).focus();
      return;
    }
    var wantsCall = !!(call && call.checked);
    if (wantsCall) {
      var digits = phone.value.replace(/\D/g, "");
      var missing = !phone.value.trim() ? phone : !best.value.trim() ? best : !tz.value.trim() ? tz : null;
      if (missing || digits.length < 7) {
        note.textContent = "For a call, add a phone number, the best time to call and your timezone, or untick the call box.";
        (missing || phone).focus();
        return;
      }
    }
    var topicEl = document.getElementById("c-topic");
    var topic = topicEl ? topicEl.value.trim() : "";
    var lines = [
      "Name: " + name.value.trim(),
      "Work email: " + email.value.trim(),
      "Company: " + (company.value.trim() || "(not given)")
    ];
    if (topic) lines.push("About: " + topic);
    lines.push(
      (topic && topic !== "PO intake" ? "Volume: " : "Emailed POs per day: ") + (volume && volume.value ? volume.value : "(not given)"),
      "ERP / notes: " + (message.value.trim() || "(none)")
    );
    if (wantsCall) {
      lines.push(
        "",
        "Call request: yes",
        "Phone: " + phone.value.trim(),
        "Best time to call: " + best.value.trim(),
        "Timezone: " + tz.value.trim(),
        "Consent: I agreed that Splise's AI assistant may call me about my request."
      );
    }
    if (topic && topic !== "PO intake") {
      lines.push("", "I'll attach up to 5 recent examples in this email if I have them (sensitive detail can be removed).");
    } else {
      lines.push("", "I'll attach up to 5 recent POs in this email (prices can be blacked out).");
    }
    var subjectBase = (topic && topic !== "PO intake") ? (topic + " enquiry") : "5-PO teardown request";
    var subject = subjectBase + (company.value.trim() ? " from " + company.value.trim() : "") + (wantsCall ? " (call requested)" : "");
    var href = "mailto:hello@splise.io?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    note.textContent = "Your email app should open a message to hello@splise.io. Attach examples there before you send; this page can't attach files for you.";
    window.location.href = href;
  }, true);
})();
