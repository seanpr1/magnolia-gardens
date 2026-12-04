#!/usr/bin/env node
'use strict';
// Offline contract tests. No resource loader; every network call is a mock.
const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = process.env.SITE_ROOT ? path.resolve(process.env.SITE_ROOT) : path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
let checks = 0;
// Contract shared with intake's North American phone normalization. Fictional fixtures only.
// This checks syntax, not whether a number is assigned or reachable.
const validPhones = ['4235550100', '(423) 555-0100', '423.555.0100', '+1 (423) 555-0100', '1-423-555-0100', '14235550100'];
const invalidPhones = ['', '12345', 'abc', '0000000000', '1234567890', '4231550100', '4230550100', '142355501000', '24235550100', '+44 20 7123 4567', '4235550100 ext 42'];
const cardUrl = 'https://example.invalid/estimate/?utm_source=business_card&utm_medium=print&utm_campaign=evergreen&utm_content=owner_card&card_entry=owner_card';
const cardFields = ['card_source', 'card_medium', 'card_campaign', 'card_variant', 'card_entry_path', 'card_touch_at', 'card_touch_version'];
const cardTtl = 30 * 60 * 1000, cardTime = Date.parse('2026-12-04T15:00:00.000Z');
function cardPage({ url = cardUrl, now = cardTime, savedCard, savedCampaign, storageBlocked = false,
  analytics = true, metricsFirst = false, trackerThrows = false } = {}) {
  const dom = new JSDOM('<form><input name="phone"></form>', { url, runScripts: 'outside-only' });
  const w = dom.window, events = [], clock = { now };
  w.Date.now = () => clock.now;
  w.MG_ANALYTICS_OK = analytics;
  w.gtag = (...args) => { events.push(args); if (trackerThrows) throw Error('synthetic analytics blocker'); };
  w.fetch = () => { throw Error('contract test must never use network'); };
  if (savedCard !== undefined) w.sessionStorage.setItem('mg_card_touch_v1', savedCard);
  if (savedCampaign !== undefined) w.sessionStorage.setItem('mg_campaign_v1', savedCampaign);
  if (storageBlocked) Object.defineProperty(w, 'sessionStorage', { get() { throw Error('storage blocked'); } });
  if (metricsFirst) w.eval(read('assets/form-metrics.js'));
  w.eval(read('assets/campaign-context.js'));
  if (!metricsFirst) w.eval(read('assets/form-metrics.js'));
  return { dom, w, events, clock };
}
function cardPayload(h) {
  const data = new h.w.FormData();
  data.set('source', 'instant-estimator'); data.set('message', 'Keep the customer inquiry');
  cardFields.forEach(key => { data.append(key, 'stale'); data.append(key, 'caller-supplied'); });
  h.w.MG_CAMPAIGN.apply(data);
  assert.equal(data.get('source'), 'instant-estimator');
  assert.equal(data.get('message'), 'Keep the customer inquiry');
  return data;
}
function assertNoCard(data) { cardFields.forEach(key => assert.equal(data.has(key), false, key + ' must be omitted')); }
function assertCard(data, timestamp = cardTime) {
  const expected = { card_source: 'business_card', card_medium: 'print', card_campaign: 'evergreen',
    card_variant: 'owner_card', card_entry_path: '/card', card_touch_at: new Date(timestamp).toISOString(), card_touch_version: '1' };
  cardFields.forEach(key => assert.deepEqual(data.getAll(key), [expected[key]], key + ' comes only from validated context'));
}
function setup({ mode = 'accepted', mirror = true, trackerThrows = false, readThrows = false, resultThrows = false, resultMutates = false,
  url = 'https://example.invalid/estimate/?utm_source=flyer&utm_campaign=fall-2026', clock, savedCard, savedCampaign, storageBlocked = false, payloadCard = false } = {}) {
  const dom = new JSDOM('<form id="quickRequest"><input name="phone" type="tel" required><details><input name="email" type="email"><select name="service"><option value="cleanup">Cleanup</option></select><textarea name="message"></textarea></details><input name="_gotcha"><input name="disabledField" value="do not send" disabled><button>Send</button></form>', { url, runScripts: 'outside-only' });
  const w = dom.window, form = w.document.querySelector('form'), posts = [], events = [], invalid = [], results = [], busy = [];
  if (clock) w.Date.now = () => clock.now;
  if (savedCard !== undefined) w.sessionStorage.setItem('mg_card_touch_v1', savedCard);
  if (savedCampaign !== undefined) w.sessionStorage.setItem('mg_campaign_v1', savedCampaign);
  if (storageBlocked) Object.defineProperty(w, 'sessionStorage', { get() { throw Error('storage blocked'); } });
  w.MG_SITE_CONFIG = { forms: { formspree: 'https://provider.invalid/', zapierMirror: 'https://mirror.invalid/', timeoutMs: 5 }, contact: { smsHref: 'sms:+14233909954' } };
  w.MG_ANALYTICS_OK = true;
  w.gtag = (...args) => { events.push(args); if (trackerThrows) throw Error('tracker unavailable'); };
  w.fetch = (url, options) => {
    posts.push({ url, options, entries: Object.fromEntries(options.body.entries()) });
    assert.ok([...form.querySelectorAll('input,textarea,select,button')].every(el => el.disabled));
    if (url.includes('mirror')) return Promise.reject(Error('mirror unknown'));
    if (mode === 'network_failure') return Promise.reject(Error('simulated offline'));
    if (mode === 'timeout') return new Promise((resolve, reject) => options.signal.addEventListener('abort', () => reject(Error('aborted'))));
    return Promise.resolve({ ok: mode === 'accepted', status: mode === 'accepted' ? 200 : 422 });
  };
  ['assets/campaign-context.js', 'assets/form-metrics.js', 'assets/form-core.js'].forEach(file => w.eval(read(file)));
  let api;
  const options = { location: 'estimator', mirror,
    readValues: () => { if (readThrows) throw Error('invalid analytics reader'); return { service: form.elements.service.value, frequency: 'onetime' }; },
    preparePayload: fd => {
      fd.set('project_scope', form.elements.message.value);
      if (payloadCard) cardFields.forEach(key => fd.append(key, 'caller-supplied'));
    },
    onInvalid: value => invalid.push(value),
    onBusy: value => busy.push(value),
    onResult: status => { results.push(status); assert.equal(api.getState(), status); assert.equal(form.elements.phone.disabled, false); assert.equal(form.elements.disabledField.disabled, true); if (resultMutates) form.elements.service.value = ''; if (resultThrows) throw Error('UI hook failed'); }
  };
  api = w.MG_FORM_CORE.bind(form, options);
  assert.equal(form.noValidate, true, 'the installed controller owns validation');
  return { dom, w, form, posts, events, invalid, results, busy, api, options };
}
function count(h, name) { return h.events.filter(e => e[1] === name).length; }
function close(h) { h.dom.window.close(); }
// Exercise the public controller with manual deadlines, never extracted source.
// The real watchdog makes a broken deadline fail instead of leaving an unresolved
// promise that Node could silently exit without checking.
async function settled(promise) {
  let watchdog;
  try {
    return await Promise.race([promise, new Promise((_, reject) => {
      watchdog = setTimeout(() => reject(Error('controller did not settle after transport/deadline')), 1000);
    })]);
  } finally { clearTimeout(watchdog); }
}
function controlledTransport(h, implementation) {
  const timers = new Map(), cleared = [];
  let nextId = 0;
  h.w.setTimeout = (run, ms) => { const id = ++nextId; timers.set(id, { run, ms }); return id; };
  h.w.clearTimeout = id => { cleared.push(id); timers.delete(id); };
  h.w.fetch = (url, options) => {
    h.posts.push({ url, options });
    return implementation(url, options);
  };
  return { timers, cleared };
}
(async () => {
  for (const [file, ids] of [['index.html', ['heroIntakeForm', 'intakeForm']], ['estimate/index.html', ['quickRequest']]]) {
    const dom = new JSDOM(read(file));
    for (const id of ids) {
      const form = dom.window.document.getElementById(id);
      assert.equal(form.noValidate, false, 'native browser validation remains when JavaScript is unavailable');
      assert.equal(form.checkValidity(), false, 'phone is still required without JavaScript');
      form.elements.phone.value = '4235550100'; form.elements.email.value = 'broken';
      assert.equal(form.checkValidity(), false, 'invalid optional email is rejected without JavaScript');
      form.elements.email.value = '';
      assert.equal(form.checkValidity(), true, 'phone only is valid without JavaScript');
      for (const value of validPhones) {
        form.elements.phone.value = value;
        assert.equal(form.checkValidity(), true, 'native accepts formatted phone: ' + value);
      }
      for (const value of invalidPhones) {
        form.elements.phone.value = value;
        assert.equal(form.checkValidity(), false, 'native rejects unusable phone: ' + value);
      }
    }
    dom.window.close(); checks++;
  }
  // Invalid phones are stopped before transport; a corrected phone may still submit.
  for (const value of invalidPhones) {
    const h = setup(); h.form.elements.phone.value = value;
    assert.equal(await h.api.submit(), 'invalid', 'shared validator rejects ' + value);
    assert.equal(h.api.getState(), 'idle'); assert.equal(h.posts.length, 0);
    assert.equal(h.form.elements.phone.getAttribute('aria-invalid'), 'true');
    assert.equal(h.invalid[0].reason, 'invalid_phone'); assert.equal(count(h, 'mg_form_accepted'), 0);
    h.form.elements.phone.value = '+1 (423) 555-0100';
    assert.equal(await h.api.submit(), 'accepted'); assert.equal(h.posts.length, 1);
    assert.equal(h.form.elements.phone.getAttribute('aria-invalid'), 'false');
    close(h); checks++;
  }
  for (const value of validPhones) {
    const h = setup(); h.form.elements.phone.value = value;
    assert.equal(await h.api.submit(), 'accepted', 'shared validator accepts ' + value);
    assert.equal(h.posts.length, 1); assert.equal(h.posts[0].entries.phone, value);
    assert.equal(h.posts[0].entries.email, ''); assert.equal(h.posts[0].entries.service, 'cleanup');
    assert.equal(JSON.stringify(h.events).includes('555'), false);
    close(h); checks++;
  }
  // Snapshot payload first, lock every input, single flight, terminal result and one canonical acceptance.
  {
    const h = setup(); h.form.elements.phone.value = '(423) 555-0100'; h.form.elements.message.value = 'Cleanup details';
    assert.equal(h.w.MG_FORM_CORE.bind(h.form, h.options), h.api);
    const first = h.api.submit(); await h.api.submit(); await first; await h.api.submit();
    assert.equal(h.api.getState(), 'accepted'); assert.deepEqual(h.results, ['accepted']); assert.deepEqual(h.busy, [true, false]);
    assert.equal(h.posts.length, 1); assert.equal(h.posts[0].url, 'https://provider.invalid/');
    assert.ok(h.posts[0].entries.submission_id);
    const provider = h.posts.find(post => post.url === h.w.MG_SITE_CONFIG.forms.formspree);
    assert.equal(provider.options.method, 'POST');
    assert.ok(provider.options.body instanceof h.w.FormData);
    assert.equal(provider.options.headers.Accept, 'application/json');
    assert.equal(Object.keys(provider.options.headers).some(key => key.toLowerCase() === 'content-type'), false, 'FormData owns its multipart boundary');
    assert.ok(provider.options.signal instanceof h.w.AbortSignal);
    assert.equal(h.posts[0].entries.phone, '(423) 555-0100'); assert.equal(h.posts[0].entries.message, 'Cleanup details');
    assert.equal(h.posts[0].entries.project_scope, 'Cleanup details'); assert.equal(h.posts[0].entries.disabledField, undefined);
    assert.equal(h.posts[0].entries.utm_source, 'flyer'); assert.equal(h.posts[0].entries.submitting_path, '/estimate/');
    assert.ok(h.posts[0].entries.submitted_at); assert.equal(count(h, 'mg_form_accepted'), 1); assert.equal(count(h, 'mg_form_attempt'), 1);
    assert.equal(count(h, 'generate_lead'), 1); assert.equal(count(h, 'lead_submit'), 1);
    assert.equal(count(h, 'mg_form_start'), 0, 'synthetic submit must not invent an intentional start');
    assert.equal(JSON.stringify(h.events).includes('555-0100'), false); assert.equal(JSON.stringify(h.events).includes('Cleanup details'), false);
    const accepted = h.events.find(e => e[1] === 'mg_form_accepted')[2];
    assert.equal(accepted.measurement_version, '3'); assert.equal(accepted.service, 'cleanup'); assert.equal(accepted.frequency, 'one_off');
    close(h); checks++;
  }
  // Optional invalid email opens its disclosure; phone only still succeeds.
  {
    const h = setup(); await h.api.submit(); assert.equal(h.invalid[0].reason, 'invalid_phone'); assert.equal(h.invalid[0].field, h.form.elements.phone);
    h.form.elements.phone.value = '4235550100'; h.form.elements.email.value = 'broken'; await h.api.submit();
    assert.equal(h.invalid[1].reason, 'invalid_email'); assert.equal(h.form.querySelector('details').open, true); assert.equal(h.posts.length, 0);
    h.form.elements.email.value = ''; await h.api.submit(); assert.equal(h.results[0], 'accepted');
    assert.equal(count(h, 'mg_form_invalid'), 2); close(h); checks++;
  }
  for (const mode of ['http_rejected', 'network_failure', 'timeout']) {
    const h = setup({ mode }); h.form.elements.phone.value = '4235550100'; await h.api.submit(); await h.api.submit();
    assert.deepEqual(h.results, [mode]); assert.equal(h.api.getState(), mode); assert.equal(h.posts.length, 1);
    assert.equal(count(h, 'mg_form_accepted'), 0); assert.equal(count(h, 'generate_lead'), 0);
    assert.equal(h.events.find(e => e[1] === 'mg_form_error')[2].reason, mode);
    close(h); checks++;
  }
  // Legacy cases 1–4: prompt outcomes cancel their deadline; a synchronous
  // fetch throw follows the same cleanup contract as a rejected promise.
  for (const mode of ['accepted', 'http_rejected', 'network_failure', 'sync_throw']) {
    const h = setup();
    try {
      const clock = controlledTransport(h, () => {
        if (mode === 'sync_throw') throw Error('synthetic blocked fetch');
        if (mode === 'network_failure') return Promise.reject(Error('synthetic offline'));
        return Promise.resolve({ ok: mode === 'accepted', status: mode === 'accepted' ? 200 : 422 });
      });
      h.form.elements.phone.value = '4235550100';
      const pending = h.api.submit();
      assert.equal(clock.timers.size, 1, mode + ' starts one deadline');
      const timerId = [...clock.timers.keys()][0];
      const expected = mode === 'sync_throw' ? 'network_failure' : mode;
      assert.equal(await settled(pending), expected);
      assert.deepEqual(clock.cleared, [timerId], mode + ' clears its deadline');
      assert.equal(clock.timers.size, 0);
      assert.equal(h.posts.length, 1);
      assert.equal(h.posts[0].options.signal.aborted, false);
      if (mode === 'sync_throw') {
        assert.deepEqual(h.results, ['network_failure']);
        assert.deepEqual(h.busy, [true, false]);
        assert.equal(count(h, 'mg_form_accepted'), 0);
        assert.equal(h.events.find(e => e[1] === 'mg_form_error')[2].reason, 'network_failure');
        await h.api.submit(); assert.equal(h.posts.length, 1, 'synchronous failure cannot resend');
      }
      checks++;
    } finally { close(h); }
  }
  // Legacy cases 5–6: the configured/default 15-second deadline works even
  // when fetch ignores abort, and late success/failure cannot change the result.
  const productionTimeout = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../config/site.json'), 'utf8')).forms.timeoutMs;
  assert.equal(productionTimeout, 15000);
  for (const scenario of ['configured_pending', 'default_pending', 'late_success', 'late_rejection']) {
    const h = setup();
    try {
      let resolveFetch, rejectFetch;
      const clock = controlledTransport(h, () => new Promise((resolve, reject) => { resolveFetch = resolve; rejectFetch = reject; }));
      if (scenario === 'default_pending') delete h.w.MG_SITE_CONFIG.forms.timeoutMs;
      else h.w.MG_SITE_CONFIG.forms.timeoutMs = productionTimeout;
      h.form.elements.phone.value = '4235550100';
      const pending = h.api.submit();
      await Promise.resolve();
      assert.equal(h.api.getState(), 'submitting');
      assert.deepEqual(h.results, []);
      assert.equal(clock.timers.size, 1);
      const [timerId, timer] = [...clock.timers.entries()][0];
      assert.equal(timer.ms, 15000);
      assert.equal(h.posts.length, 1);
      const signal = h.posts[0].options.signal;
      assert.equal(signal.aborted, false);
      timer.run();
      assert.equal(await settled(pending), 'timeout');
      assert.equal(signal.aborted, true, 'deadline aborts the transport');
      assert.deepEqual(clock.cleared, [timerId]);
      assert.equal(clock.timers.size, 0);
      const terminalEvents = JSON.stringify(h.events);
      if (scenario === 'late_success') resolveFetch({ ok: true, status: 200 });
      if (scenario === 'late_rejection') rejectFetch(Error('synthetic late network failure'));
      await new Promise(resolve => setImmediate(resolve));
      assert.equal(h.api.getState(), 'timeout');
      assert.deepEqual(h.results, ['timeout']);
      assert.deepEqual(h.busy, [true, false]);
      assert.equal(JSON.stringify(h.events), terminalEvents, 'late settlement emits no second result or conversion');
      assert.equal(count(h, 'mg_form_accepted'), 0);
      assert.equal(count(h, 'mg_form_error'), 1);
      assert.equal(h.events.find(e => e[1] === 'mg_form_error')[2].reason, 'timeout');
      await h.api.submit(); assert.equal(h.posts.length, 1);
      checks++;
    } finally { close(h); }
  }
  for (const fault of [{ trackerThrows: true }, { readThrows: true }, { resultThrows: true }]) {
    const h = setup(fault); h.form.elements.phone.value = '4235550100'; await h.api.submit(); await h.api.submit();
    assert.equal(h.api.getState(), 'accepted'); assert.deepEqual(h.results, ['accepted']); assert.equal(h.posts.length, 1);
    assert.equal(count(h, 'mg_form_error'), 0); close(h); checks++;
  }
  {
    const h = setup({ resultMutates: true }); h.form.elements.phone.value = '4235550100'; await h.api.submit();
    assert.equal(h.events.find(e => e[1] === 'mg_form_accepted')[2].service, 'cleanup'); close(h); checks++;
  }
  {
    const h = setup(); h.form.elements._gotcha.value = 'bot'; await h.api.submit(); await h.api.submit();
    assert.equal(h.posts.length, 0); assert.equal(h.events.length, 0); assert.deepEqual(h.results, ['accepted']); close(h); checks++;
  }
  {
    const h = setup({ mirror: false }); h.form.elements.phone.value = '4235550100'; await h.api.submit(); assert.equal(h.posts.length, 1); close(h); checks++;
  }
  {
    const h = setup(); h.form.elements.phone.value = '4235550100'; delete h.w.MG_SITE_CONFIG.forms.formspree;
    await h.api.submit(); assert.equal(h.posts.length, 0); assert.deepEqual(h.results, ['network_failure']); close(h); checks++;
  }
  // Focus and synthetic interactions never count as genuine starts; malicious props are bounded.
  {
    const h = setup(); h.form.elements.phone.focus(); h.form.elements.phone.dispatchEvent(new h.w.Event('input', { bubbles: true }));
    assert.equal(count(h, 'mg_form_start'), 0);
    h.w.MG_FORM_CORE.track('click_to_text', { location: '4235550100', phone: '4235550100', service: 'person@example.com' });
    assert.equal(JSON.stringify(h.events).includes('4235550100'), false); assert.equal(JSON.stringify(h.events).includes('@'), false);
    assert.match(decodeURIComponent(h.w.MG_FORM_CORE.smsHref('cleanup')), /quote for a yard cleanup/);
    assert.equal(decodeURIComponent(h.w.MG_FORM_CORE.smsHref('private details')).includes('private details'), false);
    close(h); checks++;
  }
  // Internal CTA labels cannot masquerade as acquisition sources or leak details.
  for (const [input, expected] of [['hero_primary', 'hero_primary'], ['cta_repeat', 'cta_repeat'], ['person@example.com', 'unknown']]) {
    const h = setup();
    h.w.MG_FORM_CORE.track('cta_jump', { source: input, campaign_source: 'override', utm_source: 'override' });
    const payload = h.events.find(e => e[1] === 'cta_jump')[2];
    assert.equal(payload.cta_source, expected);
    assert.equal(Object.hasOwn(payload, 'source'), false);
    assert.equal(Object.hasOwn(payload, 'campaign_source'), false);
    assert.equal(Object.hasOwn(payload, 'utm_source'), false);
    assert.equal(JSON.stringify(payload).includes('@'), false);
    assert.equal(h.w.MG_CAMPAIGN.get().utm_source, 'flyer');
    close(h); checks++;
  }
  // Failure recovery keeps entered values in a masked, read-only input only.
  {
    const h = setup();
    h.form.elements.phone.value = '4235550100'; h.form.elements.email.value = 'person@example.com'; h.form.elements.message.value = '<private notes & details>';
    const recovery = h.w.MG_FORM_CORE.recoveryDetails(h.form), text = recovery.querySelector('textarea');
    assert.equal(text.readOnly, true); assert.equal(text.getAttribute('aria-label'), 'Your saved request details');
    assert.equal(text.getAttribute('data-clarity-mask'), 'true');
    assert.match(text.value, /4235550100/); assert.match(text.value, /person@example.com/); assert.match(text.value, /<private notes & details>/);
    assert.equal(recovery.outerHTML.includes('4235550100'), false); assert.equal(recovery.outerHTML.includes('person@example.com'), false);
    assert.equal(recovery.outerHTML.includes('private notes'), false); assert.equal(recovery.querySelector('[href]'), null);
    assert.equal(text.value.includes('utm_source'), false); close(h); checks++;
  }
  // First-touch attribution follows internal navigation and expires after inactivity.
  {
    const h = setup(); const saved = h.w.sessionStorage.getItem('mg_campaign_v1');
    const next = new JSDOM('', { url: 'https://example.invalid/services/mulch/?utm_source=internal', referrer: 'https://example.invalid/', runScripts: 'outside-only' });
    next.window.sessionStorage.setItem('mg_campaign_v1', saved); next.window.eval(read('assets/campaign-context.js'));
    const data = new next.window.FormData(); next.window.MG_CAMPAIGN.apply(data);
    assert.equal(data.get('utm_source'), 'flyer'); assert.equal(data.get('landing_path'), '/estimate/'); assert.equal(data.get('submitting_path'), '/services/mulch/');
    const expired = JSON.parse(saved); expired.expires_at = Date.now() - 1;
    const later = new JSDOM('', { url: 'https://example.invalid/services/mulch/?utm_source=internal', runScripts: 'outside-only' });
    later.window.sessionStorage.setItem('mg_campaign_v1', JSON.stringify(expired)); later.window.eval(read('assets/campaign-context.js'));
    assert.equal(later.window.MG_CAMPAIGN.get().utm_source, 'internal');
    later.window.close(); next.window.close(); close(h); checks++;
  }
  // Proof/customer landing pages survive a later request; unknown paths stay private.
  for (const landing of ['/projects/', '/customers/', '/projects', '/customers', '/private/person@example.com']) {
    const first = new JSDOM('', { url: 'https://example.invalid' + landing + '?email=person@example.com', referrer: 'https://www.google.com/search?q=private', runScripts: 'outside-only' });
    first.window.eval(read('assets/campaign-context.js'));
    const next = new JSDOM('', { url: 'https://example.invalid/estimate/?service=cleanup', runScripts: 'outside-only' });
    next.window.sessionStorage.setItem('mg_campaign_v1', first.window.sessionStorage.getItem('mg_campaign_v1'));
    next.window.eval(read('assets/campaign-context.js'));
    const data = new next.window.FormData(); next.window.MG_CAMPAIGN.apply(data);
    assert.equal(data.get('landing_path'), landing.startsWith('/private/') ? '/' : landing);
    assert.equal(data.get('submitting_path'), '/estimate/');
    assert.equal(data.get('landing_referrer'), 'https://www.google.com');
    assert.equal(JSON.stringify(Object.fromEntries(data)).includes('person'), false);
    first.window.close(); next.window.close(); checks++;
  }
  // Storage failure cannot break payload creation; referrer query/path and unsafe UTMs are dropped.
  {
    const dom = new JSDOM('', { url: 'https://example.invalid/?utm_source=fall&utm_campaign=person%40example.com&utm_term=423-555-0100&utm_content=' + 'x'.repeat(101), referrer: 'https://search.example/private/person?email=person@example.com', runScripts: 'outside-only' });
    const w = dom.window;
    Object.defineProperty(w, 'sessionStorage', { get() { throw Error('storage blocked'); } });
    w.eval(read('assets/campaign-context.js')); const data = new w.FormData(); w.MG_CAMPAIGN.apply(data);
    assert.equal(data.get('utm_source'), 'fall'); assert.equal(data.get('utm_campaign'), ''); assert.equal(data.get('utm_term'), ''); assert.equal(data.get('utm_content'), '');
    assert.equal(data.get('landing_referrer'), 'https://search.example'); assert.equal(data.get('page_url'), 'https://example.invalid/');
    assert.equal(JSON.stringify(Object.fromEntries(data)).includes('person'), false);
    dom.window.close(); checks++;
  }
  // A marked document captures card touch independently of first touch. Getters
  // expose snapshots; neither payload adapters nor callers can mutate retention.
  {
    const h = cardPage(), data = cardPayload(h);
    assertCard(data); assert.equal(data.get('utm_source'), 'business_card');
    assert.equal(data.get('utm_medium'), 'print'); assert.equal(data.get('utm_campaign'), 'evergreen');
    assert.equal(data.get('utm_content'), 'owner_card'); assert.equal(data.get('landing_path'), '/estimate/');
    const snapshot = h.w.MG_CAMPAIGN.getCard(); snapshot.card_variant = 'changed'; snapshot.card_touch_at = 'changed';
    assertCard(cardPayload(h));
    assert.deepEqual(Object.keys(h.w.MG_CAMPAIGN.getCard()).sort(), [...cardFields].sort());
    assert.equal(count(h, 'mg_card_entry'), 1);
    assert.deepEqual(Object.keys(h.events[0][2]).sort(), ['card_source', 'card_variant']);
    h.w.eval(read('assets/campaign-context.js')); h.w.eval(read('assets/form-metrics.js'));
    h.w.document.dispatchEvent(new h.w.Event('DOMContentLoaded'));
    assert.equal(count(h, 'mg_card_entry'), 1, 'duplicate startup/DOM readiness cannot double count an entry');
    close(h); checks++;
  }
  // Earlier acquisition survives card arrival; ordinary navigation renews only
  // the established first-touch session, not the fixed card lifetime.
  {
    const first = cardPage({ url: 'https://example.invalid/projects/?utm_source=google&utm_medium=referral&utm_campaign=earlier' });
    const original = first.w.sessionStorage.getItem('mg_campaign_v1');
    const arrival = cardPage({ now: cardTime + 60000, savedCampaign: original });
    assertCard(cardPayload(arrival), cardTime + 60000);
    assert.equal(cardPayload(arrival).get('utm_source'), 'google');
    assert.equal(cardPayload(arrival).get('utm_medium'), 'referral');
    assert.equal(cardPayload(arrival).get('utm_campaign'), 'earlier');
    assert.equal(cardPayload(arrival).get('landing_path'), '/projects/');
    const retained = arrival.w.sessionStorage.getItem('mg_card_touch_v1');
    const next = cardPage({ url: 'https://example.invalid/projects/', now: cardTime + 20 * 60000,
      savedCard: retained, savedCampaign: arrival.w.sessionStorage.getItem('mg_campaign_v1') });
    assertCard(cardPayload(next), cardTime + 60000); assert.equal(count(next, 'mg_card_entry'), 0);
    assert.equal(next.w.sessionStorage.getItem('mg_card_touch_v1'), retained, 'navigation does not refresh card expiry');
    assert.equal(cardPayload(next).get('utm_source'), 'google');
    const returnToForm = cardPage({ url: 'https://example.invalid/estimate/?service=mulch', now: cardTime + 21 * 60000,
      savedCard: retained, savedCampaign: next.w.sessionStorage.getItem('mg_campaign_v1') });
    assertCard(cardPayload(returnToForm), cardTime + 60000);
    assert.equal(cardPayload(returnToForm).get('utm_source'), 'google');
    assert.equal(count(returnToForm, 'mg_card_entry'), 0, 'retention is not a tagged landing load');
    const later = cardPage({ now: cardTime + 22 * 60000, savedCard: retained,
      savedCampaign: returnToForm.w.sessionStorage.getItem('mg_campaign_v1') });
    assertCard(cardPayload(later), cardTime + 22 * 60000);
    assert.equal(cardPayload(later).get('utm_source'), 'google'); assert.equal(count(later, 'mg_card_entry'), 1);
    assert.equal(JSON.parse(later.w.sessionStorage.getItem('mg_card_touch_v1')).expires_at, cardTime + 22 * 60000 + cardTtl);
    [first, arrival, next, returnToForm, later].forEach(close); checks++;
  }
  // A restored older document must adopt a later touch from this tab, including
  // when its own original touch expired. Reading must not remove or renew it.
  {
    const old = cardPage(), later = cardPage({ now: cardTime + 20 * 60000 });
    const latest = later.w.sessionStorage.getItem('mg_card_touch_v1');
    // JSDOM windows have separate storage; copy the shared-tab state a restored
    // document would observe after the later landing wrote sessionStorage.
    old.w.sessionStorage.setItem('mg_card_touch_v1', latest);
    old.clock.now = cardTime + 31 * 60000;
    assertCard(cardPayload(old), cardTime + 20 * 60000);
    assert.equal(old.w.sessionStorage.getItem('mg_card_touch_v1'), latest);
    assert.equal(count(old, 'mg_card_entry'), 1, 'history restoration is not a new tagged document');
    old.clock.now = cardTime + 50 * 60000;
    assert.equal(old.w.MG_CAMPAIGN.getCard(), null); assertNoCard(cardPayload(old));
    assert.equal(old.w.sessionStorage.getItem('mg_card_touch_v1'), null);
    close(old); close(later); checks++;
  }
  // Missing, malformed or older storage cannot discard a newer valid in-memory
  // touch, including a landing whose storage write was blocked.
  {
    const old = cardPage(), older = old.w.sessionStorage.getItem('mg_card_touch_v1'); close(old);
    for (const retained of [null, '{broken', older]) {
      const h = cardPage({ now: cardTime + 10 * 60000 });
      if (retained === null) h.w.sessionStorage.removeItem('mg_card_touch_v1');
      else h.w.sessionStorage.setItem('mg_card_touch_v1', retained);
      assertCard(cardPayload(h), cardTime + 10 * 60000);
      h.clock.now = cardTime + 40 * 60000; assertNoCard(cardPayload(h));
      close(h); checks++;
    }
    // A new document captures memory even when only setItem is unavailable.
    const dom = new JSDOM('', { url: cardUrl, runScripts: 'outside-only' }), w = dom.window;
    w.Date.now = () => cardTime + 10 * 60000;
    Object.defineProperty(w, 'sessionStorage', { value: { getItem: () => older, setItem() { throw Error('write blocked'); }, removeItem() {} } });
    w.eval(read('assets/campaign-context.js'));
    assertCard(cardPayload({ w }), cardTime + 10 * 60000);
    dom.window.close(); checks++;
  }
  // Marker matching is exact, single-valued and restricted to the landing path.
  for (const suffix of ['/estimate/', '/estimate/?card_entry=', '/estimate/?card_entry=other',
    '/estimate/?card_entry=Owner_Card', '/estimate/?card_entry=owner_card%20', '/estimate/?card_entry=%ZZowner_card',
    '/estimate/?card_entry=owner_card&card_entry=owner_card', '/estimate/?card_entry=owner_card&card_entry=other',
    '/estimate/?card_entry=other&card_entry=owner_card', '/estimate/?card_entry=owner_card%00',
    '/estimate/planning/?card_entry=owner_card', '/projects/?card_entry=owner_card', '/?card_entry=owner_card']) {
    const h = cardPage({ url: 'https://example.invalid' + suffix });
    assert.equal(h.w.MG_CAMPAIGN.getCard(), null, suffix); assertNoCard(cardPayload(h));
    assert.equal(count(h, 'mg_card_entry'), 0); close(h); checks++;
  }
  {
    const h = cardPage({ url: cardUrl.replace('/estimate/', '/estimate') });
    assertCard(cardPayload(h)); assert.equal(count(h, 'mg_card_entry'), 1); close(h); checks++;
  }
  // Invalid current markers cannot refresh a valid earlier touch. Their input
  // never enters the retained payload or event properties.
  {
    const first = cardPage(), savedCard = first.w.sessionStorage.getItem('mg_card_touch_v1');
    const h = cardPage({ url: 'https://example.invalid/estimate/?card_entry=owner_card&card_entry=person%40example.com',
      now: cardTime + 60000, savedCard });
    assertCard(cardPayload(h)); assert.equal(count(h, 'mg_card_entry'), 0);
    assert.equal(h.w.sessionStorage.getItem('mg_card_touch_v1'), savedCard);
    close(first); close(h); checks++;
  }
  // Storage is validated on arrival, including schema, fixed values, canonical
  // UTC time, future capture and exact expiry duration. No stale fields survive.
  {
    const seed = cardPage(), valid = JSON.parse(seed.w.sessionStorage.getItem('mg_card_touch_v1')); close(seed);
    const invalid = ['{broken', 'null', '[]', '"owner_card"', '{}',
      ...[
        { card_source: 'google' }, { card_medium: 'email' }, { card_campaign: 'renamed' }, { card_variant: 'batch2' },
        { card_entry_path: 'https://external.invalid/' }, { card_touch_version: '2' }, { card_touch_version: 1 },
        { card_touch_at: 'not a date' }, { card_touch_at: '2026-12-04T10:00:00-05:00' },
        { card_touch_at: new Date(cardTime - 1).toISOString() }, { captured_at: cardTime + 1, expires_at: cardTime + cardTtl + 1 },
        { captured_at: -1 }, { captured_at: 1.5 }, { captured_at: '1796396400000' }, { captured_at: 8640000000000001 },
        { expires_at: cardTime }, { expires_at: cardTime + cardTtl + 1 }, { expires_at: cardTime + 1 },
        { expires_at: null }, { card_touch_at: null }, { extra: 'private details' },
        { captured_at: cardTime - cardTtl, expires_at: cardTime, card_touch_at: new Date(cardTime - cardTtl).toISOString() }
      ].map(delta => JSON.stringify({ ...valid, ...delta }))];
    for (const savedCard of invalid) {
      const h = cardPage({ url: 'https://example.invalid/estimate/', savedCard });
      assert.equal(h.w.MG_CAMPAIGN.getCard(), null, savedCard); assertNoCard(cardPayload(h));
      assert.equal(count(h, 'mg_card_entry'), 0); close(h); checks++;
    }
    const missing = { ...valid }; delete missing.card_medium;
    const h = cardPage({ url: 'https://example.invalid/estimate/', savedCard: JSON.stringify(missing) });
    assertNoCard(cardPayload(h)); close(h); checks++;
  }
  // The same marked document can expire. Reads/apply/submission and repeated
  // startup must not re-capture the URL or emit another entry.
  {
    const clock = { now: cardTime }, h = setup({ url: cardUrl, clock, payloadCard: true });
    assert.equal(count(h, 'mg_card_entry'), 1); assertCard(cardPayload(h));
    clock.now += cardTtl - 1; assertCard(cardPayload(h));
    clock.now++; assert.equal(h.w.MG_CAMPAIGN.getCard(), null); assertNoCard(cardPayload(h));
    h.w.eval(read('assets/campaign-context.js')); h.w.eval(read('assets/form-metrics.js'));
    assert.equal(h.w.MG_CAMPAIGN.getCard(), null);
    h.form.elements.phone.value = '4235550100'; await h.api.submit(); await h.api.submit();
    assert.equal(h.posts.length, 1); assertNoCard(h.posts[0].options.body);
    assert.equal(h.w.sessionStorage.getItem('mg_card_touch_v1'), null);
    assert.equal(count(h, 'mg_card_entry'), 1);
    for (const event of h.events.filter(event => event[1] !== 'mg_card_entry')) {
      assert.equal('card_source' in event[2], false); assert.equal('card_variant' in event[2], false);
    }
    close(h); checks++;
  }
  // Blocked storage retains a safe current-page context only, and its expiry
  // still applies. A separate unmarked document cannot inherit that memory.
  {
    const h = cardPage({ storageBlocked: true }); assertCard(cardPayload(h));
    h.clock.now += cardTtl; assertNoCard(cardPayload(h));
    const next = cardPage({ storageBlocked: true, url: 'https://example.invalid/estimate/' });
    assertNoCard(cardPayload(next)); close(h); close(next); checks++;
  }
  // Bound funnel values include only fixed card properties. Final outcomes and
  // aliases describe the submitted attempt even after expiry/reader changes.
  for (const mode of ['accepted', 'http_rejected', 'network_failure', 'timeout']) {
    const clock = { now: cardTime }, h = setup({ mode, url: cardUrl, clock, payloadCard: true });
    h.form.elements.phone.value = '4235550100'; h.form.elements.message.value = 'Private original request';
    let resolveFetch, rejectFetch;
    const controlled = controlledTransport(h, () => new Promise((resolve, reject) => { resolveFetch = resolve; rejectFetch = reject; }));
    const pending = h.api.submit(); await Promise.resolve();
    assertCard(h.posts[0].options.body); assert.equal(h.posts[0].options.body.get('message'), 'Private original request');
    assert.ok(h.posts[0].options.body.get('submission_id')); assert.ok(h.posts[0].options.body.get('submitted_at'));
    clock.now += cardTtl + 1; assert.equal(h.w.MG_CAMPAIGN.getCard(), null);
    h.form.elements.service.value = '';
    if (mode === 'timeout') [...controlled.timers.values()][0].run();
    else if (mode === 'network_failure') rejectFetch(Error('synthetic failure'));
    else resolveFetch({ ok: mode === 'accepted', status: mode === 'accepted' ? 200 : 422 });
    assert.equal(await settled(pending), mode); await h.api.submit(); assert.equal(h.posts.length, 1);
    const terminal = mode === 'accepted' ? ['mg_form_accepted', 'lead_submit', 'generate_lead'] : ['mg_form_error'];
    for (const name of terminal) {
      const event = h.events.find(event => event[1] === name);
      assert.ok(event, name); assert.equal(event[2].card_source, 'business_card'); assert.equal(event[2].card_variant, 'owner_card');
      assert.equal(event[2].service, 'cleanup', 'terminal event retains submission snapshot');
    }
    const serialized = JSON.stringify(h.events);
    for (const privateValue of ['5550100', 'Private original request', 'card_touch_at', 'submission_id', '2026-12-04T15:00:00.000Z']) assert.equal(serialized.includes(privateValue), false);
    close(h); checks++;
  }
  {
    const h = setup({ url: cardUrl, clock: { now: cardTime }, trackerThrows: true, payloadCard: true });
    h.form.elements.phone.value = '4235550100'; await h.api.submit(); await h.api.submit();
    assert.equal(h.api.getState(), 'accepted'); assert.equal(h.posts.length, 1); assertCard(h.posts[0].options.body);
    close(h); checks++;
  }
  // A capture exactly around expiry uses the fields actually applied to the
  // provider payload, even if time passes on either side of that application.
  for (const expireBeforeApply of [true, false]) {
    const clock = { now: cardTime }, h = setup({ url: cardUrl, clock, payloadCard: true });
    const apply = h.w.MG_CAMPAIGN.apply;
    h.w.MG_CAMPAIGN.apply = payload => {
      if (expireBeforeApply) clock.now += cardTtl;
      const snapshot = apply(payload);
      if (!expireBeforeApply) clock.now += cardTtl;
      return snapshot;
    };
    h.form.elements.phone.value = '4235550100'; await h.api.submit();
    if (expireBeforeApply) assertNoCard(h.posts[0].options.body);
    else assertCard(h.posts[0].options.body);
    for (const name of ['mg_form_accepted', 'lead_submit', 'generate_lead']) {
      const p = h.events.find(event => event[1] === name)[2];
      assert.equal(p.card_source, expireBeforeApply ? undefined : 'business_card');
      assert.equal(p.card_variant, expireBeforeApply ? undefined : 'owner_card');
    }
    close(h); checks++;
  }
  // Invalid form events retain card context without transport; arbitrary input
  // and private data cannot enlarge the analytics allowlist.
  {
    const h = setup({ url: cardUrl, clock: { now: cardTime } }); await h.api.submit();
    h.form.elements.phone.value = '4235550100'; h.form.elements.email.value = 'broken'; await h.api.submit();
    assert.equal(h.posts.length, 0);
    for (const event of h.events.filter(event => event[1].startsWith('mg_form_'))) {
      assert.equal(event[2].card_source, 'business_card'); assert.equal(event[2].card_variant, 'owner_card');
    }
    h.w.MG_FORM_METRICS.track('mg_card_entry', { card_source: 'person@example.com', card_variant: '4235550100',
      card_touch_at: new Date(cardTime).toISOString(), phone: '4235550100', notes: 'private', submission_id: 'private', referrer: 'https://private.invalid/' });
    assert.deepEqual(Object.keys(h.events.at(-1)[2]), []);
    close(h); checks++;
  }
  // Actual hostname gate, mocked providers: preview/localhost never emit. A
  // delayed metrics/campaign order gets only a bounded DOM-ready entry attempt.
  for (const hostname of ['preview.example.invalid', 'localhost']) {
    const h = cardPage({ url: cardUrl.replace('example.invalid', hostname), analytics: false });
    h.w.MG_SITE_CONFIG = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../config/site.json'), 'utf8'));
    h.w.eval(read('assets/home-analytics.js'));
    assert.equal(h.w.MG_ANALYTICS_OK, false);
    const metrics = h.w.MG_FORM_METRICS.bind(h.w.document.querySelector('form'), 'estimator', () => ({}));
    metrics.attempt(); metrics.capture(); metrics.accepted();
    h.w.document.dispatchEvent(new h.w.Event('DOMContentLoaded')); assert.deepEqual(h.events, []);
    assertCard(cardPayload(h)); close(h); checks++;
  }
  {
    const h = cardPage({ metricsFirst: true }); assert.equal(count(h, 'mg_card_entry'), 0);
    h.w.document.dispatchEvent(new h.w.Event('DOMContentLoaded')); assert.equal(count(h, 'mg_card_entry'), 1);
    h.w.document.dispatchEvent(new h.w.Event('DOMContentLoaded')); assert.equal(count(h, 'mg_card_entry'), 1);
    close(h); checks++;
  }
  console.log('PASS ' + checks + ' shared form, telemetry, campaign and privacy contracts; 0 live requests.');
})().catch(error => { console.error(error); process.exit(1); });
