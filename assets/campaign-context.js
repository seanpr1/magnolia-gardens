/* First touch within a 30-minute visit, retained across internal navigation.
   Contact fields and arbitrary URL query strings never enter this context. */
(function () {
  'use strict';
  if (window.MG_CAMPAIGN) return;
  var KEY = 'mg_campaign_v1', TTL = 30 * 60 * 1000;
  var CARD_KEY = 'mg_card_touch_v1';
  var CARD = { card_source: 'business_card', card_medium: 'print', card_campaign: 'evergreen',
    card_variant: 'owner_card', card_entry_path: '/card', card_touch_version: '1' };
  var CARD_FIELDS = Object.keys(CARD).concat(['card_touch_at']);
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  function campaign(value) {
    if (typeof value !== 'string' || value.length > 100 || !/^[a-zA-Z0-9._~ -]*$/.test(value)) return '';
    if (/(?:\d[ ._-]*){7,}/.test(value)) return '';
    return value.trim();
  }
  function pagePath(value) {
    // Only public marketing paths are useful attribution. Drop arbitrary paths.
    return /^\/(?:|(?:estimate(?:\/planning)?|quote|hiring|apply|projects|customers|services\/(?:mowing|maintenance|cleanup|mulch|brush-clearing)|areas\/(?:kingsport|bristol|johnson-city))\/?)$/.test(value || '') ? value : '/';
  }
  function referrer(value) {
    try {
      var url = new URL(value);
      if (!/^https?:$/.test(url.protocol) || url.origin === location.origin || url.username || url.password) return '';
      return url.origin.length <= 200 ? url.origin : '';
    } catch (_) { return ''; }
  }
  function clean(saved) {
    if (!saved || typeof saved !== 'object' || !Number.isFinite(saved.captured_at) || !Number.isFinite(saved.expires_at) ||
      saved.captured_at > Date.now() || saved.expires_at <= Date.now() || saved.expires_at > Date.now() + TTL) return null;
    var out = { captured_at: saved.captured_at, expires_at: saved.expires_at, landing_path: pagePath(saved.landing_path), landing_referrer: referrer(saved.landing_referrer) };
    UTM.forEach(function (key) { out[key] = campaign(saved[key]); });
    return out;
  }
  function capture() {
    var now = Date.now(), out = { captured_at: now, expires_at: now + TTL, landing_path: pagePath(location.pathname), landing_referrer: referrer(document.referrer) };
    var params;
    try { params = new URLSearchParams(location.search); } catch (_) {}
    UTM.forEach(function (key) { out[key] = campaign(params ? params.get(key) || '' : ''); });
    return out;
  }
  var memory;
  try { memory = clean(JSON.parse(sessionStorage.getItem(KEY))); } catch (_) {}
  memory = memory || capture();
  memory.expires_at = Date.now() + TTL;
  function persist() { try { sessionStorage.setItem(KEY, JSON.stringify(memory)); } catch (_) {} }
  persist();
  function get() {
    if (memory.expires_at <= Date.now()) { memory = capture(); persist(); }
    return Object.assign({}, memory);
  }
  function cleanCard(saved) {
    var now = Date.now();
    if (!saved || typeof saved !== 'object' || Array.isArray(saved) ||
      Object.keys(saved).length !== CARD_FIELDS.length + 2 ||
      !Object.keys(saved).every(function (key) { return CARD_FIELDS.concat(['captured_at', 'expires_at']).indexOf(key) >= 0; }) ||
      !Object.keys(CARD).every(function (key) { return saved[key] === CARD[key]; }) ||
      !Number.isSafeInteger(saved.captured_at) || saved.captured_at <= 0 || saved.captured_at > now ||
      !Number.isSafeInteger(saved.expires_at) || saved.expires_at !== saved.captured_at + TTL || saved.expires_at <= now ||
      saved.card_touch_at !== new Date(saved.captured_at).toISOString()) return null;
    return Object.assign({}, saved);
  }
  function markedLanding() {
    try {
      if (location.pathname !== '/estimate/' && location.pathname !== '/estimate') return false;
      var markers = new URLSearchParams(location.search).getAll('card_entry');
      return markers.length === 1 && markers[0] === 'owner_card';
    } catch (_) { return false; }
  }
  // Capture only at document initialization. Reads, submits and ordinary
  // navigation must never renew this clock, including on a still-tagged page.
  var cardMemory = null, cardEntry = markedLanding();
  try { cardMemory = cleanCard(JSON.parse(sessionStorage.getItem(CARD_KEY))); } catch (_) {}
  if (cardEntry) {
    var cardNow = Date.now();
    cardMemory = Object.assign({}, CARD, { card_touch_at: new Date(cardNow).toISOString(), captured_at: cardNow, expires_at: cardNow + TTL });
    try { sessionStorage.setItem(CARD_KEY, JSON.stringify(cardMemory)); } catch (_) {}
  }
  function getCard() {
    cardMemory = cleanCard(cardMemory);
    // History/BFCache can restore a document whose memory predates a later
    // marked landing in this tab. Use that newer validated touch, without
    // capturing the URL again or extending either timestamp. If a storage
    // read/write failed, keep the valid current-page fallback instead.
    try {
      var raw = sessionStorage.getItem(CARD_KEY), retained = null;
      try { retained = cleanCard(JSON.parse(raw)); } catch (_) {}
      if (retained && (!cardMemory || retained.captured_at > cardMemory.captured_at)) cardMemory = retained;
      if (!retained && raw !== null && sessionStorage.getItem(CARD_KEY) === raw) sessionStorage.removeItem(CARD_KEY);
    } catch (_) {}
    if (!cardMemory) return null;
    var snapshot = {};
    CARD_FIELDS.forEach(function (key) { snapshot[key] = cardMemory[key]; });
    return snapshot;
  }
  window.MG_CAMPAIGN = {
    get: get,
    getCard: getCard,
    isCardEntry: function () { return cardEntry; },
    apply: function (payload) {
      var appliedCard = null;
      // Caller/hidden-input metadata is never authoritative. Even an expired
      // or missing context removes all seven fields before the request leaves.
      try {
        CARD_FIELDS.forEach(function (key) { payload.delete(key); });
        var card = getCard();
        if (card) {
          CARD_FIELDS.forEach(function (key) { payload.set(key, card[key]); });
          appliedCard = card;
        }
      } catch (_) { /* Attribution is optional; never block a request. */ }
      try {
        var current = get(), submittingPath = pagePath(location.pathname);
        UTM.forEach(function (key) { payload.set(key, current[key]); });
        payload.set('landing_path', current.landing_path);
        payload.set('landing_referrer', current.landing_referrer);
        payload.set('submitting_path', submittingPath);
        payload.set('page_url', location.origin + submittingPath);
        payload.set('referrer', current.landing_referrer);
      } catch (_) { /* Attribution is optional; never block a request. */ }
      return appliedCard;
    }
  };
})();
