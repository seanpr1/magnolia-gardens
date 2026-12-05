# Website authoring map

## Content and appearance

| Change | Editable source |
|---|---|
| Homepage copy, layout and proof | `index.html` |
| Service/area copy and layout | `services/*/index.html`, `areas/*/index.html` |
| Quick-request page | `estimate/index.html`, `assets/request.css` |
| Optional planning page | `estimate/planning/index.html`, `assets/planning-range.js` |
| Hiring/application pages | `hiring/index.html`, `apply/index.html` |
| Privacy notice and application-retention disclosure | `privacy/index.html`, `apply/index.html` |
| Existing field quote tool | `quote/index.html`, `quote/backup.js`, `quote/sw.js`; [backup/recovery contract](FIELD-QUOTE-BACKUP.md) |
| Shared public palette, fonts and spacing/type tokens | `assets/brand.css` |
| Navigation behavior/styles | `assets/site-nav.js`, `assets/site-nav.css` |
| Work photos and logo files | `assets/work/`, other image files under `assets/` |

Keep page-specific layout rules in their existing stylesheets. Reuse brand variables instead of adding another palette. Logo/image artwork has its own colors; a brand change that includes artwork needs a separate asset edit and visual review.

Request cards use `request-surface`, forms use `request-form`, submit buttons use `request-action`, and delivery panels use `request-status`. Their shared finish lives in `assets/form-ui.css`, loaded **after** page/layout styles. Keep these classes in static HTML and in the service/area renderer; do not duplicate the polish in each page or attach it to generated IDs. Field, border and error colors live in `brand.css`.

The finish uses native controls and CSS, with no package or icon dependency. Preserve native disclosure markers, visible focus, 16px inputs, 48px targets, reduced-motion and forced-colors support. Avoid animated layout or result transforms: result focus and scroll positioning are part of delivery usability. After visual edits, check the home, quick-request and service/area forms at narrow and wide widths, including optional details and accepted/uncertain results.

The homepage's `request-focus-surface`, `request-start-field` and `request-start-cue` classes make the desktop CTA destination visible through native `:focus-within`. The card gets an outline and the phone label shows a visual-only “Start here” cue; reserved label space prevents a jump. The 881px breakpoint matches the two-column hero. Keep it aligned if that layout breakpoint changes. No timer or animation is used, and the stacked mobile layout keeps its existing behavior.

## Contact and public configuration

Edit **`config/site.json`** for public phone formats, existing email destinations, form endpoints, timeout, and production analytics host names. The contact fields preserve separate purposes: `email` is public information, `ownerEmail` is the published direct contact, and `hiringEmail` is applications. `facebookUrl` is the existing public company profile and is shared by footer links and LocalBusiness social references. Keep phone formats consistent when changing the number; the build rejects mismatches. These values are public and must never contain credentials.

HTML and `llms.txt` can reference `{{contact.phoneDisplay}}`, `{{contact.telHref}}`, and the other contact keys in that file. Static form actions can use `{{forms.formspree}}`. `{{brand.primary}}` reads `--gold` directly from `assets/brand.css`. Do not maintain a second theme-color value. Unknown placeholders fail the build.

The build resolves placeholders into static, crawlable output and generates `dist/assets/site-config.js`, exposing `window.MG_SITE_CONFIG` for scripts. Do not add a source copy of that generated file. Contact values are restricted to plain text safe for HTML attributes and JSON-LD strings; this is not a general template language.

Service-page static text links use `data-sms-service` (`mowing`, `maintenance`, `cleanup`, `mulch`, or `brush`) and a matching encoded message in the HTML fallback. `assets/site-nav.js` resolves those marked links through `MG_FORM_CORE.smsHref`, which supplies the same fixed service topic and Apple/non-Apple URI separator as the request forms. Keep typed customer details out of URL parameters. `scripts/test-contact-links.cjs` checks all service pages and the fallback when shared form code is missing; actual messaging-app behavior remains a physical-device check.

## Forms and measurement

### Owned business-card entry

Root `_redirects` owns `/card` and `/card/`: fixed server-side 302 rules to the
existing `/estimate/` page. `scripts/build.cjs` deliberately publishes that file
verbatim. The destination tags and `card_entry=owner_card` marker are stable for
printed cards; `owner_card` identifies the channel, not a physical card or batch.
Do not accept redirect destinations from query input or put customer information
in the route. The machine-readable contract is `contracts/card-attribution.v1.json`
(repository documentation, excluded from the deployment).

