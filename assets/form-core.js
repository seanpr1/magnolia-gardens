/* Shared request controller. Only Formspree HTTP acceptance is a conversion.
   Every transport outcome is terminal: recovery uses native text/call links. */
(function () {
  'use strict';
  var bindings = new WeakMap();
  function call(fn, value) { try { if (typeof fn === 'function') return fn(value); } catch (_) {} }
  function track(name, props) {
    try { if (window.MG_FORM_METRICS) window.MG_FORM_METRICS.track(name, props); } catch (_) {}
  }
  function post(url, payload, timeoutMs) {
    var timer, controller;
    try { controller = new AbortController(); } catch (_) { return Promise.resolve('network_failure'); }
    var deadline = new Promise(function (resolve) {
      timer = setTimeout(function () { resolve('timeout'); controller.abort(); }, timeoutMs);
    });
    var request = Promise.resolve().then(function () {
      return fetch(url, { method: 'POST', body: payload, headers: { Accept: 'application/json' }, signal: controller.signal });
    }).then(function (response) { return response.ok ? 'accepted' : 'http_rejected'; }, function () { return 'network_failure'; });
    return Promise.race([deadline, request]).finally(function () { clearTimeout(timer); });
  }
  function bind(form, options) {
    if (bindings.has(form)) return bindings.get(form);
    var cfg = options || {}, state = 'idle', stages;
    try { if (window.MG_FORM_METRICS) stages = window.MG_FORM_METRICS.bind(form, cfg.location, cfg.readValues); } catch (_) {}
    function metric(method, value) { try { if (stages && stages[method]) return stages[method](value); } catch (_) {} }
    function finish(status, controls, suppressed) {
      // Commit terminal state before UI or telemetry code can throw/reenter.
      state = status;
      (controls || []).forEach(function (record) { record.element.disabled = record.disabled; });
      form.removeAttribute('aria-busy');
      call(cfg.onBusy, false);
      call(cfg.onResult, status);
      if (suppressed) return;
      if (status === 'accepted') {
        metric('accepted');
        var props = metric('values') || { form_location: cfg.location };
        track('lead_submit', props);
        track('generate_lead', Object.assign({}, props, { form_id: form.id || 'quoteBlockForm' }));
      } else metric('error', status);
    }
    async function submit(event) {
      if (event && event.preventDefault) event.preventDefault();
      if (state !== 'idle') return state;
      if (form.elements._gotcha && form.elements._gotcha.value) { finish('accepted', [], true); return state; }
      metric('attempt');
      var phone = form.elements.phone, email = form.elements.email;
      // Match the intake normalizer: ten North American digits, optionally prefixed by 1.
      // Validate a copy so Formspree retains the visitor's original formatting.
      var phoneDigits = phone ? phone.value.replace(/\D/g, '') : '';
      var nationalPhone = phoneDigits.length === 11 && phoneDigits[0] === '1' ? phoneDigits.slice(1) : phoneDigits;
      var phoneInvalid = !/^[2-9]\d{2}[2-9]\d{6}$/.test(nationalPhone);
      var emailInvalid = !!(email && !email.validity.valid);
      if (phone) phone.setAttribute('aria-invalid', String(phoneInvalid));
      if (email) email.setAttribute('aria-invalid', String(emailInvalid));
      if (emailInvalid) { var details = email.closest('details'); if (details) details.open = true; }
      if (phoneInvalid || emailInvalid) {
        var reason = phoneInvalid ? 'invalid_phone' : 'invalid_email';
        metric('invalid', reason);
        call(cfg.onInvalid, { reason: reason, field: phoneInvalid ? phone : email });
        return 'invalid';
      }
      state = 'submitting';
      var payload, controls = [];
      var config = (window.MG_SITE_CONFIG && window.MG_SITE_CONFIG.forms) || {};
      try {
        payload = new FormData(form);
        payload.set('submitted_at', new Date().toISOString());
        // An opaque reference helps reconcile delivery without exposing contact details.
        var requestId = window.crypto && typeof window.crypto.randomUUID === 'function'
          ? window.crypto.randomUUID()
          : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
        payload.set('submission_id', requestId);
        if (cfg.preparePayload) cfg.preparePayload(payload);
        // Apply last so legacy adapter metadata cannot reintroduce raw URLs.
        var submittedCard = null;
        try { if (window.MG_CAMPAIGN) submittedCard = window.MG_CAMPAIGN.apply(payload) || null; } catch (_) {}
        metric('capture', submittedCard);
        controls = Array.from(form.querySelectorAll('input,textarea,select,button')).map(function (element) { return { element: element, disabled: element.disabled }; });
        form.setAttribute('aria-busy', 'true');
        controls.forEach(function (record) { record.element.disabled = true; });
        call(cfg.onBusy, true);
        if (!config.formspree) { finish('network_failure', controls); return state; }
        // Formspree saves the request and forwards it to the private server-side Zap.
        var timeout = Number.isFinite(config.timeoutMs) && config.timeoutMs > 0 ? config.timeoutMs : 15000;
        var outcome = await post(config.formspree, payload, timeout);
        finish(outcome, controls);
      } catch (_) { finish('network_failure', controls); }
      return state;
    }
    var api = { submit: submit, getState: function () { return state; } };
    bindings.set(form, api);
    form.addEventListener('submit', submit);
    // Native forms retain browser validation when JavaScript is unavailable.
    // Once bound, shared validation owns accessible errors and measurement.
    form.noValidate = true;
    return api;
  }
  function smsHref(topic, context) {
    var labels = { mowing: 'recurring mowing', maintenance: 'full grounds care', cleanup: 'a yard cleanup', mulch: 'mulch and beds', brush: 'brush clearing' };
    if (context === 'property') labels.cleanup = 'a property cleanup';
    var base = window.MG_SITE_CONFIG && window.MG_SITE_CONFIG.contact && window.MG_SITE_CONFIG.contact.smsHref;
    if (!base) return '';
    var apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var description = Object.prototype.hasOwnProperty.call(labels, topic) ? labels[topic] : context === 'property' ? 'my property' : 'my yard';
    return base + (apple ? '&' : '?') + 'body=' + encodeURIComponent('Hi Magnolia Gardens, I would like a quote for ' + description + '.');
  }
  function recoveryDetails(form) {
    var details = document.createElement('details');
    details.className = 'request-recovery';
    var summary = document.createElement('summary');
    summary.textContent = 'View the details you entered';
    var text = document.createElement('textarea');
    text.readOnly = true;
    text.rows = 6;
    text.setAttribute('aria-label', 'Your saved request details');
    text.setAttribute('data-clarity-mask', 'true');
    var lines = [];
    [['phone', 'Phone'], ['name', 'Name'], ['email', 'Email'], ['address', 'Address or ZIP'], ['service', 'Service'], ['message', 'Notes']].forEach(function (field) {
      var input = form && form.elements[field[0]];
      if (!input || !input.value.trim()) return;
      var value = input.options && input.selectedIndex >= 0 ? input.options[input.selectedIndex].text : input.value;
      lines.push(field[1] + ': ' + value.trim());
    });
    // Keep contact data in a masked input value, never markup, URLs or storage.
    text.value = lines.join('\n');
    details.appendChild(summary);
    details.appendChild(text);
    return details;
  }
  window.MG_FORM_CORE = { bind: bind, track: track, smsHref: smsHref, recoveryDetails: recoveryDetails };
})();