`campaign-context.js` preserves its original first-touch behavior and independently
captures a validated card touch once per marked estimate document. Its separate
`mg_card_touch_v1` session storage expires 30 minutes after that document load.
Ordinary navigation and reads do not renew it; a new qualifying document can.
`MG_CAMPAIGN.getCard()` returns a defensive public-field snapshot or null. Its
`apply` removes all incoming card fields before applying only validated context.
Keep metadata separate from the customer's inquiry and preserve `source=instant-estimator`.

`form-metrics.js` alone emits `mg_card_entry`, through the existing production
gate and provider queue. Do not wire the event again in page markup. Form events
receive only fixed `card_source`/`card_variant` values; terminal events use the
submission snapshot. Precise timestamps, intake references and personal data are
operational fields, never analytics properties. See [verification](VERIFICATION.md)
for counting, expiry, no-JavaScript and live-integration limits.

Cloudflare Pages and Netlify interpret the built `_redirects`; a Python static
server does not. Before release, inspect dashboard rules and Pages Functions for
interception. [Cloudflare's redirect documentation](https://developers.cloudflare.com/pages/configuration/redirects/)
confirms destination query strings and 302 support; requests served by Pages
Functions bypass this file. Preserve the printed owned endpoint during rollback.

| Responsibility | Source |
|---|---|
| Shared validation, transport and final delivery state | `assets/form-core.js` |
| Landing campaign context and storage fallback | `assets/campaign-context.js` |
| Versioned funnel events and nonthrowing telemetry | `assets/form-metrics.js` |
| Homepage form presentation adapter | `assets/home-forms.js` |
| Quick-request presentation adapter | `assets/quick-request.js` |
| Service/area quote-block presentation adapter | `assets/quote-block.js` |
| Shared form/quote-block presentation | `assets/form-ui.css`, `assets/quote-block.css` |
| Homepage production analytics startup | `assets/home-analytics.js` |
| Browser error reports with fixed labels | `assets/error-reporting.js` |
| Offline behavior regressions | `scripts/test-form-core.cjs`, `scripts/test-quick-request.cjs` |

Load generated configuration and shared modules before adapters. On the homepage, keep external head scripts deferred in dependency order: configuration, campaign capture, analytics startup, diagnostics, metrics, form core, then navigation and the homepage adapter. Moving an inline consumer ahead of its deferred dependency can silently lose tracking or attribution. Provider HTTP acceptance, observable receipt by Magnolia and later booking are separate outcomes. Browser tests establish only their mocked browser behavior.

See [verification evidence](VERIFICATION.md) for event definitions, delivery observations and replay review limits.

Cloudflare Web Analytics is owned by the production edge's automatic injection. Do not add a manual beacon in HTML or `home-analytics.js`: a duplicate can initialize the cross-origin collector and produce a CORS failure instead of using the injected same-origin `/cdn-cgi/rum` route. `home-analytics.js` owns GA4, Clarity and Meta only. When changing hosting or analytics settings, verify one injected Cloudflare script and a successful same-origin beacon response; localhost/Netlify preview behavior does not certify edge injection. Do not weaken CORS/CSP or disable Web Analytics to hide the warning. See [Cloudflare's setup and duplicate-snippet guidance](https://developers.cloudflare.com/web-analytics/faq/).

## Prices, SEO and deployment

- `assets/pricing.js` owns the customer planning calculator's numeric rules and published ranges. Preserve commercial terms during refactoring. `scripts/test-project-quotes.cjs` keeps project services from receiving lawn-size prices. The existing field tool under `quote/` is separate; changes to its commercial rules need explicit scope and verification.
- Page titles, descriptions, canonicals and JSON-LD stay in their HTML pages. Edit visible FAQ copy first, then `npm run fix:faq`; generated FAQ JSON-LD remains in the authoring page. Run `npm test` afterward.
- `sitemap.xml`, `robots.txt`, `llms.txt`, and `CNAME` remain explicit public source files.
- `scripts/build.cjs` resolves shared values, copies a public allowlist to `dist/`, creates runtime config/version metadata, and hashes local asset URLs. New top-level public directories must be deliberately added to the allowlist.
- `scripts/site_check.py` checks `dist/` by default; `SITE_ROOT` or `--root` can override it. Dependency, scratch and generated directories are excluded from source-mode scans. `npm test` supplies the rendered root to all checks.
- `netlify.toml` selects the Netlify draft-preview build command and `dist/` folder. `wrangler.jsonc` restricts Cloudflare Pages output to `dist/` while preserving the verified compatibility date. Cloudflare project settings were authorized, applied and read back on September 29, 2026: `npm run build`, output `dist`, empty root directory. The existing `.nvmrc` selects Node 24.19.0. The PR #6 preview built, deployed and passed the served-content checks recorded in [the release record](RELEASE.md). That record also defines authorization boundaries. `.github/workflows/site-check.yml` owns CI and scheduled seasonal verification.

Cloudflare's build settings apply project-wide. Sean subsequently approved publication, and PR #6 is now merged and deployed with this build system. Only the legacy revision `1c392f6` lacks the new build files; rebuilding that old source requires legacy settings. The [release record](RELEASE.md) identifies the verified deployment, existing rollback artifact and remaining verification limits.

The build is deterministic for identical source, configuration and hosting metadata. `version.json` records the commit's date, not a fabricated release time. Release verification date is recorded separately in `docs/RELEASE.md`.

Builds render into an ignored sibling staging directory and replace `dist/` only after rendering succeeds. Failed rendering leaves the previous output intact. Run one build at a time, and check its exit status before using the preview as current evidence.

## Public email links

Keep public `mailto:` anchors inside `<!--email_off-->` and `<!--/email_off-->`. Cloudflare otherwise rewrites them to `/cdn-cgi/l/email-protection#...`, which Google discovered as a 404 through `/privacy/`. Preserve the existing contact placeholders, addresses and link labels. These comments opt only those already-public links out of email obfuscation; do not disable zone-wide protection or create a website page/redirect at Cloudflare's `/cdn-cgi/` endpoint. See [the indexing review](INDEXING-REVIEW-2026-10-25.md).

## Homepage seasonal care

`index.html` owns the useful year-round booking line, three linked fallback cards,
planning invitation and source-HTML search/social metadata. `assets/seasonal-care.js`
contains the four seasonal copy records and one shared `seasonContext` function.
It enhances the booking line and cards together with text-only DOM updates after
parsing; no fetch, new dependency, external scheduler or quarterly deployment is
needed. If the script or timezone API is unavailable, the evergreen HTML stays.

Dates use `America/New_York`: December–February winter, March–April spring,
May–August summer, September–November fall. `springYear` is the Eastern year plus
one in September–December and the Eastern year otherwise. These groupings express
marketing emphasis; they do not certify weather, suitability, demand or availability.

Keep `#fall` as the section ID for existing links and `fall_section` as the fixed
CTA analytics label. The visible navigation says “Seasonal care.” The section's
text link uses a generic property-quote SMS prefill in place of the former
spring-only prefill; shared navigation retains Apple/non-Apple URI handling.
Contact placeholders, quote destinations and form modules remain shared.

`npm test` runs `scripts/test-seasonal-care.cjs` against the built output. It tests
all months, Eastern/UTC and New Year boundaries, visitor timezones, leap day, DST,
metadata/fallback, links, form preservation and unsupported-API behavior. The
scheduled workflow retains its existing dates but no longer fails merely because
the calendar changed. `site_check.py` continues checking schema, FAQ parity,
metadata lengths, public links and sitemap; seasonal behavior belongs to the JS
DOM test rather than regex parsing a JavaScript object in Python.

For browser previews, set a fixed browser clock before navigation (for example,
`page.clock.setFixedTime(new Date('2026-12-15T17:00:00Z'))` in Playwright). Use a
context with JavaScript disabled for the fallback. No public query override is
added. Test 320px, 390px and desktop, especially after lengthening copy. Reserved
text space reduces movement when the enhancement loads late. Check the legacy
anchor below the sticky nav, keyboard focus, mobile menu, quote destination and
phone-only form. Intercept form transport and analytics; never submit live leads.

Existing `cta_jump` events with `cta_source=fall_section` measure button interaction.
`mg_form_accepted` measures provider HTTP acceptance, not verified receipt, a
qualified inquiry or booked work. Qualification and booking need separate Jobber
review. No seasonal conversion uplift is established; before/after comparisons
are confounded by seasonality and changing traffic.
