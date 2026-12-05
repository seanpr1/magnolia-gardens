# Website release record

## Published: Owned card inquiry flow — December 5, 2026 Eastern

Sean explicitly approved publishing PR #34. The reviewed head
`86213a80411e3a277062a8c69aef8986a4a8c881` and main baseline were unchanged
at release preflight. All Site and hosting checks passed, with no unresolved
review threads. [PR #34](https://github.com/seanpr1/magnolia-gardens/pull/34)
merged at 9:44 a.m. Eastern as `be43fa08504a39a71a70ec159445f91206e82dcd`.
Its tree matches the tested draft. Cloudflare deployment
`30a66639-c0fa-4cc0-b3d3-0e9256b304ff` and the post-merge Site check passed.

At 9:47–9:48 a.m. Eastern, the ordinary production `/version.json` identified
that clean production/main revision. Both `/card` and `/card/` returned 302 to
the exact fixed tagged `/estimate/` target, then 200. Six existing critical
pages returned 200, and all 11 locally referenced estimate-page assets matched
the reviewed build byte-for-byte. This verifies the effective production
route; authenticated dashboard rule inventory remains separate.

Twelve read-only isolated Chrome checks passed on production: exact revision,
both card routes, quote copy, initialized card attribution, phone as the sole
required field, native call/text links, project navigation and card retention.
The 390px and 1440px layouts had no horizontal overflow and 50px controls;
both screenshots were visually inspected. All POSTs and external analytics
were blocked; no inquiry was submitted. Physical phones/native apps, real
provider-to-Jobber card passage, acknowledgments and analytics account receipt
are not certified by these checks. The earlier 32 mocked browser checks and
full repository gate apply to the unchanged application tree.

The live card measurement window begins December 5, 2026 at this verified
release. Personal and general card artwork use the same fixed `/card` URL,
so the existing `owner_card` contract value does not distinguish their designs.
Digital artwork/export scan checks are complete; printer-specific setup and a
physical proof remain required before ordering.

This follow-up updates release documentation only and does not change site
application bytes. Preserve both card endpoints during rollback as described
below. The previous deployment `f0723f14` lacks those endpoints, so reverting
to it alone would not satisfy that rollback requirement.

## DRAFT: Owned card inquiry flow — December 4, 2026 Eastern

Branch `codex/card-inquiry-flow-2026-12-04` starts from current remote main
`6af469838f5bd72a31762a435be35760f25cbd39`. The older local checkout's uncommitted
work was preserved. Open historical PR #15 was inspected; its modal-stacking
change is already incorporated in main and is unrelated to this draft.

The draft adds fixed `/card` and `/card/` 302 routes, publishes `_redirects`
through the existing build allowlist, refines the existing estimate page for
residential/commercial property inquiries, and adds separate validated card-touch
attribution without replacing first touch. The phone remains the sole required
field. The existing transport, validation, optional fields and terminal recovery
remain; no parallel Zap or browser resend is added. Fixed card event properties
use the same submitted snapshot as the payload. Generic quote-page SMS copy uses
property wording without changing other pages' shared-helper defaults.

Validation: `npm ci --ignore-scripts --offline` and full `npm test` passed on
Node 24.19.0, npm 12.1.0 and Python 3.14.10. Build/publish/privacy guards and all
existing suites passed, including 114 shared-form contract groups and the added
rendered card scenarios. Transport and telemetry were mocked; no live inquiry
was submitted. The pinned npm was installed in a task-local tool directory,
without changing dependencies or the system package manager.

Production preflight at 13:27 Eastern returned clean main
`6af469838f5bd72a31762a435be35760f25cbd39`, Cloudflare Pages deployment
`https://f0723f14.magnolia-gardens.pages.dev`. GETs to both card paths returned
404 before implementation. Source has no Pages Functions, Worker or competing
route. Dashboard interception remains a separate authenticated-hosting check.
This draft has not changed production. See the PR for final preview/revision
and responsive screenshot evidence.

Release gates: owner authorization for merge/publication; verify hosted preview
and production revision; GET both card paths and record their actual 302 chain,
fixed tagged target and final 200; inspect mobile/call/text behavior. Read-only
weekly route verification follows [VERIFICATION.md](VERIFICATION.md). No physical
device, provider-to-Jobber field passage, customer acknowledgment, analytics
receipt or report-dimension setup is certified by source tests. Private integration
and existing-monitor changes are documented outside this public repository.
The local card candidate remains draft pending the final artwork export, live
route check and physical proof scan; no print order is authorized.

Rollback must preserve the printed `/card` endpoint: revert faulty application
code to a working release while routing both card paths to a functioning owned
quote page, retaining fixed tags where safe. Do not delete the entry after cards
are distributed. Restore only the specific failed integration/task change from
its backup, preserving newer edits, then recheck route and delivery evidence.

### Draft preview and browser verification — December 4, 2026

[Draft PR #34](https://github.com/seanpr1/magnolia-gardens/pull/34) contains application
revision `d95cd7eb18a55814000c42e7c8e88cbe67eb9e28`. GitHub Site checks #175 (push)
and #176 (PR) passed. The [Netlify draft](https://deploy-preview-34--heartfelt-halva-7fa350.netlify.app)
identified that clean revision. At 13:37 Eastern, both `/card` and `/card/` returned
302 to the exact fixed tagged `/estimate/` target, followed by HTTP 200. The target
HTML matched the local build after removing only Netlify’s injected preview toolbar. This proves the Netlify preview route,
not production Cloudflare dashboard rules or a production release.

[Visually inspected screenshots](card-flow-2026-12-04/README.md) record the clean
application revision at 320px, 390px and 1440px. All 32 isolated Chrome assertions
passed, including keyboard access, no overflow, 50px controls, project round-trip
retention, native no-JavaScript fallback, invalid inputs, one mocked phone-only
request and terminal acceptance/rejection/network recovery. Three requests were
intercepted; no external telemetry or live requests occurred. Final screenshots
were captured after viewport painting completed. Physical-device and real-service
limits above remain open. The accompanying screenshot/receipt commit changes
no deployed application bytes.

## Published: Visible optional service and location — November 5, 2026 Eastern

Sean approved publication in this implementation thread. [PR #32](https://github.com/seanpr1/magnolia-gardens/pull/32)
merged at 10:40 Eastern with approved head
`fe44c3b3d594bca9c076bb705a64fbcaac7e686b`. The production merge revision
`df8b6810df651c106ba17f4fac62760fa09a7fc4` has the identical tree
`638d5c245ff561901eeb09358255b583f80b979f` to the tested draft.

Cloudflare deployment `e38b0ad0-6e32-491f-a531-0a9d5992c88c` and the
post-merge Site check passed. The public `/version.json` returned that exact
revision, production/main and a clean working tree. Live Chrome checks at
390px and 1440px confirmed visible optional service/location fields, phone as
the only required field in both homepage forms, working optional disclosure,
50px controls and no horizontal overflow. The 421 offline checks and draft
320/390/1440px review remain applicable. No live inquiry was submitted.

This supersedes the draft authorization status below. The before/after
measurement plan remains open: no qualification or conversion uplift is yet
established. Physical devices, Safari, screen readers and fresh provider-to-Jobber
delivery remain unverified. Prior production/rollback source:
`b973d370fe25a4fe06deec9874c2d448f20d9d26`. This documentation-only receipt
changes no public application content; a later version marker may identify
the receipt commit.

## DRAFT: Visible optional service and location — November 5, 2026 Eastern

Prepared for owner review; not authorized for merge or production publication.
Remote base: `b973d370fe25a4fe06deec9874c2d448f20d9d26` (`main`).

Both homepage quote forms now show the existing service selector and address-or-ZIP
field directly after the phone field. Each label says “optional”; the service
defaults to “Not sure yet.” Notes, name and email remain under “More details
(optional).” The hero explains that only a phone number is required and that
service and location help prepare the quote. Existing field spacing is reused.

Only homepage markup changes customer behavior. Field names, IDs, service values,
Formspree actions, source tags, shared validation/transport, submission IDs,
campaign attribution, analytics and privacy wording are retained. No Zap or
Jobber setting changes. An address or ZIP remains submitted inquiry text, not a
verified service property. `/estimate/` and service/area forms are unchanged.

### Validation and limits

`npm test` passed locally on Node 24.21.0, npm 11.19.0 and Python 3.14.5, using
the lockfile dependencies installed from the local npm cache. The new 18-case
homepage regression suite covers both forms: visible optional fields, native
phone-only validation, optional service/ZIP/full-address payloads, required phone,
invalid optional email, tracking failure, accepted/uncertain delivery focus,
one-request protection and no contact/location leakage into events or SMS URLs.
All transport is mocked; no live form, email, SMS or customer record was created.

Direct Git network access was unavailable. Current text sources were fetched
through the GitHub connection; the local build retained an older unchanged
social-preview PNG. The PR is based on the exact remote tree and changes only
the listed text files; its CI checks the complete current asset tree. See the PR
for exact-head CI and hosted visual-review results. Physical-phone, Safari,
screen-reader and fresh end-to-end provider delivery remain unverified.

### Measure after an approved release

No qualification uplift or unchanged inquiry volume is established by these
tests. The tradeoff is two more visible controls and a taller form, especially
on mobile. Retain the phone-first copy and do not make either detail required.

Compare the 28 days before and after release, reporting raw counts and waiting
longer if volume is too small (aim for at least 20 genuine homepage inquiries per
period; this is a directional review, not statistical proof). Deduplicate by the
existing intake reference; exclude spam, tests and other website forms. Read the
original submitted information, before staff follow-up fills gaps:

- Primary: inquiries containing both a specific service need and usable address
  or ZIP divided by all genuine homepage inquiries. Also report service and
  location separately; “Something else” alone does not specify the work.
- Guardrails: genuine homepage inquiries per homepage session, and existing
  `mg_form_accepted / mg_form_start`, split by hero/detailed and device where
  available. Use the same counting basis in both periods. HTTP acceptance is
  not confirmed Jobber receipt or a booking, and tracked visitors are a subset.
- Use the existing accepted-event service category as an early signal; assess
  location completeness privately in the intake records. Add no address/ZIP or
  new personal data to analytics. Record traffic-source and seasonal changes.

Success means better original detail coverage without a sustained completion-rate
decline. If completion worsens, investigate traffic/device mix and the added form
height; revert the homepage markup if the loss persists. Keep low-volume results
inconclusive. Publication still requires owner approval.

## Tri-Cities regional branding — November 1, 2026 Eastern

Use the Tennessee Tri-Cities as the regional label on general service, request and hiring pages, in social metadata and in shared footers. City pages, business address, municipal services and the actual route details retain the relevant municipality. This copy release leaves existing URLs and form behavior intact.

Production verification of PR #30 found the city name still present inside the emphasized headline on five general service pages. The follow-up changes those headings to the Tri-Cities and updates general mowing and mulch FAQs. The dedicated Kingsport page keeps its own heading.

The pull requests record the offline checks, CI results and production verification. No live lead submission is needed for the wording change.

## Approved full-name brand rollout — November 1, 2026

Sean approved the balanced Magnolia Gardens Landscaping logo and instructed
its use on the website and company designs in the same brand-refinement thread.
This replaces the earlier Kingsport wordmark decision above the historical
records below. The original flower, forest/cream palette and approved full-name
lettering are preserved; the location and divider are removed from the logo.

The shared header/footer artwork and social-sharing image use the approved
lockup. Quote and planning pages now carry the same full company logo. Intrinsic
image dimensions match the 4:1 artwork to avoid stretching or load-time movement.
Contact details, service areas, page copy, prices, forms and telemetry are unchanged.

`npm test` passed all existing offline checks locally on Node 24.22.1,
npm 11.9.0 and Python 3.12.14. No live lead or analytics test was sent.
A local Chromium download was unavailable, so no local browser matrix is claimed.
CI, hosted visual inspection and production verification are recorded in the
rollout pull request. This entry alone does not certify a production deployment.
The starting production/source revision was
`6b8db654769656fda44db33349db9da55142dff0`.

## Restore the Kingsport logo — November 1, 2026 Eastern

Restore the original “LANDSCAPING · KINGSPORT, TN” horizontal logo from revision
`6c9e7f8bfc57db505c793a207316f69ead5da055`. The shared header and footer use
the restored artwork through its content-versioned URL. The homepage headline
continues to read “Lawn care & cleanups across the Tri-Cities.” The prior
production revision was `04a1759bea03273f3f29d4b9f51a98fac563047a`.
See the restoration pull request for test results and production verification.

## Website logo: Tri-Cities, TN — October 31, 2026 Eastern

[PR #27 and production verification receipt](https://github.com/seanpr1/magnolia-gardens/pull/27).
The shared horizontal logo reads “LANDSCAPING · TRI-CITIES, TN.” Its existing
asset path, flower, wordmark, colors, baseline and dimensions are retained.
The build adds a content hash to the logo URL; all 21 references across 12 pages
resolve to `/assets/logo-horizontal.svg?v=c49f7dd81889`.

`npm test` and `git diff --check` passed. Local Chrome rendered the revised logo
in the homepage header at 320, 390 and 1440px without overflow; the footer used
the same SVG. The enlarged artwork and header screenshots were visually checked.
The preceding production revision was `6c9e7f8bfc57db505c793a207316f69ead5da055`.
The linked PR records the deployed revision and the results of the separate
production check. No form submission or customer outreach is part of this release.

## Published Tri-Cities homepage and flexible photo wording — October 31, 2026 Eastern — PR #25

Sean explicitly approved publication in the same Mac chat. [PR #25](https://github.com/seanpr1/magnolia-gardens/pull/25)
merged at **23:08:31 Eastern**, with expected head
`605c08a2f32cb321c45e808488aaf4f2ec31aec0`. Merge revision
**`f4a3bed66a5be55214a71cd20034246247232ad3`** has the identical file tree to the
approved, tested draft. This publication supersedes its draft status below.

Cloudflare Pages deployment **`c130f4b3-82ff-44e2-826c-7afada79b724`** succeeded.
At **23:09 Eastern**, the production `/version.json` returned that exact revision,
production/main, clean working tree and deployment URL
`https://c130f4b3.magnolia-gardens.pages.dev`. The [post-merge Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/41267957167)
also passed.

Live Chrome verification at **390px and 1440px** confirmed the Tri-Cities headline,
all three cities in the supporting paragraph, regional metadata, updated photo
wording in the FAQ/About section, quote CTA focus, phone-only requirements and
optional details. Both widths had no horizontal overflow. The cleanup page and
all three city pages returned HTTP 200 with the general photo wording at 390px,
without the former every-visit guarantee or horizontal overflow. No page errors
occurred. Desktop/mobile production screenshots were captured.

Verification allowed same-origin GET requests only; no lead was submitted.
Physical devices, Safari, screen readers and provider delivery remain unverified.
The 403 offline checks and bounded draft-browser checks below remain applicable.
This release receipt changes no public application content; a later production
marker may identify the documentation commit. The prior production revision was
`b0a99a30a63e91a69117edd4f840fb3bfcf57153`.

## DRAFT: Tri-Cities homepage and flexible photo wording — October 31, 2026 Eastern

Status: tested development branch `codex/tri-cities-copy-2026-10-31`, based on
freshly fetched `main` at `b0a99a30a63e91a69117edd4f840fb3bfcf57153`.
This follow-up is a draft for review; it has not been merged or published.

The homepage now leads with **“Lawn care & cleanups across the Tri-Cities.”**
Kingsport, Johnson City and Bristol appear together in the supporting paragraph.
The year-round search title, search/social descriptions, business description and
`llms.txt` introduction reflect the same regional service identity. City page
headings, existing service-area definitions and business location data remain
unchanged. This does not assert additional offices or a different business base.

General wording, **“We use photos to document our work,”** replaces blanket
before/after-photo and every-visit documentation promises on the homepage,
cleanup page and three city pages. Matching FAQ/Service/Offer structured data
and `llms.txt` are synchronized. Existing project photos and descriptions of
actual before/after images remain unchanged. This changes marketing copy only;
customer agreements, pricing, forms, telemetry and contact settings are unchanged.

### Actual validation

- `npm run fix:faq` and `npm test` passed: **403 counted offline checks**, including
  **76 seasonal checks**, plus deterministic build, failed-build preservation,
  publish allowlist and release identity checks. Python checks: **59 pass,
  0 warn, 0 fail**. The existing stable-metadata expectations were updated to
  the new approved regional copy; all seasonal/behavior checks remain intact.
- Local Chrome **156.0.8078.76**, via Playwright CLI: homepage at **320px, 390px
  and 1440px** showed the new heading and all three cities with no horizontal
  overflow or page errors. Quote CTA focus, phone-only requirements, optional
  details and the revised expandable FAQ passed at all three widths. Screenshots
  were visually inspected.
- Cleanup and all three city pages at **390px** rendered the general photo
  wording without the previous guarantee or horizontal overflow. Homepage with
  JavaScript disabled at **320px** retained the regional heading and evergreen
  seasonal fallback. These are eight bounded browser scenarios, not a new full
  seasonal-layout or live-delivery certification.
- `git diff --check` passed. Browser traffic was restricted to local GET requests;
  no live lead, customer message or analytics delivery was attempted. Native
  devices, Safari, screen readers and provider delivery remain unverified.

## Published automatic seasonal care — October 31, 2026 Eastern — PR #23

Sean approved the tested draft in the same Mac chat. [PR #23](https://github.com/seanpr1/magnolia-gardens/pull/23)
merged at **22:39:13 Eastern**, with the expected-head safeguard set to
`5b0ccd5f5bd4c0a166311534d24a85b2b525509e`. Merge revision
**`9847a475822f7d18d6fdfcc0986a14326da9c077`** has the identical file tree to that
approved, tested head. This publication supersedes the draft status below.

Cloudflare Pages deployment **`124d100d-1471-4b61-8fbf-cc217b72a763`** succeeded.
The live `/version.json` returned that exact merge revision, production/main,
clean working tree and deployment URL `https://124d100d.magnolia-gardens.pages.dev`.
The [post-merge Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/41266083918)
also passed. Browser access resolved the earlier HTTP-client 403 verification
limit for the production marker; it was not an application delivery failure.

Live Chrome verification confirmed the stable title, Seasonal care navigation,
Fall booking line and section, and **13 matching homepage JavaScript/CSS assets**.
At 1440px and 390px, the legacy `#fall` anchor showed the heading below fixed
navigation. Desktop section and mobile sticky CTAs focused the phone field;
optional details opened, only phone was required, the mobile menu closed, and
there was no measured horizontal overflow. Desktop/mobile live screenshots were
captured. Non-GET requests and third-party traffic were blocked, so this does not
certify live form receipt or analytics-provider delivery. No lead was submitted.

The pre-release evidence below remains applicable: 403 offline checks and the
four-season/fallback browser matrix passed. Physical phones, Safari, screen
readers and native call/SMS apps remain unverified. The existing elsewhere-on-site
before/after-photo promise remains an operational confirmation item, not a new
photo collection awaiting review. This documentation receipt changes no public
application bytes; a later production marker may identify its commit.

## DRAFT: Automatic seasonal care — October 31, 2026 Eastern

Status: tested development branch `codex/seasonal-care-2026-10-31`, based on freshly
fetched `main` at `3d3bbc6b01756f55294429159c4870c35aa000df`. This is a draft for
review, not authorization to merge or publish production. The existing local
checkout and unrelated open PR were preserved; no prior pushed seasonal branch
or open seasonal PR was found. The stopped cloud session was not resumed.

The old booking line changed with the visitor's date while the Fall section and
search description remained static, and scheduled CI intentionally failed when
they aged. This change keeps year-round original-HTML search/social metadata and
useful fallback service cards, then applies a single Eastern-time seasonal copy
configuration to the booking line and compact three-card section. The existing
`#fall` URL and `fall_section` event label stay intact. Natural service names
replace numbered options and the repeated winter list. Pressure washing and
winter aeration promotion are removed from this section. Service pages, FAQ,
JSON-LD, agreements, prices, contact configuration and form/analytics modules
are unchanged. No dependencies were added or updated.

### Actual validation

- `npm test` passed **403 counted offline checks**, including **76 seasonal
  checks**, plus deterministic build, failed-build preservation, publish allowlist
  and release identity checks. Python checks: **59 pass, 0 warn, 0 fail**.
  The new checks cover all 12 months across four fixed years, all four transitions,
  Eastern/UTC boundaries, New Year, leap day, DST and visitor timezone differences.
  December 2026 and January/February 2027 both display spring 2027.
- Local Chrome **156.0.8078.76**, automated with Playwright CLI: all four seasons
  and JavaScript-disabled fallback passed at **320px, 390px and 1440px** (15
  combinations). Verified wrapping/no horizontal overflow, service links,
  keyboard card focus, menu behavior, settled legacy-anchor visibility below
  fixed navigation, quote destination and phone-only requirements. Section
  screenshots were captured; fixed mobile CTA is hidden only in the long section
  captures to avoid overlaying the content. It remains present in the site.
  All 15 section captures were visually inspected in contact sheets. The longer
  desktop navigation label also fits at 1041px and 1100px after a narrow gap
  adjustment. Blocking the seasonal script preserves the fallback and quote focus.
- Deliberately held the seasonal script until the fallback and fonts rendered,
  then released it: **12 scenarios** (four seasons × three widths) measured **0px
  change** in the checked hero/form, section/card-grid, planning/CTA and following
  section positions/heights. This bounded layout comparison is not a field CLS
  or Lighthouse performance claim.
- Six intercepted homepage form scenarios (accepted and uncertain delivery at
  each width) passed even with analytics throwing. Each made exactly one mocked
  request; a second submit attempt did not resend. Result focus remained visible,
  `cta_jump` retained `cta_source=fall_section`, and synthetic phone data stayed
  out of events. Cleanup service-to-quote context, optional details and phone-only
  requirements also passed at 320px and 1440px. External traffic was blocked.
- `git diff --check` passed. Source FAQ and all JSON-LD blocks match the base
  byte-for-byte, so no FAQ regeneration was needed. Local toolchain: Node 24.21.0,
  npm 11.19.0, Python 3.14.5; CI uses the repository-pinned versions.

### Evidence limits and owner follow-up

This earns its maintenance cost by removing four recurring manual copy-sync
points. Conversion, ranking, qualified-inquiry and profit gains remain unproven.
Google supports JavaScript changes to titles/descriptions; stable original HTML
is a maintainability choice, not an SEO guarantee. See [Google's guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
The seasonal groups are marketing priorities, not suitability or availability
promises. Winter cards do not promote aeration/overseeding; the existing qualified
service-page guidance remains. [Tennessee Extension](https://mastergardener.tennessee.edu/chapter-10-turfgrass-management-in-tennessee/)
places cool-season seeding in late summer/early fall.

Physical iPhone/Android, Safari, screen-reader, native call/SMS handoff, provider
receipt, Meta attribution and real lead delivery were not tested. No live lead,
customer contact, Zap or Jobber change was made. Existing before/after-photo
promises elsewhere still need owner operational confirmation; they were not
expanded or silently rewritten here. Publication needs a separate decision.

A fresh `npm audit` reports one existing high-severity **development dependency**
entry for `undici` (through jsdom). The unchanged lockfile contains 8.11.2. Test
dependencies are excluded from the public build. This draft does not include an
unrelated dependency update; offline install output is not evidence of a clean
online audit.


## Published Cloudflare analytics correction — October 29, 2026 Eastern — PR #20

Sean requested resolution of the live Cloudflare analytics warning. The site loaded a manual beacon on the homepage and ten estimate, service and area pages in addition to Cloudflare's automatically injected beacon. Both used the same public token. The manual loader selected `https://cloudflareinsights.com/cdn-cgi/rum`, which failed CORS in the browser and PageSpeed Insights.

[PR #20](https://github.com/seanpr1/magnolia-gardens/pull/20) removes the eleven manual loaders and leaves automatic edge injection as the single owner. GA4, Meta, Clarity, form behavior and security headers are unchanged. The loading regression checks every rendered HTML page for duplicate source markup, models an existing edge-injected script, and verifies other providers and mocked form acceptance.

The PR merged with an expected-head safeguard for `1fb601dd96d10500f0dc7fea412eeb09a8b7c825`; merge revision **`d19d96cac15c238ef67ea671c1525d353ec4fe71`** has the identical tested file tree. Cloudflare Pages deployment **`e3019ff0-87ad-46e0-9602-662e5a1454d6`** succeeded. The production marker confirmed that exact clean main revision. The [post-merge Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/40999398942) also passed.

### Verification

- `npm test` passed all **329 counted offline checks**, plus deterministic build and failed-build preservation checks; `git diff --check` passed. Both branch and pull-request CI checks passed before merge.
- All **15 public sitemap pages, 33 JavaScript/CSS/font assets, sitemap and robots** returned HTTP 200 and matched the built release. HTML normalization removes only Cloudflare email-protection control comments and the injected beacon tag with its added newline. Every public sitemap page had exactly **one** injected beacon and no manual loader.
- A browser-local response override first proved the corrected loader. The override was then cleared. Fresh production navigation on the homepage, estimate, cleanup service and Kingsport area pages each showed one beacon, a successful same-origin `/cdn-cgi/rum` HTTP **204**, and no Cloudflare CORS error. This confirms browser-side delivery to the collector, not dashboard aggregation or advertising attribution.
- The [fresh mobile PageSpeed report at 23:49 Eastern](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/ka1qxandis?form_factor=mobile) scored **97 performance / 100 accessibility / 100 best practices / 100 SEO**. The earlier Cloudflare error is absent and best practices increased from 96 to 100. Lighthouse 13.6.0, emulated Moto G Power, slow 4G: FCP/LCP 0.9s, TBT 140ms, CLS 0, Speed Index 3.7s. This is one lab sample, not field-performance evidence.
- No live inquiry, call or message was submitted. Physical iPhone/Android keyboard, autofill, touch, native text/call handoff and screen-reader checks remain manual. The phone checklist covers layout, quote navigation and optional details, menu/gallery controls, retained service selection, and the 423-390-9954 contact destination.

This documentation-only receipt does not change application bytes; a later production marker may identify this receipt's commit. The Cloudflare warning listed as unresolved in the historical PR #19 record below is resolved by this release.

## Published October 29, 2026 Eastern — PR #19

Sean explicitly approved merging and publishing the reviewed PR in this chat. [PR #19](https://github.com/seanpr1/magnolia-gardens/pull/19) merged at **22:38:43 Eastern** with an expected-head safeguard for `9d1067d65cf8d4f051b66b5f6eda20cf4ede1ab6`. Merge revision: `a47b9bf85b58953e5d976d200335c486519fe6d3`. GitHub comparison confirms the merge has the same file tree as the approved head. This publication supersedes the pending-approval entries below.

Cloudflare Pages deployment **`76ba19c2-905e-49b5-b27e-02058eeade8f`** completed successfully at **22:39:18 Eastern**. The [production marker](https://magnoliagardenslandscaping.com/version.json) returned the exact merge revision, production/main, clean tree and [deployment 76ba19c2](https://76ba19c2.magnolia-gardens.pages.dev/). The [post-merge Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/40992889110) passed. This release-record follow-up changes documentation only; a subsequent marker may identify that documentation commit without changing application bytes.

### Release verification

- The approved application passed all **324 counted offline checks** before merge, with mocked transport and analytics. The actual merge tree was compared to that tested head and has no file differences. A fresh local build of the merge also succeeded; the post-merge CI passed the repository check workflow. No redundant local full-suite rerun is claimed for this release turn.
- All **15 public sitemap pages, 33 checked JavaScript/CSS/font assets, sitemap and robots** returned HTTP 200. The 33 assets match build bytes exactly. HTML matches after removing only Cloudflare's email-protection control comments and its injected beacon tag with its added newline. The initial strict comparison identified that hosting-added newline; the corrected narrow normalization then passed every page. No content difference was ignored.
- Live homepage inspection confirmed every first-party external head module is deferred and the expected GA4, Clarity, Meta and Cloudflare loaders are present. Loader presence is not provider-side receipt certification.
- Live quote navigation, optional details, phone-only requirement, desktop photo Close focus/Escape/trigger restoration, and measured 390px mobile menu Escape/focus restoration passed. No horizontal overflow was observed in the checked views. The cleanup page's quote link reached `/estimate/?service=cleanup` with Cleanup selected and only phone required. The deployed narrow homepage was visually inspected and captured. No live form, call or message was submitted.

### Post-release production mobile results

PageSpeed Insights: Lighthouse **13.6.0**, HeadlessChromium 153.0.8010.36, emulated Moto G Power, initial-load slow-4G simulation, normal production analytics. These are lab samples; field data was unavailable.

| Report (Eastern) | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| [22:39](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/msmvvtxzxi?form_factor=mobile) | 98 | 0.9s | 0.9s | 40ms | 0 | 3.8s |
| [22:41](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/sc8x9tvyx8?form_factor=mobile) | 98 | 0.9s | 0.9s | 70ms | 0 | 3.8s |
| [23:23](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/e0nvxrsqi8?form_factor=mobile) | 96 | 0.9s | 0.9s | 100ms | 0 | 4.7s |

Automated accessibility and SEO were 100 in all three, best practices 96. Pre-release Lighthouse 13.6 samples on the previous production were 98/97/99, FCP/LCP 1.1s, CLS 0. The new samples are consistent with a modest earlier content paint, not a demonstrated large overall speedup; median performance remains 98 and other metrics vary. Do not compare the older Lighthouse 13.5 7–8s simulated LCP directly to these as a website improvement.

**Remaining limits:** physical iPhone/Android keyboard, autofill, touch behavior, native call/SMS and VoiceOver/TalkBack are not certified. No new downstream intake delivery or provider-side analytics receipt was tested. The existing Cloudflare RUM CORS warning remains an analytics follow-up; provider/zone/Zap settings were not changed.

**Rollback:** the pre-release production revision is `454b6067e160ba0d713da9ea0dd763d5ab242298`, retained Cloudflare deployment [c894b264](https://c894b264.magnolia-gardens.pages.dev/). Restore that approved artifact or revert the PR's homepage scheduling/new analytics asset as one reviewed change if a regression requires rollback. Do not replay accepted or unknown form requests. No rollback was needed.

## October 29, 2026 Eastern — independent review and fresh hosted measurements

**PR #19 is ready for a publication decision as a bounded parser improvement. It is not the cause of the high production scores below.** The independent review found no actionable regression in the six-file application/test/documentation diff at `e9864a898d68e9ce97082a4c26d9b1d0ba0e6b15`. No application change was needed in this continuation. This update changes release evidence only; production remains unmodified.

The public markers were read in the browser: production is clean `454b6067e160ba0d713da9ea0dd763d5ab242298`, main, deployment `c894b264`; the reviewed [Cloudflare preview](https://2a158803.magnolia-gardens.pages.dev/) is clean `e9864a898d68e9ce97082a4c26d9b1d0ba0e6b15`, branch-deploy. The earlier session's network-policy/TinyFish limitations did not prevent this session's in-app browser and PageSpeed checks. The earlier evidence below is retained as history.

### Current production evidence

Three new PageSpeed Insights mobile reports used **Lighthouse 13.6.0**, HeadlessChromium 153.0.8010.36, emulated Moto G Power, initial load and slow-4G simulation, with the normal live analytics providers. These are lab samples; PageSpeed reports no available field data.

| Production report (Eastern) | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| [22:22](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/zn26c6kpwc?form_factor=mobile) | 98 | 1.1s | 1.1s | 50ms | 0 | 3.8s |
| [22:23](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/f67gaiml45?form_factor=mobile) | 97 | 1.1s | 1.1s | 120ms | 0 | 3.9s |
| [22:24](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/2ifgdr78yb?form_factor=mobile) | 99 | 1.1s | 1.1s | 110ms | 0 | 2.3s |

All three scored 100 for automated accessibility and SEO, and 96 for best practices. The 7–8s simulated LCP from Lighthouse 13.5 was **not reproduced by the current measurement tool on unchanged production**. These different-version results are not a before/after website speedup.

[Lighthouse 13.6's official release notes](https://github.com/GoogleChrome/lighthouse/releases/tag/v13.6.0) describe revised network/dependency modeling, including use of the FCP graph when text LCP is painted in the same frame, and simulated LCP fixes. This is a plausible explanation for the large difference, not a proven attribution from reprocessing the same trace. Do not assign the old delay to a specific analytics vendor on this evidence.

A [hosted candidate report](https://pagespeed.web.dev/analysis/https-2a158803-magnolia-gardens-pages-dev/gesurod5wc?form_factor=mobile), using the same Lighthouse/browser/device settings, scored 100 with FCP/LCP 0.9s, TBT 0ms, CLS 0 and Speed Index 2.2s. Two additional report URLs ([second](https://pagespeed.web.dev/analysis/https-2a158803-magnolia-gardens-pages-dev/g0r7dz3xzz?form_factor=mobile), [third](https://pagespeed.web.dev/analysis/https-2a158803-magnolia-gardens-pages-dev/evzhbkbmtd?form_factor=mobile)) show 100, FCP/LCP 1.0s, TBT 0ms, CLS 0 and Speed Index 2.2s; those last two display the same capture minute/metrics, so their independence is not established. Preview analytics are suppressed by the production-host guard, and preview SEO is 69 because indexing is blocked. These reports are not matched real-provider production comparisons or promises of a production score.

### Fresh verification and remaining scope

- A clean isolated checkout of `e9864a8` passed `npm ci --ignore-scripts --offline` and `npm test`: **324 counted checks**, plus deterministic build, failed-build preservation, publish allowlist and release identity. Node 24.21.0, npm 11.19.0, Python 3.14.5; local tool versions differ from repository pins. The existing exact-head [PR Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/40984434084) was independently read back as successful.
- Hosted preview interaction checks at measured 390px and 320px widths confirmed readable layouts without horizontal overflow, quote navigation, phone-only required fields and optional details. The phone field retains `type=tel`, `inputmode=tel` and `autocomplete=tel`. Menu Escape restores focus; a section link closes the menu and reaches a visible section heading. The photo viewer focuses Close, wraps reverse Tab to Next, responds to ArrowRight, and restores the trigger after Escape. Screenshots were visually inspected. These checks used browser mouse/keyboard input at narrow widths, not physical touch devices.
- No hosted form was submitted. The 324 offline tests use mocked transport/analytics. The initial implementation's 72 intercepted mobile interaction checks remain separately attributed to that session.
- The live Cloudflare RUM CORS console error remains observable. The first current production report lists both the source beacon and an additional versioned beacon. This is an analytics investigation lead, not a demonstrated cause of the historical LCP value; provider/zone configuration was not changed.
- Physical iPhone/Android keyboard, autofill, native call/SMS destinations and VoiceOver/TalkBack remain owner/device checks. Provider-side analytics receipt and a new downstream intake delivery are not certified by this work.

**Release disposition:** retain the parser improvement for its demonstrated removal of synchronous HTML dependencies, with analytics/intake contracts preserved. A matched real-provider candidate speedup is unproven; it is not needed to claim that the existing live site now receives good current lab scores. The review and available verification are complete. A merge/production release still requires Sean's separate approval under AGENTS.md and the established PR #19 scope. If approved, recheck the branch and production identity, merge the approved head, verify the deployed marker and critical behaviors, and repeat production mobile measurements. Preserve the `454b606`/`c894b264` rollback baseline. No live lead, customer message, provider/Zap change, merge or production deployment occurred.

## October 29, 2026 Pacific — homepage parser correction, PR #19 (unpublished)

[PR #19](https://github.com/seanpr1/magnolia-gardens/pull/19) contains application revision `0020729f4eec30e094e8e8772e0aa9eeb56b9b5f`, based on clean main `454b6067e160ba0d713da9ea0dd763d5ab242298`. Subsequent commits in this PR document the same application. This is a review candidate, **not a demonstrated resolution of production's 7–8-second LCP**. No production merge or publication occurred. PR #18 remains released; its three font preloads and `font-display: optional` are unchanged. Historical PR #15 is untouched; its modal stacking fix is already in main.

### Diagnosis and targeted change

Five synchronous head modules stopped HTML parsing before `p.hero-sub`: configuration, campaign context, diagnostics, metrics and form core. Local Lighthouse identified these as render-blocking, alongside the stylesheets. A controlled Chromium experiment held only `form-core.js` for three seconds: 500ms into navigation, baseline had neither parsed the hero paragraph nor painted content; the candidate had parsed the paragraph and painted at 224ms. This isolates a real parser dependency. It does **not** establish that it accounts for the entire production delay.

The homepage now uses ordered `defer`: configuration → original campaign capture → analytics startup → diagnostics → metrics → form core → navigation → homepage adapter. `assets/home-analytics.js` contains the existing production-host guard and all four provider loaders. GA4 configuration queues before its download; Clarity and Meta retain their queues and IDs; Meta still queues exactly one initialization and PageView. No user-interaction gate, arbitrary analytics delay, user-agent/Lighthouse detection or analytics removal was added. Navigation's initializer still has its shared form helper available. Other page families retain their existing loading behavior.

Transport, terminal delivery states, forms, optional details, service context, original landing attribution, fixed telemetry labels, privacy notices, URLs, prices, promises, artwork and font settings are unchanged. The new loading contracts reject blocking head scripts, missing dependency startup, lost campaign values, changed production provider startup, off-production tracking, or loss of mocked acceptance/acceptance-event privacy. Tests mock transport and providers; they send no real lead.

### Controlled measurements

Collected October 30, 2026 UTC (October 29 Pacific), using Chromium 154.0.8037.57. Baseline is the rendered clean `454b606` tree; candidate application is `0020729`. Cold contexts/cache reset, same machine, no concurrent browser tests, interleaved baseline/candidate ordering. **All measurements here are local lab emulation, not hosted preview, production, field data or physical phones.**

Lighthouse **13.5.0**, default simulated mobile Moto G Power (412×823, DPR 1.75), slow 4G (150ms RTT, 1638.4Kbps, CPU ×4). Final comparable runs used loopback HTTP/1.1 with gzip for HTML/JS/CSS, closer to hosting compression; this still omits CDN/TLS/HTTP2 and real provider work. Production-host guards correctly suppress analytics on these local runs.

| Local compressed run | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| Baseline 1 | 95 | 1.253s | 2.940s | 1ms | 0 | 1.253s |
| Baseline 2 | 94 | 1.247s | 3.081s | 73ms | 0 | 1.247s |
| Baseline 3 | 94 | 1.250s | 3.080s | 0ms | 0 | 1.250s |
| Candidate 1 | 94 | 1.059s | 3.014s | 8ms | 0 | 1.059s |
| Candidate 2 | 95 | 1.056s | 3.008s | 59ms | 0 | 1.056s |
| Candidate 3 | 94 | 1.054s | 3.081s | 78ms | 0 | 1.196s |

Median first paint improves about 194ms (16%); median performance remains 94. **There is no material Lighthouse LCP improvement established** (3.080s → 3.014s). The identified LCP remains the hero paragraph. Preliminary uncompressed HTTP/1.0 runs of the baseline and in-progress candidate likewise showed no material LCP gain: baseline scores 86/88/88 with LCP 3.756/3.769/3.758s; candidate 89/87/87 with 3.753/4.054/3.758s. They are retained as diagnostic evidence, not compared to gzip or production as equivalent conditions.

A separate **Chromium CDP applied-throttling** comparison used 390×844, fresh contexts/cache disabled, 150ms latency, 204800 bytes/s download, 84375 bytes/s upload, CPU ×4, the same uncompressed local first-party server, and a two-mode analytics test. The production-like mode enables the normal production guard in test memory only and intercepts all four external loaders with one fixed 150ms main-thread task each. All four mock provider scripts executed on every enabled run; no provider call left the browser. This represents loader/queue ordering plus controlled contention, **not the full real GA4/Meta/Clarity/Cloudflare runtimes or their network behavior**. Preview mode performs zero provider requests. Its results cannot be numerically compared with Lighthouse's simulated timing.

| CDP local mode | LCP, runs 1 / 2 / 3 | Median | CLS, all runs |
|---|---|---:|---:|
| Baseline, preview guard | 1.928 / 1.932 / 1.928s | 1.928s | 0 |
| Candidate, preview guard | 1.588 / 1.740 / 1.752s | 1.740s | 0 |
| Baseline, four mocked providers | 1.964 / 1.924 / 1.944s | 1.944s | 0 |
| Candidate, four mocked providers | 1.724 / 1.572 / 1.764s | 1.724s | 0 |

Every CDP run identified `p.hero-sub` and painted it at FCP. The mock-provider median improves 220ms (11%). These runs support removing the parser dependency with analytics retained; they do not reproduce the 7–8s production LCP or prove a real-provider speed gain. Facebook/GTM/Clarity work and the reported Cloudflare RUM CORS error remain unproven contributors; no provider or zone configuration was changed.

### Intake, mobile interaction and preview evidence

- Baseline `npm test`: 316 counted checks plus deterministic build, failure-preservation, publish-allowlist and release-identity checks. Candidate: **324 counted checks**, including eight added startup contracts, plus the same build/publish checks. Node 24.19.0, npm 11.9.0, Python 3.12.14 locally; npm/Python differ from repository pins. No lockfile/dependency changes. Pinned-toolchain GitHub checks remain the exact-head validation source.
- **72 intercepted Chromium interaction checks**: 36 each at actual 320×844 and 390×844 browser viewports. Keyboard CTA focuses the phone; touch CTA focuses the form heading without forcing a keyboard. Empty/malformed phones do not send. Phone-only and expanded homepage requests reach mocked acceptance. Cleanup links preselect Cleanup on the estimate page. First-touch campaign data survives internal navigation and later UTM links. The estimate's mocked network failure displays uncertain-delivery recovery; neither accepted nor unknown submissions automatically resend. Fixed events omit the entered phone.
- Menu opens from keyboard, Escape returns focus, and section links close it and scroll correctly. Photo viewer focuses Close, wraps Tab/Shift+Tab, changes image with ArrowRight, closes on Escape and restores trigger focus. No horizontal overflow on checked home, expanded form, cleanup, estimate, viewer or result states. No page errors in either viewport. Narrow homepage/quote/recovery screenshots were captured for visual review. These are browser interactions, not native-device accessibility certification.
- Initial application preview: [Cloudflare d5718bc3](https://d5718bc3.magnolia-gardens.pages.dev/), deployment `d5718bc3-de77-4ab9-a51b-2d92c0d99f09`; Netlify `6ae3ede661f161dad1a6e827`. Both public `/version.json` markers returned exact clean application revision `0020729`, with preview contexts. Read-only extraction confirmed homepage/estimate/cleanup content, production canonicals and the cleanup-to-estimate service URL. Extraction is **not** byte/hash verification or hosted mobile interaction testing.
- Documentation commits advance the PR preview revision without changing application bytes. The final exact PR-head SHA, current check conclusions and matching public preview markers are recorded in [PR #19](https://github.com/seanpr1/magnolia-gardens/pull/19) after the final push. Do not substitute the initial preview marker above for a later head.

### Uncertainty, release gate and rollback

A fresh read-only connected fetch confirmed production revision `454b6067e160ba0d713da9ea0dd763d5ab242298`, clean production/main at [c894b264](https://c894b264.magnolia-gardens.pages.dev/). The measurement shell's production request received an explicit network-policy 403; the hosted interactive-browser attempt could not start because its TinyFish wallet was out of credit. The connected read-only extractor can retrieve markers/content, but cannot supply the needed controlled performance trace or interactive mobile viewport. No workaround bypassed that policy. GitHub and package access worked after enabling the shell's required socket permissions. No automatic approval rejection blocked implementation.

**Still required before claiming production correction:** a current, comparable real-provider production trace and at least three matched hosted/production-like candidate runs, with live-provider analytics behavior visible and CLS checked. Reconcile request discovery, rendering and long tasks against the baseline before assigning the remaining 7–8s delay to a provider. Successful preview scores and mocked provider work are not production proof. This PR can be reviewed for the bounded parser improvement; it is not a recommendation to publish on the strength of these local LCP results.

Sean's separate publication approval is required for any new merge/deployment; the PR #18 approval does not apply. If later approved, recheck current production's marker and retain its existing deployment artifact before release, then verify exact deployed revision, critical assets/pages and three production mobile runs. Roll back this candidate by reverting its homepage loading change and removing `home-analytics.js` in one reviewed revert, or restore the retained approved hosting artifact under separate authorization. No endpoint/backend migration is involved. Restoring an older artifact does not require replaying submissions. Do not re-enable/replay accepted or unknown requests.

**Sean's phone checklist:** on an iPhone and an Android, check tel keyboard and autofill; optional details and correction after validation; touch quote CTA/menu/photo viewer; native call/SMS destinations without sending a message; zoom, VoiceOver/TalkBack and external-keyboard focus/Escape. Do not submit a live test without separate authorization. Provider-side analytics receipt and any new Formspree-to-downstream receipt are not certified by mocks. No live lead, customer message, production Zap/provider configuration change, new secret, merge or production deployment was performed.


## Published October 29, 2026: PR #18 font stability correction

Sean explicitly approved merging the reviewed `298ba37142e778daad7b117606c60439b039cd94` revision and publishing it after the separate release review. [PR #18](https://github.com/seanpr1/magnolia-gardens/pull/18) merged at **17:56:06 Eastern** as `b8942cea8291b3c90352febbde56be5df1745161`. This publication supersedes the pending-approval status in the earlier October 29 entry below.

- Production: [magnoliagardenslandscaping.com](https://magnoliagardenslandscaping.com/), Cloudflare deployment [9dbd6a40](https://9dbd6a40.magnolia-gardens.pages.dev), full deployment ID `9dbd6a40-c95a-4c75-bd1c-ae16ec404e2a`. Cloudflare completed successfully at 17:56:49 Eastern. The public marker returned the exact merge revision, production/main, clean source, and this deployment URL. The marker has `Cache-Control: no-store`.
- Rollback target immediately before this release: revision `b17c3f588550270723346505294fbda15649d6ef`, existing Cloudflare deployment [0dc6c8fc](https://0dc6c8fc.magnolia-gardens.pages.dev). This is PR #17's application with documentation updates. No rollback was performed.
- Fresh `npm test` on the actual merge passed all **316 counted checks**, plus deterministic rendering, failed-build preservation, publication allowlist and release identity checks. [Post-merge GitHub Site check](https://github.com/seanpr1/magnolia-gardens/actions/runs/40961880077) also passed. Transport and analytics tests were mocked; no live test lead or customer message was sent.
- Public checks completed at 17:58:39 Eastern: all **15 sitemap pages, 32 scripts/styles/font assets, sitemap and robots** returned HTTP 200 and matched the merged build after normalizing Cloudflare's email-protection control comments. All pages retained their expected production canonical, one H1, and no noindex directive. The 32 assets include all 13 self-hosted font files.
- Hosted production interaction checks passed at the available 1363px viewport: quote CTA focuses the phone field; phone remains the only required input; homepage and estimate optional details expand; cleanup links reach the estimate with Cleanup selected; section navigation scrolls to the intended section; the work-photo dialog focuses Close, closes with Escape and restores focus; no horizontal overflow was observed on checked views.
- GA4, Clarity and Meta script loaders initialize. The form, navigation, campaign and analytics application files are unchanged by this release. Loader checks do not certify provider-side analytics receipt or downstream Jobber delivery.

### Repeated production mobile measurements

These are independent PageSpeed Insights/Lighthouse 13.5 slow-4G, emulated Moto G Power, initial-load lab samples captured after the new production marker was verified. They are not field data or physical-phone interaction tests.

| Report (Eastern) | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| [17:57 run](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/gzhz6inywu?form_factor=mobile) | 70 | 1.7 s | 8.0 s | 150 ms | 0 | 4.8 s |
| [17:58 run](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/gr0aejuvgg?form_factor=mobile) | 69 | 1.7 s | 7.2 s | 250 ms | 0 | 4.0 s |
| [17:59 run](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/gr8vayoeof?form_factor=mobile) | 65 | 1.7 s | 7.7 s | 350 ms | 0 | 3.9 s |

All three scored 100 for automated accessibility and SEO, and 96 for best practices. **The observed 0.121 font-related shift did not recur: CLS was zero in all three production samples.** Slow first visits may retain the system fallback font. Overall loading performance is still unresolved; these results do not support claiming the preview's 95–97 scores on production.

The third report identified the hero description paragraph as the LCP element and reported render delay. It also measured main-thread work from Facebook, Google Tag Manager and Clarity; their presence is a follow-up investigation lead, not proof of a single cause. Its console diagnostic reports a Cloudflare Insights RUM request blocked by CORS. No analytics configuration or script scheduling was changed in this release. Investigate render delay and measurement overhead separately while preserving intake independence and conversion attribution.

**Remaining verification:** interactive 320/390px checks; physical iPhone/Android keyboard, autofill, menu and native call/SMS behavior; assistive technology; provider-side analytics receipt and any newly authorized end-to-end intake test. No physical-device pass or new real-submission delivery proof is claimed. These limits were disclosed before publication approval. A documentation-only follow-up may advance the production marker without changing the published application.

## Published October 25, 2026 Eastern / October 26 UTC: indexing email links

Sean explicitly approved publication in this session. [PR #16](https://github.com/seanpr1/magnolia-gardens/pull/16) merged normally at `2026-10-26T00:38:49Z`, guarded against approved head `9b9af534ca3e143b90c710d3ad50b5790cb40471`. Production merge `7160d5051cbdb1b4d69c4bef2c65dcabadacbd7c` has the same Git tree as that candidate. Its GitHub check and Cloudflare deployment passed.

The public `/version.json` returned that exact merge revision, `production`, `main`, a clean working tree and deployment `https://12dee136.magnolia-gardens.pages.dev`. Fresh public fetches passed all 15 sitemap routes plus the legacy hiring URL: real content, expected canonical URLs and zero extracted email-helper links. Rendered browser inspection confirmed the original direct email destinations on all affected page families, with no Cloudflare email-helper anchors, encoded-email elements or decoder script. The legacy hiring route still opens the current application page. Home, quick-request, application and mulch form structures remain in place; no form, email or customer message was sent. [Production privacy-page screenshot](review/indexing-production-7160d50.jpg).

Search Console's submitted sitemap remains **Success, 15 discovered pages**. After submission, canonical `/projects/` changed from unknown to **Discovered - currently not indexed**, explicitly naming the sitemap. Retrying its individual indexing request failed again because Google's reCAPTCHA service could not connect. The canonical customer page was already indexed. Google still needs to crawl/select the projects page; no successful individual request or completed indexing is claimed. The obsolete Cloudflare helper remains intentionally absent, so no fake page, redirect or indexing-validation request was added for it.

All 308 offline checks and build/publish checks passed before approval; both candidate GitHub checks and Cloudflare/Netlify previews passed. This release-record update changes only documentation and its screenshot; application bytes remain the approved release. The dated preparation entry below is historical and superseded by this publication record. Rollback target: revision `ab2ecdc4e0e176c4d06eedf63f18c7fb722f0017`, deployment `https://1bad46b6.magnolia-gardens.pages.dev`. Existing draft PR #15 is untouched. Physical-device, assistive-technology and new downstream delivery receipt are not newly certified by these read-only checks.

## October 25, 2026: email-link indexing correction prepared

Draft only, based on current production/main `ab2ecdc4e0e176c4d06eedf63f18c7fb722f0017`; owner publication approval is still required. Search Console's single 404 is Cloudflare's `/cdn-cgi/l/email-protection` helper, discovered via the privacy page, not a missing customer-facing page. All 15 sitemap routes load with matching canonicals. Seventeen static email links on 14 HTML pages now have Cloudflare's targeted `email_off` comments; original markup/scripts, forms, routes and contact values are unchanged. This reduces obfuscation for the existing public email links without changing zone-wide settings.

`npm test` passed all 308 counted checks plus build/publish/failure-preservation checks on Node 24.21.0, npm 11.19.0 and Python 3.14.5; dependencies unchanged and zero live submissions. Production-edge verification remains pending. The verified sitemap was successfully submitted and processed in Search Console (15 discovered pages); the canonical customer page is already indexed. The canonical projects URL was unknown to Google, and its individual request failed because Google's reCAPTCHA service could not connect. See [the indexing review](INDEXING-REVIEW-2026-10-25.md) for exact excluded URLs, source/live evidence, the successful sitemap submission, failed individual indexing request and release steps. Both GitHub checks and Cloudflare/Netlify previews passed for application revision `f7dc22ba234971166a866703a759315f1d5ddd8c`; the Cloudflare marker and home/privacy/application contents were checked. This follow-up is documentation only. Rollback baseline: `ab2ecdc4e0e176c4d06eedf63f18c7fb722f0017`, deployment `https://1bad46b6.magnolia-gardens.pages.dev`. Existing PR #15 remains separate.

## Published October 20, 2026: experienced working crew-leader application

With the owner's confirmed compensation, schedule and explicit publication approval, [PR #14](https://github.com/seanpr1/magnolia-gardens/pull/14) merged normally at `2026-10-20T20:55:01Z`. The merge was guarded against approved head `93988bab2f504cf6ccc5471f1bc88fd8c4b82205`; the production merge is `fc6ee0054f236a1ea492b910315312658b318344`, tree `034cef8255013345ec1bd7d07b9fb8c5258cafca`. Both GitHub checks and the Cloudflare/Netlify previews passed before merge. Fresh local `npm test` passed all existing 295 counted checks, 13 application scenarios and build/publish checks, with zero live submissions or analytics requests.

The production `/version.json` returned the merge revision above, `production`, `main`, a clean working tree and deployment `https://8db6af54.magnolia-gardens.pages.dev`. Live browser review confirmed the crew-leader link preselects the role, displays the three experience questions and advertises the approved "$15–$30 per hour, based on experience, plus bonus" and "Part-time seasonal" terms. The separate general crew option and contact alternatives remain available. No live application was submitted; fresh downstream mailbox receipt, mobile-viewport, physical-device and assistive-technology checks remain unverified.

The pre-release rollback target is revision `e1e0dbeef97a59a018888ae365a15b3df41e8066`, verified on production before merge at `https://b699d9a5.magnolia-gardens.pages.dev`. This follow-up entry is documentation only; `docs/` is excluded from the public build. The preparation and approval entries below are historical snapshots, superseded by this publication record.

## October 20, 2026: crew-leader terms and publication authorized

Sean confirmed the crew-leader offer as "$15–$30/hour plus bonus" and "Part-time seasonal" and authorized publication and the prepared recruiting follow-ups after those terms were confirmed. The leader brief now states "$15–$30 per hour, based on experience, plus bonus" and "Part-time seasonal." No weekly-hour guarantee, exact employment dates, bonus formula or other employment commitment has been added. The general crew path and its existing terms remain available.

The application regression checks now also assert the approved leader terms. This entry records the approved release candidate; production revision and hosted verification will be recorded after deployment. The October 20 draft entry below is the earlier preparation snapshot, superseded by this authorization and the confirmed terms.

## October 20, 2026: crew-leader recruiting draft

Prepared from main `e1e0dbeef97a59a018888ae365a15b3df41e8066`. This is a draft for owner review, not a production release or approval of employment terms.

The existing `/apply/` page now describes the working crew-leader priority: independently running bed, mulch and cleanup projects, guiding helpers, communicating with customers and the owner, and checking workmanship. The general crew opportunity remains available with its existing $15-$30/hour plus bonus and part-time/seasonal wording. Leader pay and schedule are explicitly left for discussion and agreement; no new wage, guaranteed hours, benefits or employment duration are promised. The shared early-start question now asks about availability without assigning the general crew's former typical 7am start to the new leader role.

Role selection separates applications. `/apply/?role=crew-leader` and `/apply/?role=crew-member` preselect only recognized values. Leaders answer three brief experience questions; switching to general crew disables and excludes those answers from delivery while retaining them locally if the applicant switches back. Leader submissions have a distinct subject. Existing contact alternatives, optional resume/references, email fallback, Formspree destination and delivery safeguards remain. Referral-source options include the existing recruiting channels. No applicant information is added to analytics or this repository.

Fresh `npm ci --ignore-scripts` and `npm test` passed on Node 24.19.0, npm 11.9.0 and Python 3.12.14 (npm/Python differ from documented pins). The existing 295 counted checks pass, alongside 13 new application scenarios and deterministic build/publish checks. Application scenarios cover both roles, missing experience answers, hidden-field exclusion, role restoration, invalid role parameters, phone-only/email-only input, repeated days, validation focus, provider rejection, uncertain/redirected responses, interrupted transport, duplicate submits and no-JavaScript fallback markup. All transport is mocked; zero live applications or analytics events were sent.

Hosted visual review and pinned-toolchain CI are recorded with the draft PR when available. Physical-device, assistive-technology and new end-to-end mailbox receipt remain unverified. Publication requires the owner's decision on the leader opportunity and a separately authorized release. Recruiting-provider listings and outreach messages are unchanged by this website draft.

## Published October 19, 2026 Eastern / October 20 UTC: corrected photos and completed website follow-through

Sean explicitly approved publication. [PR #13](https://github.com/seanpr1/magnolia-gardens/pull/13) merged normally into `main` at `2026-10-20T00:20:17Z` (October 19, 8:20:17 PM Eastern), guarded against the approved head `cb67e006d7d67cf3cc39eb4b363071f7c1dbc215`. The resulting merge is `387e1346dadc2ab9431c1ea19933aeb58db2e285`; its source tree matches the approved candidate. PR #11 and PR #5 also became closed/merged at `00:20:19Z`, with their work and ancestry included through `8df238370717dace7fe4020b8f8a96f704cbd957`. They require no separate application or release.

Cloudflare Pages and the GitHub Site check succeeded for the merge revision. The live site's `/version.json` reported `387e1346dadc2ab9431c1ea19933aeb58db2e285`, context `production`, branch `main`, a clean working tree and deployment [172e9b2a](https://172e9b2a.magnolia-gardens.pages.dev/). This establishes publication of the approved application.

Production review confirmed that the homepage feature and all three gallery AVIFs loaded. The lightbox loaded the stone photograph's 1080w source, ArrowRight changed the photograph and caption, and Escape restored focus to the correct gallery button. The projects page displayed four finished-work captions with the rejected comparison absent. [Production gallery screenshot](review/gallery-production-387e134.jpg).

Live route checks also confirmed the mulch page's A121 1200w AVIF feature and woodland-bed captions “During preparation” / “Completed mulch finish”; the returning-customer page's account-wide Client Hub link; and the quick-request page's required telephone field, expected North American phone pattern and Formspree action. Those three routes had no horizontal overflow at the available browser viewport. No form was submitted and no portal sign-in was opened.

The dated entries below remain preparation and verification snapshots; their unreleased or separate-draft status is superseded by this publication record. New mobile-viewport and narrow-screen result-state visuals, physical iPhone/Android and assistive-technology behavior, and complete downstream lead delivery remain unverified. The ensuing release-record/screenshot commit is documentation only: `docs/` is excluded from the public build, and application files are unchanged. Before this documentation commit, the repository-required `npm test` again passed all 295 counted checks plus deterministic build/publish and release-identity checks, with zero live form or analytics requests.

## October 19, 2026: owner-corrected photographs and completed draft integration

The owner confirmed that the A29/A50 comparison depicts different properties and rejected the finished view as a showcase. This continuation removes the comparison and all six superseded project derivatives. It replaces the homepage's older feature, gallery and owner images with five visually reviewed graded photographs already present in the public collection: A121, R777, R22, R919 and A100. The projects page now presents four honestly described finished-work examples. Mulch, mowing, maintenance and cleanup pages use relevant supporting pictures; only the verified woodland-bed process pair remains, labeled preparation and completed mulch finish. [The photo selection record](PHOTO-CURATION.md) records placement, source references and reuse exclusions.

Forty-eight responsive AVIF/WebP/JPEG derivatives preserve the five selected sources' content, grade and aspect ratios. All 48 decoded at their expected dimensions and have no EXIF, ICC, XMP or comment metadata. The homepage avoids repeating its feature in the gallery; supporting images load lazily. The lightbox opens larger sources on demand, includes descriptions and retains keyboard navigation/focus restoration. Its layout reserves space for captions on short screens. The public social index/manifest no longer recommends A29/A50 and records the owner's rejection; its existing social-file URL remains intact. Other uncertain pairs receive verification notes. This does not change external posts or schedules.

The existing PR #13 continuation incorporates PR #11's confirmation/footer improvements and PR #5's delivery regressions. Original branch histories are preserved. The previous separate-draft descriptions below are dated snapshots. The October 19 local suite passed 295 counted checks (61 static, 54 pricing, 117 request/adapter, 20 contact-link and 43 shared contracts), plus deterministic build, failed-build preservation, publish-allowlist and release-identity checks. Independent isolated DOM checks covered all five image controls, full-size AVIF selection, captions, arrow navigation, Tab wrapping and Escape/focus return. No live form or analytics requests were made.

The completed application was saved to the existing draft branch as `8df238370717dace7fe4020b8f8a96f704cbd957`, preserving the original PR #13, #11 and #5 heads as parents. Its Git tree `1de1cef4998c5f98bfaee88ffdac42e06aa684e5` exactly matches the tested local tree. Both GitHub check runs and Cloudflare/Netlify previews succeeded. The immutable [Cloudflare preview](https://9b48ee59.magnolia-gardens.pages.dev/) reports that exact revision, `branch-deploy`, the continuation branch and a clean working tree in `/version.json`.

Hosted review at 1363×936 CSS pixels found no horizontal overflow on home, projects, the four changed service pages, customers or quick request. The homepage feature/gallery, enlarged stone photograph, first project and mulch feature were visually inspected. The gallery selected 480w AVIFs, the homepage feature 800w, and the larger mulch feature 1200w. All four project photographs loaded, including the stone portrait's 480w source at its capped display width. The actual hosted lightbox changed photograph/caption with ArrowRight and restored the correct gallery button's focus on Escape. The public customer portal link was inspected without opening its sign-in flow. No form was submitted. Screenshots of the reviewed gallery and project page are retained in `docs/review/` and excluded from the published build.

This session could not perform a new mobile-viewport browser check: the available browser has no viewport-setting API, its zoom shortcut did not change the viewport, and loading a local responsive test wrapper was rejected by browser URL policy. No alternative local-file route was attempted. Responsive source rules and image dimensions were reviewed, but that is not a mobile rendering or physical-device pass. Narrow-screen result-state visuals, physical iPhone/Android/assistive-technology use and full downstream lead delivery remain unverified. The completed draft still requires the production-release decision; these records do not claim publication. Runtime: Node 24.19.0, npm 11.9.0 and Python 3.12.14; npm/Python differ from the documented pins. Production automation/tracking settings, prices and customer agreements are unchanged.

## October 19, 2026: prior drafts integrated into the website continuation

The `codex/website-followthrough-2026-10-18` branch now incorporates the PR #11 head `dbdc9c18169522004ae932364c69439ed4554f26` and PR #5 head `f684f8999bfcd222ca70ae8968ba9b51f12192b4` through normal merges that preserve their histories. The PR #11 merge is `9b79c78db1f2a97ba2f136ac347c4d21bfe66631`. Application and test changes merged automatically; additive release-record conflicts retain both histories. Current phone-only transport, validation and privacy wording remain alongside the response guidance, footer contrast/contact links and additional deadline/late-response protections.

Fresh local `npm test` passed before each integration commit: 286 counted checks after PR #11 and 295 after both drafts (61 static, 54 pricing, 117 request/adapter, 20 service/device contact and 43 shared contracts), plus deterministic build, failed-build preservation, publish-allowlist and release-identity checks. `git diff --check` passed. The locked dependencies were installed with scripts disabled. Runtime: Node 24.19.0, npm 11.9.0 and Python 3.12.14; npm/Python differ from the documented pins. Tests used mocks and made zero live form or analytics requests.

This is local source integration, with no remote push, PR merge into main or production deployment. The requested photo correction and refreshed narrow/wide preview verification follow this integration. The dated draft entries below retain their original observations and limits; their separate-branch or unmerged status describes those earlier snapshots, not the combined local branch. No historical photo, hosted-preview, physical-device or delivery assertion is newly verified by these merges.

## October 19, 2026 UTC: coordinated website follow-through draft

This combined draft addresses phone validation, current routing/privacy wording, seasonal service copy, service-specific contact links, project proof and existing-customer access. It starts from the exact tree of main `0f68f0fa921fe4700ad43f5c686a233d3ec90855`. The existing PR #5 regression and PR #11 confirmation/footer drafts remain separate and unmerged. No production deployment, customer message, live lead submission or account-setting change is part of this draft.

The privacy notice now explains the observed Meta automatic browser matching setting. Short notices no longer imply that missing email prevents all contact matching. This changes disclosure, not sharing configuration or consent handling; phone-only still bypasses the separate server-side inquiry event. The current published v4 normalizer was independently read and matches the new frontend phone rule. Ordinary v4 downstream intake has not yet been observed; the completed isolated component/repeat test is not a full live-form acceptance test.

Historical photo selection, superseded October 19: this draft incorrectly described A29/A50 as a genuine cleanup before/after. Sean subsequently confirmed that the photographs depict different properties and rejected the finished view as a showcase. The continuation removes that comparison and replaces the project selection; see [the current photo record](PHOTO-CURATION.md). The earlier six 400/800-pixel derivatives and their 175,781-byte default total describe the superseded draft, not the corrected candidate. `/customers/` uses the account-wide Client Hub link verified in Jobber's Share login page and provides phone/text help for customers without email. Both new pages retain landing campaign context using the existing helper; no additional tracking service is introduced. Private source-photo mapping and exclusions remain in the private operations record.

The integrated suite passed 286 counted checks: 61 static, 54 pricing, 116 request/adapter, 20 service/device contact and 35 shared contracts, plus deterministic build/publish checks, with no live requests. Runtime: Node 24.21.0, npm 11.19.0, Python 3.14.5 and existing locked jsdom 30.1.1. The documented pinned CI toolchain and hosted narrow/wide visual review remain to verify. Local HTTP preview binding was denied by the sandbox; no bypass was attempted. Physical iPhone/Android, assistive-technology and downstream delivery evidence remain separate gates.

Current production PageSpeed mobile baselines are 60 performance / 9.9-second LCP for the homepage and 69 / 7.0 seconds for quick request under simulated slow 4G. Both report zero layout shift and no field data. These results describe the existing live site, not this draft, and do not prove a performance gain. The separate performance continuation owns parser-blocking scripts, image delivery and hosted before/after checks. Publication still requires an authorized release and revision verification.

Hosted follow-up: both GitHub check runs and Cloudflare preview deployment succeeded for exact application revision `4304d1777c7944131ff7f9aca0cdc00505c93851`. The immutable [preview](https://4c55c7a8.magnolia-gardens.pages.dev/) `/version.json` matched that revision with clean branch-deploy metadata. Home, quick request, cleanup, privacy, projects and customers had no horizontal overflow at 390 and 1440 pixels. Project photos loaded from responsive sources; mobile/desktop project views and the mobile customer page were visually inspected. Current contact-matching notices, service-specific cleanup SMS URLs and generic portal destination were checked without submitting a form, opening a composer or sending a sign-in message. This resolves the blocked local preview for these non-submission checks; physical devices and mocked accepted/uncertain result states remain separate. PR #11's changed result states were not part of this preview. This follow-up edits documentation only and does not change the tested application bytes.

## October 18, 2026: phone-only wording correction draft

Prepared against GitHub main `0f68f0fa921fe4700ad43f5c686a233d3ec90855`, the merged PR #12 disclosure revision. This four-file source patch is a draft and has not been published. It corrects the privacy sentence that described all no-valid-email inquiries as manual review, replaces the retired browser-mirror description in `VERIFICATION.md`, removes the obsolete mirror placeholder from `AUTHORING.md`, and records the evidence and limits of the separately completed backend repair. Form fields, transport, sharing rules, consent handling, prices and promises are unchanged by this patch. Preserve the separate draft work in PR #11 and PR #5.

The production intake automation was separately verified ON at version 4 on October 18 Eastern. Its phone-only custom action can match or create a Jobber client without email and create an unscheduled request, with duplicate checks and owner-review exceptions. Valid-email processing and Meta sharing are unchanged; the phone-only branch does not send the server-side Meta inquiry event. A fresh-client/request component test and repeat-input check passed, followed by Jobber test-record archiving. Production mapping was checked using a non-phone-only sample; the owner email test was skipped. This is not evidence of a new full website-to-Formspree-to-Jobber-to-owner-email test. See [verification evidence](VERIFICATION.md) for scope and remaining limits. Private test identifiers and downstream accounting cleanup are recorded outside this public repository.

Local `npm test` passed: deterministic build/publish checks, 55 static checks, 54 pricing combinations, 116 request/validation/delivery checks and 18 shared-form/telemetry/privacy contracts, with zero live form or analytics requests. Validation used Node 24.21.0, npm 11.19.0 and Python 3.14.5 with the existing locked dependencies; npm differs from the documented 12.1.0 pin. No dependency file changed. `git diff --check` also passed. Publication remains a separate decision; this local build does not update the live notice or establish downstream delivery, consent or legal compliance. No hosted preview, physical-device or assistive-technology check was performed for this text-only patch.

## October 19, 2026: PR #11 refreshed against current main — draft only

Reconciled this existing draft with main `0f68f0fa921fe4700ad43f5c686a233d3ec90855` after the inquiry-disclosure release. The only merge conflict was two additive headers in this release record; both histories were retained. The published disclosure, privacy-link selector and single Formspree route remain intact. No phone-validation, seasonal-copy, gallery, client-portal, advertising or automation change is included in this reconciliation.

The nine footer copyright lines also remove their 50% opacity after a separate current-site mobile accessibility audit identified insufficient contrast. They retain the shared muted text color. The two drafts were also tested together once: the PR #11 application changes and PR #5 suites passed all 252 checks plus build/publish checks with zero live requests.

Fresh `npm test` passed deterministic build/publish checks and 243 counted checks (55 static, 54 pricing, 116 adapter, 18 shared-form contracts). `git diff --check` passed. The complete local baseline tree was verified against the remote main tree `ff1fcfb68af290265ff6a950d98fd741caf2436a`; the existing locked jsdom 30.1.1 dependency installation was reused without dependency changes. Local runtime: Node 24.21.0, npm 11.19.0, Python 3.14.5. npm differs from the documented 12.1.0 pin. This is local evidence, not a new CI or hosted-preview pass.

Narrow/wide mock-transport browser verification was attempted but remains incomplete: the local preview server could not bind a loopback port under this session’s sandbox (PermissionError), and the browser could not connect. A local harness with blocked external requests and form actions was prepared, but no new visual or physical-device result is claimed. Keep this PR draft and unmerged. Explicit release authorization and deployed-revision verification remain separate gates. Tests used mocked transport and tracking; no real lead, customer message, CRM record, analytics event, integration edit or production deployment was performed.

## October 19, 2026: PR #5 refreshed against current main — draft only

Reconciled this existing draft with main `0f68f0fa921fe4700ad43f5c686a233d3ec90855` after the inquiry-disclosure release. The only merge conflict was two additive headers in this release record; both histories were retained. The published disclosure, privacy-link selector and single Formspree route remain intact. No phone-validation, seasonal-copy, gallery, client-portal, advertising or automation change is included in this reconciliation.

Fresh `npm test` passed deterministic build/publish checks and 252 counted checks (55 static, 54 pricing, 117 adapter, 26 shared-form contracts). `git diff --check` passed. The complete local baseline tree was verified against the remote main tree `ff1fcfb68af290265ff6a950d98fd741caf2436a`; the existing locked jsdom 30.1.1 dependency installation was reused without dependency changes. Local runtime: Node 24.21.0, npm 11.19.0, Python 3.14.5. npm differs from the documented 12.1.0 pin. This is local evidence, not a new CI or hosted-preview pass.

All 12 original regression cases remain reconciled in `docs/PR5-REGRESSION-COVERAGE.md`. The net change remains tests and documentation only; existing assertions reject false booking, automatic-SMS and downstream-Jobber success claims. Physical-device and live delivery verification require separate evidence. Keep this PR draft and unmerged. Explicit release authorization and deployed-revision verification remain separate gates. Tests used mocked transport and tracking; no real lead, customer message, CRM record, analytics event, integration edit or production deployment was performed.

## October 18, 2026: server-side inquiry disclosure draft

Historical preparation record: PR #12 subsequently merged as `0f68f0fa921fe4700ad43f5c686a233d3ec90855`. Its draft-only wording below describes preparation, not current merge status. Its manual phone-only routing description predates the later version 4 backend repair above.

Prepared against current main and production revision `3c4fc9bb57dbde53a62754a6cdc8c117ae78fe76`. This is a source draft, not a production release or a change to data sharing. It adds a plain-language contact-sharing notice to the two homepage forms, quick-request page and shared service/area form, and a dedicated privacy section explaining the server-side Meta inquiry event and the limits of browser cookie blocking. It removes the quick-request page's conflicting promise that a phone number is used only for follow-up. Prices, form fields, endpoints, transport, analytics configuration and private automation behavior are unchanged.

The description follows the October 17 verified intake configuration: a valid email is required for the automatic path, while no-valid-email requests go to owner review without a server-side inquiry event. This does not claim that browser tracking is disabled for those visitors. The paused payment-event feed is not described as active. Updating notice text does not implement consent, opt-out handling or test exclusions, and does not certify compliance. Any choice to pause, gate or expand inquiry sharing requires its own reviewed implementation.

Before publication, recheck the actual published Meta field mappings and eligibility against this notice and obtain Sean's decision on this exact wording and continued sharing. Browser connection failures prevented a fresh authenticated Zapier inspection during preparation. The in-app browser supported local narrow/wide layout checks; their results are recorded below. The source patch must remain unpublished until these gates are resolved. Preserve unrelated draft PR #11 and reconcile changes against fresh main before merging.

Local browser checks at 390 and 1440 pixels covered the homepage, quick request, representative shared service form and privacy page. All eight page/width combinations had no horizontal overflow; the expected notices and privacy target were present. Desktop homepage and mobile quick-request screenshots were visually inspected. No form was submitted. These are local layout checks, not physical-device, assistive-technology, hosted-deployment or downstream delivery proof. A clean temporary checkout with the exact six-file patch passed npm test: deterministic build/publish checks, 55 static checks, 54 pricing combinations, 116 request/validation/delivery checks and 18 form/telemetry/privacy contracts. The older in-flight local run used the pre-update exact privacy-link selector and failed there; the fragment-compatible selector is included in the passing patch. Node 24.21.0, npm 11.19.0 and Python 3.14.5 were used; npm differs from the documented 12.1.0 pin. No dependency changes were made. No real form submission, customer message, new CRM record, Meta test event or production automation edit is part of this draft.

## Customer follow-through polish, draft October 17, 2026

Prepared from `main` revision `3c4fc9bb57dbde53a62754a6cdc8c117ae78fe76` for Sean's request to complete the professionalism improvements. This is an unreleased draft; merge and production publication remain a later decision.

- All 11 customer form success presentations now explain that Magnolia will review the request and contact the customer to discuss the work and next steps. They state the usual response time of 24 hours, confirmed by Sean on October 16, rather than a guaranteed deadline.
- The nine full public footers (home, five services and three areas) add direct email and the existing Facebook profile. `contact.facebookUrl` centralizes that profile for these links and the existing LocalBusiness social references.
- The public Client Hub entry remains a follow-up: no verified generic company sign-in URL was available. A customer-specific secure quote/invoice link must not be published as a portal.
- Existing same-crew, weather-notification and per-visit-photo promises were reviewed and retained for owner confirmation. This draft does not reinterpret commercial or operating commitments.

Local `npm test` passed the deterministic build/publish checks, 55 static checks, 54 pricing combinations, 116 request/validation/delivery checks and 18 shared form/telemetry/privacy contracts. `git diff --check` passed. Locked dependencies were installed with scripts disabled. Runtime was Node 24.19.0, npm 11.9.0 and Python 3.12.14; npm/Python differ from the documented CI pins. No new remote CI pass or browser/physical-device visual verification is claimed.

The draft commit and PR use skip flags to suppress automatic CI/previews. Only local offline mocks were exercised: no live form submission, automation test, customer message, integration edit, merge or production deployment was performed. After review and explicit release authorization, remove skip flags for the release workflow, inspect the homepage/quick-request/service success states and footer at narrow and wide widths using mocked transport, and verify the deployed revision and critical pages.

## Unreleased PR #5 regression reconciliation — October 18, 2026

PR #5 is reconciled with main `3c4fc9bb57dbde53a62754a6cdc8c117ae78fe76` on its existing draft branch. The merge resolves test/release-note conflicts while preserving the current Formspree-only route, submission reference, native validation, privacy and service/area tests. The net change from main is limited to two existing test suites and two documentation files. The [12-case coverage map](PR5-REGRESSION-COVERAGE.md) identifies the remaining unique protections and retires obsolete inline-estimator and browser-mirror assumptions.

Fresh local `npm test` passed deterministic build/publish checks, 55 static checks, 54 pricing combinations, 117 adapter checks and 26 shared-form contracts. Five deliberately damaged temporary rendered copies passed current-main tests and were rejected by the draft's added assertions: missing deadline cleanup, missing abort, altered fallback deadline, exposed initial result and false booking/automatic-SMS promises. Node 24.19.0, npm 11.9.0 and Python 3.12.14 were used; the npm/Python versions differ from CI pins, and no new CI or hosted-preview pass is claimed.

This remains an unmerged draft. Current public application bytes and configuration match main; there is no production release, live submission, customer message or account change in this update. Offline DOM tests do not establish physical-device behavior or actual downstream receipt. This entry supersedes the October 7 PR #5 draft note; the published release records below retain their original scope and dates.

## Website-owned intake repair, published October 13, 2026

Sean explicitly approved merge and live deployment. [PR #10](https://github.com/seanpr1/magnolia-gardens/pull/10) merged as `1db481514733ef56ab355261517423ba166ffedb` at `2026-10-13T04:20:37Z`. The public production `/assets/form-core.js` matched the approved source exactly after deployment. This verifies the repaired transport asset and the two live routes below; it is not a new whole-site deployment comparison.

Magnolia keeps its own website forms and analytics. Customer forms submit once to Formspree, which stores accepted inquiries and forwards them through its enabled server webhook to the published replacement automation. The former browser-triggered automation is disabled. The public browser webhook was removed. Form styling, optional fields, phone-only entry, original message, service/area context and privacy-safe analytics remain. JavaScript submissions include an opaque reference; native HTML forms still submit to Formspree without JavaScript. The privacy notice describes this routing.

The frontend acknowledges Formspree acceptance, not confirmed downstream Jobber delivery. The backend preserves the original inquiry in request Notes, checks the contact match and uses a bounded duplicate counter. Phone-only requests produce an owner notice. Invalid-contact records use an owner-review branch. Service property must be confirmed before quoting or scheduling; native questionnaire answers are separate from Notes.

Verification completed:
- Offline build/publish checks, 54 site checks, 54 pricing combinations, 116 request/validation/delivery checks and 18 shared form/telemetry/privacy contracts passed without live submissions.
- Site check and preview checks passed before merge.
- Two separately authorized public tests at approximately 00:24 and 00:25 Eastern on October 13 exercised the Bristol area form with full details and the cleanup service form with only a phone contact and labeled test message.
- Each produced one request with the original details in Notes, a Formspree receipt and the appropriate professional acknowledgment or owner notice. Both automation runs succeeded. The phone-only run visibly reported a Meta lead event sent.
- Both test requests were archived after record and Inbox verification. No quote, job, assessment or invoice was requested or created by these tests.

The two replacement tests matched an existing test contact; fresh-client creation on the replacement route was not separately tested. Isolated duplicate-counter and exact-contact-guard checks passed, but indefinite exactly-once delivery is not claimed. Spam reconciliation, failure-alert delivery, every live form, physical-device behavior, no-JavaScript downstream behavior and ad attribution remain outside complete verification. Account-side details and private record identifiers are retained in the private operations audit.

Recovery must coordinate the website and backend. Do not re-enable the former automation alongside the replacement or replay entire submissions after partial success without reconciling existing records, messages and events. This documentation follow-up changes no application bytes.

## Published PR #9 release, October 11, 2026

Sean authorized review, fixes, tests, commits, PR updates, merge, production publication and a narrowly scoped rollback after successful checks. This supersedes the earlier draft-only restriction for [PR #9](https://github.com/seanpr1/magnolia-gardens/pull/9).

[PR #9](https://github.com/seanpr1/magnolia-gardens/pull/9) merged through the normal merge process at `2026-10-11T13:56:52Z`, producing `712de91a4a7560d4d25ec5b39d8a5d6fa126d6e3`. No checks or protections were bypassed. Its exact final head, `055ee9bb56060478954b86d24bc06c2a27923857`, passed both GitHub Site check runs and Cloudflare/Netlify checks. Cloudflare preview deployment `8c2c59db-1ef3-4e93-9c9f-cdba6a5d9ba6` at [the immutable preview URL](https://8c2c59db.magnolia-gardens.pages.dev/) passed eight-page/39-asset GET comparisons, canonical/sitemap/exclusion/indexing checks and 52 desktop/mobile browser checks with intercepted submissions and analytics.

Cloudflare production deployment `e8ad7e04-fd08-44c3-81f1-1dd736c41acc` successfully published `dist/` at `2026-10-11T13:57:40.193896Z`; its [deployment URL](https://e8ad7e04.magnolia-gardens.pages.dev/) and the authenticated hosting record identify merged revision `712de91a4a7560d4d25ec5b39d8a5d6fa126d6e3`. The [live site's version marker](https://magnoliagardenslandscaping.com/version.json) matched with clean `main`/`production` metadata and `no-store`. Production GET checks passed eight critical pages (home, quick request, privacy, application, planner, mowing, cleanup and Kingsport), 40 referenced assets, exact built bytes after the narrowly identified Cloudflare transformations, canonical URLs, sitemap/robots and six private-file exclusions. Production has no preview `noindex` header or meta restriction. The www version marker, homepage and privacy page also passed, with apex canonical links. The merged revision's Site check and Cloudflare checks passed.

Another 52 production browser checks passed at 390px and 1440px with hosted fonts: seven page layouts, privacy/hiring links, navigation and canonicals, with zero submission attempts and external tracking blocked. Desktop homepage and mobile application/footer screenshots were visually inspected. No material regression was found and no rollback was performed. This documentation-only follow-up advances the source/version marker without changing public application bytes. The PR records its final deployed revision and deployment identity after verification; the immutable release deployment above remains the reference for the application change.

The reviewed draft was `9d7c135a2f576d338df95f60bc702a94cef6758c`. The release preserves native homepage quote links, ten-digit minimum native phone validation with normal formatting, phone-only requests and optional details. It adds `/privacy/` to the publish allowlist and sitemap, links privacy from forms and public footers, exposes the existing application through “Join our crew,” and prevents privacy clicks from counting as price-planner entry.

Independent review found remaining unsupported start-time and fixed-slot claims, a same-day promise on the 404 page and in `llms.txt`, a missing planner footer privacy link, and an unverified one-year application-retention promise. Those are corrected. Quote copy now explains scope/price review and confirmation before booking; start dates depend on availability. FAQ HTML and JSON-LD were regenerated together. Existing prices, contact information, service areas, endpoints, routing, analytics settings and shared transport code remain unchanged. A reproduced service/area result-positioning defect is also fixed: result panels now center after layout settles so their heading is not hidden behind fixed navigation.

Application retention is described without a fixed deletion deadline. The owner confirmed on October 11 that applications will be archived or deleted as appropriate. Archiving retains records. This release does not implement or verify a provider deletion schedule, consent configuration or legal compliance, and makes no claim that a published notice proves those practices.

The implementation was checked against current official provider information: [Formspree](https://formspree.io/legal/privacy-policy/), [Zapier](https://zapier.com/legal/data-privacy), [Google Workspace](https://workspace.google.com/security/), [Jobber](https://www.getjobber.com/privacy-policy/), [Intuit/QuickBooks](https://www.intuit.com/privacy/), [Google Analytics](https://policies.google.com/technologies/partner-sites), [Microsoft Clarity](https://learn.microsoft.com/en-us/clarity/setup-and-installation/privacy-disclosure), [Meta](https://www.facebook.com/privacy/policies/uso/), and [Cloudflare](https://developers.cloudflare.com/speed/observatory/rum-beacon/). The notice distinguishes the homepage/quick-request Zapier mirror from the Formspree-only service/area and application forms. Provider-side settings and downstream receipt are separate evidence scopes.

PR #8 remains separate, open and unmerged. Its overlapping native CTA and phone-validation fixes were inspected; the raw-hook diagnostic remains disabled on that branch (`url` empty, `expiresAt` zero) and is absent from this release. No diagnostic code or configuration was imported.

Current hosting was verified in the authenticated Cloudflare project: build command `npm run build`, output `dist`, empty root, production branch `main`, automatic production deployments enabled. The original PR #9 deployment `8dd80063-db89-4c81-ae32-9d25615093ba` was actually skipped. New release commits and the PR title omit skip markers to permit required CI and preview checks.

Verified rollback target: revision `613aab8533ad4c7ab106b40fb9d5bc50a6d32182`, Cloudflare deployment `63204170-1f2e-4465-902f-f3df9ae81997`, URL `https://63204170.magnolia-gardens.pages.dev/`. The public production marker matched; GET-only comparison passed seven pages and 39 assets, canonical/indexing checks, sitemap/robots and public-file exclusions. Comparisons allow only observed Cloudflare email encoding/decoder injection and one precisely matched Insights script where present.

Fresh local `npm test` passed the deterministic build/publish checks, 54 static checks, 54 pricing combinations, 88 request/adapter checks and 18 shared-form contracts, on Node 24.21.0/npm 12.1.0/Python 3.14.5. `npm run fix:faq` completed. Local intercepted Chromium checks exercised all 11 customer forms at 390px and 1440px, phone-only and full optional details, native validation and quote links without JavaScript, privacy/planner event separation, result focus, and rejection/network/timeout/throwing-tracker outcomes. Layout checks covered seven routes at 320px, 390px and 1440px. The initial broad harness recorded 669 successful assertions and five flags. Four flags were incorrect harness expectations about link count and rejection wording. A focused rerun reproduced the fifth: a desktop service-form rejection heading could sit behind fixed navigation. The shared result-positioning fix subsequently passed 128 browser assertions across all eight service/area pages at 390px and 1440px, including accepted/rejected headings below navigation, focused results, one POST and no resend. Desktop and mobile result screenshots were inspected. Native click checks used centered scrolling without forced clicks. Screenshots were inspected for mobile privacy, request, planner and recovery layouts. These local screenshots block external fonts; hosted typography is checked separately. Cloudflare preview `45aaea1b-2d8b-408b-98ce-6ba83eef556c` served revision `5a92b12a7000e970cef70ab4d2f8bf2a66afce63`; eight pages and 39 assets, canonicals, exclusions and preview indexing passed GET checks. Another 52 hosted-browser checks passed at desktop/mobile sizes with actual hosted fonts and intercepted submissions/analytics. Desktop homepage and mobile application/footer screenshots were inspected. The build reported a pre-existing high-severity advisory in test-only `source-map-js`; its lockfile is updated from 1.2.1 to 1.2.2 per [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). No dependency is added or published. A fresh locked install and the complete local suite passed after the update; npm audit reported zero vulnerabilities. The exact final revision and production results are recorded above.

Physical iPhone/Android behavior, assistive-technology use, provider analytics receipt and downstream lead/application receipt remain unverified. All browser submissions and analytics checks use mocks/interception. No live leads, applications, customer messages, test events, replays or Zap changes are part of this release.

## Published release — September 29, 2026

Sean approved publication after the Cloudflare setting fix. [PR #6](https://github.com/seanpr1/magnolia-gardens/pull/6) merged into `main` as `ac429d2c69f4864449dcb7ebd3dab53adf38b259`. Cloudflare production deployment `21d32458-2d96-4b38-a376-9166eea97faf` succeeded at `2026-09-29T23:54:28.003533Z`.

GET-only production verification passed: the clean `main`/`production` version marker matched that revision and carried `no-store`; five critical pages matched the tested build after separately excluding one observed 367-byte Cloudflare Insights script per page; all 16 referenced JS/CSS assets matched exactly. Both www routes served the release with apex canonical links. No preview `noindex` header leaked into production. Cloudflare and repository checks passed.

Physical iPhone/Android behavior, assistive technology, production analytics receipt and actual phone-only downstream receipt remain unverified. Publication does not certify those outcomes. No live test submissions, customer messages, CRM writes or Zap changes were made during the release.

The rollback artifact is deployment `cd1ce52d-e9bf-43f9-96cf-87daba0d9996`, revision `1c392f6edd8ee24ca8686a28074fcbfc03aae7fb`. Restore that existing artifact if an authorized rollback is needed; rebuilding its legacy source requires legacy build settings. No rollback was performed. Later documentation-only commits may advance the served revision; read `/version.json` and the hosting deployment for the current head. The application release verified above remains the reference for unchanged application bytes.

## Previous production baseline and draft history — September 29, 2026

The implementation coordinator inspected Cloudflare Pages metadata on September 29. The production deployment and revision below remained unchanged after the authorized build-setting update and PR #6 preview retry recorded below.

| Surface | Recorded state |
|---|---|
| Production | `https://magnoliagardenslandscaping.com/`; Cloudflare Pages project `magnolia-gardens`, production branch `main`, automatic production deploys enabled. |
| Production revision | `1c392f6edd8ee24ca8686a28074fcbfc03aae7fb` |
| Production deployment | `cd1ce52d-e9bf-43f9-96cf-87daba0d9996`, created `2026-09-20T01:42:46.648779Z` |
| Page evidence | September 29 GET checks of the homepage and `/estimate/` match that commit after excluding exactly one observed 367-byte Cloudflare Insights script appended to each page. Raw response bytes differ by that script; this comparison does not certify every deployed page. |
| Draft | [PR #6](https://github.com/seanpr1/magnolia-gardens/pull/6), branch `chatgpt/website-audit-fixes-2026-09-28`; reviewed base `c9ae1752617da9d560f5729669e5fb0fcdfb03bb`. The current head is identified by the PR and the generated preview marker below; historical source hashes are not substituted for the current deployment. |
| Netlify draft preview | `https://deploy-preview-6--heartfelt-halva-7fa350.netlify.app/`; inspect its [`/version.json`](https://deploy-preview-6--heartfelt-halva-7fa350.netlify.app/version.json) for the built commit and deployment ID. |
| Cloudflare preview retry | [PR #6 preview](https://5edf95a6.magnolia-gardens.pages.dev/), deployment `5edf95a6-c57e-4c59-82d0-231d4b8715e1`, revision `a5cffee38638a0fe5b096095d9b11724c8715fc8`. Build and deployment succeeded at `2026-09-29T23:38:43.606003Z`; served-content checks passed as recorded below. The [branch alias](https://chatgpt-website-audit-fixes.magnolia-gardens.pages.dev/) advances with later draft deployments; use its `/version.json` to identify the served revision. |
| Rollback candidate | The recorded production deployment and revision above; reverify before any release. |

## Cloudflare build settings applied — September 29, 2026

Sean explicitly authorized the build-setting fix and a PR #6-only preview retry. The coordinator applied and read back these project settings:

| Setting | Applied value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Empty (repository root) |

The existing `.nvmrc` selects Node 24.19.0. Source and runtime configuration were unchanged by this action: build image v3, compatibility date `2026-07-19`, no compatibility flags, and no configured environment variables or bindings. Previews remain enabled for all branches.

The retry log verified Node 24.19.0 and npm 12.1.0, a clean install of 37 packages, and `npm run build` producing 79 public files with the `branch-deploy` version context. Build and deployment succeeded at the time recorded above. Read-only verification confirmed the expected revision, `branch-deploy` context and clean working-tree marker, a `no-store` header on `/version.json`, five of five critical pages matching the local build exactly, and all 16 referenced JS/CSS assets matching their content hashes and local bytes. Later documentation commits trigger new previews; the version marker identifies their actual deployed revision.

These settings apply project-wide. The former production revision `1c392f6edd8ee24ca8686a28074fcbfc03aae7fb` lacks `package.json` and the new build script; do not rebuild that old revision with the new settings. At the time of the setting fix, its deployment remained unchanged. It is now the retained rollback artifact. Rebuilding that old source requires its legacy settings; restoring its deployment artifact does not rebuild it. No rollback was performed. The initial setting-fix authorization excluded publication; Sean subsequently approved the release recorded above.

The source contains contact placeholders and requires rendering. Publish only `dist/`, never the repository root. For future releases, verify a successful Cloudflare preview of the approved revision and record the checks and remaining limits below.

### Historical evidence before the setting fix

The initial read-only inspection found empty Cloudflare build command, destination directory and root directory. `wrangler.jsonc` selected only `dist/` and preserved the compatibility date. Its output guard was verified on September 29 for application revision `f3a0a2e7bda0cdd223df4d20b7f979cb9419e1ea`: Cloudflare preview `554e1cc2-3fd4-4f24-ac97-146a6df4daa1` skipped the unspecified build command and failed because `dist` did not exist. It did not publish source templates. Netlify successfully built the rendered preview. This failure predates the authorized settings above.

## Pre-release validation history

- Source validation date: September 29, 2026. Current draft commit and preview deployment ID are generated in the marker linked above; the PR records the observed deployment and check results.
- The earlier draft-only restriction was superseded by Sean's publication approval and the release recorded above. Verification limits remain explicit.
- Offline setup/check: `npm ci --ignore-scripts`, then `npm test`.
- Actual offline result: a clean clone of application revision `f3a0a2e7bda0cdd223df4d20b7f979cb9419e1ea` with fresh locked dependencies passed on Node 24.19.0/npm 12.1.0/Python 3.14: build/failed-build preservation, 51 static checks, 54 pricing combinations, 79 adapter checks, and 18 shared-form/attribution/privacy contracts. No live requests.
- Browser evidence: 278 responsive checks across five widths/five pages; then 99 input/recovery/SMS checks and 87 homepage checks on the final application revision. The final checks verify visible result focus and no sideways hero scrolling. Twenty browser transport/throwing-tracker cases and campaign navigation/storage-fallback checks also passed. Physical-device limits below remain open.
- Preview verification: Netlify deployment `6abc37ab4fce2f0007a9a1f2` served application revision `f3a0a2e7bda0cdd223df4d20b7f979cb9419e1ea` with a clean working-tree marker. Five critical pages matched the local build after excluding the identified Netlify preview-toolbar injection; all 16 referenced JS/CSS content hashes matched. Preview noindex headers and no-store version marker were verified. GitHub Actions passed. Documentation-only follow-up commits may advance the head; use the generated marker for the current deployed head.
- Live submissions, customer messages, Zap changes and production release: outside this draft implementation.
- Remaining checks: physical iPhone/Android keyboard and native call/text behavior; assistive technology; production analytics configuration/receipt; observable downstream handling of phone-only inquiries. Mocked acceptance is not live delivery proof.

## Request-form finish verified September 29, 2026

The draft now shares a restrained card treatment, native optional-details rows, clearer field boundaries and validation, consistent request buttons and neutral result typography. Shared CSS and brand tokens own the finish; no package was added. Keyboard focus remains visible; pointer-triggered results avoid an extra focus frame. The phone-only path, transport, analytics and prices are unchanged by this refinement.

`npm test` passed again: build checks, 51 static checks, 54 pricing combinations, 79 adapter checks and 18 shared-form contracts. A separate intercepted-browser pass passed 311 checks across 320, 390, 768 and 1440px widths, including native disclosures, input/invalid focus, reduced motion, forced colors and JavaScript-disabled native forms. All 16 narrow-screen accepted/uncertain results remained visible; keyboard result rings and touch result styling were checked separately. No live requests were sent. These screenshots/checks use fallback fonts because external requests are blocked; hosted typography is a separate preview visual check. Physical-device and downstream-delivery requirements above remain open.

## Identify a deployed revision

1. Read `/version.json` on the exact production or preview hostname. The build generates revision, source date, hosting context/deploy ID and local-change status from Git/hosting metadata. Local dirty builds identify themselves; they are not production evidence.
2. Match the revision and deployment ID to the hosting deployment. A green preview remains a preview.
3. Check `/`, `/estimate/`, a service quote page and required assets on that hostname. A marker alone does not establish that every critical page is correct.
4. Record the observation time separately from the source commit's date. Never hard-code a commit ID into the build script or a checked-in version marker.

The recorded production baseline predates `version.json`. For that baseline or a rollback to it, use hosting metadata and critical-page comparison; an absent marker is expected.

## Authorized release and rollback record

Before release, record the current production deployment/revision as the rollback target, the approved draft revision, checks passed and unresolved limits. After release, record the observed public version and critical-page results. If rollback is required and authorized, restore the known hosting deployment, verify its public marker/pages, and record the time and reason. Keep private submissions and credentials out of this public record.

| Verification date/time | Production revision / deploy ID | Release checks | Rollback revision / deploy ID |
|---|---|---|---|
| October 11, 2026, after `13:57:40Z` | `712de91a4a7560d4d25ec5b39d8a5d6fa126d6e3` / `e8ad7e04-fd08-44c3-81f1-1dd736c41acc` | Correct production marker; 8 pages, 40 assets, www canonicals and indexing; 52 production browser checks. Physical-device, assistive-technology and provider/downstream receipt remain unverified. | `613aab8533ad4c7ab106b40fb9d5bc50a6d32182` / `63204170-1f2e-4465-902f-f3df9ae81997` |
| September 29, 2026, after `23:54:28Z` | `ac429d2c69f4864449dcb7ebd3dab53adf38b259` / `21d32458-2d96-4b38-a376-9166eea97faf` | Correct production marker; 5 pages and 16 assets; www canonicals and indexing headers verified. Physical-device, assistive-technology, analytics receipt and actual phone-only receipt remain unverified. | `1c392f6edd8ee24ca8686a28074fcbfc03aae7fb` / `cd1ce52d-e9bf-43f9-96cf-87daba0d9996` |

## October 18, 2026: phone validation alignment draft

Prepared from remote main `0f68f0fa921fe4700ad43f5c686a233d3ec90855`. The shared browser controller and three native HTML phone fields now use the intake normalizer's North American number shape: ten digits with area/exchange prefixes from 2–9, optionally preceded by country code 1. Formatting is preserved in the submitted original. Email remains optional; request service/context, single-send terminal states, native actions and text/call recovery remain unchanged. This validates syntax, not number ownership or reachability.

The previous minimum-ten-digit rule accepted eight of the malformed/unsupported regression fixtures, including all-zero numbers, invalid exchanges, extra digits and extensions. An isolated mocked submission check reproduced that failure on unchanged main and passed on this draft. Seventeen phone cases now exercise the shared controller and all three native phone patterns, including correction after invalid input; the existing adapter and delivery tests remain intact. `npm test` passed 260 checks (55 static, 54 pricing, 116 request/adapter, 35 shared form contracts), plus deterministic build and publish checks. Node 24.21.0, npm 11.19.0 and Python 3.14.5 were used; the npm version differs from the documented 12.1.0 pin. No dependencies changed.

Draft only: no production release, live submission, customer message, downstream record creation or automation edit occurred. Physical-phone/autofill/native-validation checks and a complete real-submission-to-Jobber reconciliation remain unverified. Reconcile this small patch with existing PR #5 regression work and PR #11 presentation work before a separately authorized release; preserve their unrelated changes.

## Seasonal/contact draft — October 19, 2026 UTC

Prepared against the source tree of `main` revision `0f68f0fa921fe4700ad43f5c686a233d3ec90855`. This draft is not a production release. Five service pages now preserve their service in static text and intake links; navigation resolves marked SMS links with the shared form helper and retains a useful static fallback. Cleanup/homepage/schema/FAQ/`llms.txt` copy no longer markets an expired mid-October seeding window or presents it as the only suitable window. Area-page cleanup FAQs ask visitors to confirm scope and scheduling instead of asserting dated route availability or one-visit completion.

Seasonal factual basis: [University of Tennessee Extension lawn guidance](https://uthort.tennessee.edu/welcome-home-week-4-lawns/), reviewed October 19, 2026. Fall is generally preferred for cool-season seed, with regional and weather differences. The revised copy does not establish current Magnolia capacity or a planting recommendation for an individual property.

`npm run fix:faq` regenerated five visible-FAQ/schema pairs. `npm test` passed: deterministic build and failure preservation; 55 static checks (zero warnings/failures); 54 project-price combinations; 116 request/adapter checks; 20 new service/device contact-link cases; 18 shared-form/telemetry/campaign/privacy contracts. The contact cases cover iPhone, touch iPad desktop mode, Android and desktop identifiers; shared-code absence and repeated initialization; and no customer-entered values in SMS bodies. Runtime was Node 24.21.0/npm 11.19.0/Python 3.14.5 with the existing installed locked dependencies; pinned-toolchain CI remains a release gate. No live requests or messages were sent.

Remaining verification: rendered preview visual review and physical iPhone/Android composer/keyboard behavior. Mocked URL checks do not prove that a native messaging app opens or sends successfully. Production remains unchanged, and publication needs its own approved release verification.
# October 26, 2026 — acquisition draft

An unpublished draft based on main `f42812d1a317571dd6fd951ab1a0011fe3cb7150` prepares a clearer homepage, earlier mobile quote form, self-hosted fonts, proof-page attribution and local cleanup information. It incorporates the one-rule modal stacking fix from PR #15; that historical draft remains open and should not be merged independently as a second copy. See [the implementation and verification record](ACQUISITION-IMPROVEMENTS-2026-10-26.md). Production, prices and delivery infrastructure are unchanged. Publication approval and remaining preview/device checks are outstanding.

October 27 follow-up: the draft now emits internal CTA labels as `cta_source` instead of `source`, without changing event names, campaign capture or form payloads. All 316 counted offline checks and build/release checks pass. Historical reporting is unchanged; post-release attribution validation remains necessary. No production release or Analytics setting change is included.

## October 29, 2026 — PR #17 published; font-stability follow-up prepared

Sean explicitly approved merging and publishing PR #17 with the disclosed mobile/device testing limits. PR #17 merged at 10:01:03 Eastern as `dfdb5fcb9074f4ea723dcc8485dd0c397eda5dde`. The production marker and critical pages were verified between approximately 10:03 and 10:10 Eastern, separately from the commit timestamp. This entry supersedes the unpublished status in the October 26/27 entries above.

- Production: [magnoliagardenslandscaping.com](https://magnoliagardenslandscaping.com/), application merge `dfdb5fcb9074f4ea723dcc8485dd0c397eda5dde`, Cloudflare deployment [fb0c6af3](https://fb0c6af3.magnolia-gardens.pages.dev).
- Rollback before PR #17: `f42812d1a317571dd6fd951ab1a0011fe3cb7150`, existing Cloudflare deployment [e95512ec](https://e95512ec.magnolia-gardens.pages.dev). Preserve this deployed artifact.
- All 15 sitemap pages returned HTTP 200, retained their production canonical and one H1, and matched the tested HTML after normalizing Cloudflare's email-protection control comments. All 21 checked form/navigation/attribution scripts, font stylesheet and font files matched exact bytes. Sitemap and robots matched the build. Homepage, estimate and cleanup responses had no noindex header; the version marker was no-store. The www homepage returned HTTP 200.
- Live desktop interactions confirmed quote-button focus on the phone field, phone-only required input with tel keyboard/autocomplete hints, optional details, cleanup-to-estimate service selection, and photo-dialog Close focus, Escape dismissal and focus restoration. No horizontal overflow was observed at the available desktop width.
- GA4, Clarity and Meta loaders initialized on production. The mocked event/payload/privacy tests pass. Provider-side receipt and eventual conversion attribution are separate observations and are not certified by script loading.
- Existing completed Formspree-to-Jobber delivery evidence was reconciled read-only before release. No new live submission, customer message or integration edit was performed.

Post-release mobile Lighthouse 13.5 / Moto G Power / slow 4G samples:

| Report | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| [Run 1](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/kgtuwg1zl0?form_factor=mobile) | 91 | 1.7 s | 2.3 s | 170 ms | 0.121 | 2.4 s |
| [Run 2](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/lwno670bam?form_factor=mobile) | 64 | 2.4 s | 7.9 s | 260 ms | 0 | 5.0 s |
| [Run 3](https://pagespeed.web.dev/analysis/https-magnoliagardenslandscaping-com/zw0u3giif7?form_factor=mobile) | 61 | 2.4 s | 7.6 s | 210 ms | 0.121 | 5.3 s |

All three scored 100 on automated accessibility and SEO, and 96 on best practices. Results vary materially; the preview improvement does not establish a stable production speed gain. Lighthouse attributed the two 0.121 layout shifts to the hero quote card and web fonts. [PR #18](https://github.com/seanpr1/magnolia-gardens/pull/18) prepares the narrowly scoped correction: preload the three homepage Latin fonts and avoid late swaps with `font-display: optional`. Its 316 offline checks and GitHub Site check #106 pass. It is a separate follow-up, not part of the already approved PR #17 revision.

Remaining limits: interactive 320/390 px checks, physical iPhone/Android keyboard/autofill and native call/SMS behavior, mobile-menu interaction and assistive technology. The available browser does not expose viewport resizing or a connected physical device; Lighthouse mobile rendering does not replace those interactions. Further publication of the new PR #18 change requires owner approval; documentation-only commits may advance production's revision marker without changing the released application.

## October 30, 2026 — search descriptions and social reuse hold prepared

Prepared against main `4647a1b37ea1f1027cbacbf02562acc3ee7ac53d` under Sean's approval for verified audit fixes. The mowing and Kingsport search/share descriptions now describe requesting a quote and confirming scope and price before scheduling, replacing an obsolete promise of an instant online price. Titles, customer pricing, forms and delivery behavior are unchanged.

The social recommendation index also excludes seven additional exports with known identifying details or unverified comparison pairing. Existing asset URLs remain stable; external-post cleanup remains separate. See `PHOTO-CURATION.md` for the reuse boundary.

The combined revision passed all 329 counted offline checks and deterministic build/publish guards. Production status is pending PR merge and live verification. No live lead submission or customer message is part of this release.

### PR #21 publication verified — October 30, 2026

PR #21 merged at 3:03 PM Eastern as `6c470716ec7bf983fe4c510dad40ebd60e25b602`, superseding the pending status above. Both pinned-toolchain GitHub Site checks passed on head `fe8ae55d5bf00112225213395be0950781482496`, and the immutable Cloudflare preview succeeded. The production marker at 3:04:46 PM Eastern matched the clean merge revision and deployment `https://dff94c74.magnolia-gardens.pages.dev`.

The mowing and Kingsport pages, social index and social manifest returned HTTP 200 and matched the tested build, normalizing only Cloudflare's email-protection control comments and injected analytics tag for HTML. The index/manifest agree on 38 listed and eight excluded files. Source files retained for link compatibility and already-published external social media are not erased by this release. Rollback application baseline is `4647a1b37ea1f1027cbacbf02562acc3ee7ac53d`. No new live inquiry, customer message or automation change was used for verification.

## October 30, 2026 — published-photo privacy cleanup, PR #22

Prepared from main `0e14a09e2219577baf4a52b407b47c78e35ffa60` under Sean's explicit instruction to proceed with published-photo cleanup. Seven existing social exports containing identifying house-number detail are removed from the current published source. The reuse index and manifest agree on 35 listed images, 11 exclusions and seven withdrawn exports. This narrowly supersedes the older compatibility-retention decision for those seven files.

No customer-facing project/service image is replaced and no image pixels are altered. External posts, repository history and older deployment artifacts remain separate cleanup scopes. All 329 counted offline checks and deterministic build/publish guards passed. A separate parity check confirmed 35 indexed images, 11 exclusions and the absence of all seven withdrawn files from source and build. [PR #22](https://github.com/seanpr1/magnolia-gardens/pull/22) merged as `c83892ce93ea540b4cce6dbc37d6819df2807abe` after both hosted Site checks and the Cloudflare preview check passed. At 7:46 p.m. Eastern, production identified that clean main revision and deployment `e3e3d1da`. The live manifest matched the build exactly (35 listed, 11 excluded, seven withdrawn); the social index matched after the existing narrow Cloudflare HTML normalization. Home and projects returned HTTP 200.

**One live cache exception remains.** After an exact-URL purge for the seven paths on both apex and www, the 7:51 p.m. Eastern read-back returned 404 for 13 of 14 URLs. The apex R813 Facebook/Google 4:3 export still returned JPEG/200, despite returning 404 on www, the deployment URL, the Pages production hostname and a cache-busted apex request. The custom purge was accepted; this is not proof that the last ordinary URL is withdrawn. [Cloudflare documents a full zone cache purge for stale Pages assets](https://developers.cloudflare.com/pages/configuration/serving-pages/). Automatic approval review rejected that broader operation because of its possible temporary production-performance effect. It was not performed and needs owner approval. No caching, DNS or security setting was changed.

The current source and deployment withdrawal are complete; current canonical-URL withdrawal remains six of seven pending that cache follow-through. This documentation-only receipt does not alter application bytes. External platform copies, old deployment artifacts, Git history and browser-held copies are outside this release's removal claim.

## October 30 evening — full cache purge and one-photo bypass test

Sean explicitly approved the full Magnolia Cloudflare cache refresh, then separately approved adding and testing one reversible cache-bypass rule for the remaining R813 photo, with disabling if ineffective. The Purge Everything action completed. At 7:59 p.m. Eastern, 13 of 14 withdrawn apex/www URLs returned 404; the ordinary apex R813 4:3 URL still returned JPEG/200 with `CF-Cache-Status: MISS`. A fresh Chrome tab also displayed the image. Eight critical pages/endpoints and 33 referenced assets returned 200; the production marker remained clean at `efb5f4ae5f76684518b4c4c6a15c9a3616e8a4ca`.

The explicitly approved rule matched only the apex hostname and exact R813 4:3 path, with action Bypass cache. Cloudflare showed it Active. At 8:06 p.m. Eastern, that URL still returned the same JPEG/200 with `CF-Cache-Status: DYNAMIC`, demonstrating that the bypass took effect without withdrawing the photo. The rule was disabled as agreed; the dashboard read-back showed Disabled and zero active Cache Rules. DNS was inspected read-only: both apex and www are proxied CNAMEs to `magnolia-gardens.pages.dev`. No legacy Page Rules or Cache Response Rules were present. No DNS or security setting was changed.

The earlier full-purge and rule-deployment approval blocks were resolved by the owner's specific approvals. The remaining issue is technical, not pending approval for either completed test: one ordinary apex photo URL is still accessible despite source removal, successful new deployments, a full purge and an effective cache bypass. Its exact root cause is not established. Further hosting investigation or a separately reviewed URL-removal measure is required; do not mark all seven ordinary apex URLs withdrawn. The disabled diagnostic rule is retained for evidence. Other platform copies and old deployment/Git/browser copies remain separate scopes.


## October 31, 2026 — social batch 3 images (branch social-batch3-20261031)

Prepared from main `337e561` under Sean's October 17 standing approval to host social-media image files in `assets/social/` and his October 31 instruction to proceed with the new-photo pass. Fifteen graded, EXIF-stripped exports from October 16 to 28 photographs were added to `assets/social/2026-11/`, with matching entries in the social index and manifest (now 50 listed; exclusions unchanged). Three frames had house numbers blurred before export; frames that could not be made clean were not exported. See `PHOTO-CURATION.md`, "October 31 batch 3 additions".

No page, copy, form, analytics or configuration change is included. All offline checks passed locally (`node scripts/check.cjs`, 69 PASS lines) before the push. The files exist to give Metricool public URLs for the November 16 to 27 drafts; those drafts stay unpublished until Sean approves them in the planner.

## November 11, 2026 Eastern — complete Field Quote backup/restore draft

Prepared on `implementation/field-backup-2026-11-11` from clean main baseline `3028193fe5efe020b66749002ab0917d5238b24d`; validation completed November 12 UTC. This entry records a proposed implementation and its local validation. No production release, real lead submission or customer message was performed in this workstream. Branch publication and review do not install the update on production devices.

The existing `/quote/` tool now exports a versioned JSON backup containing saved quotes, attached photo bytes and pricing snapshots. Restore validates the complete file and photo integrity before review. Confirmation adds new quotes and photos in one IndexedDB transaction, skips existing quote IDs, remaps conflicting photo IDs and rechecks conflicts at commit time. Existing quotes and destination settings are preserved. Restored amounts use the saved pricing inputs in list, editor, preview and share text. The backup module is part of the incremented offline cache. Public rates, promises, URLs and delivery modules are unchanged. See [the backup/recovery contract](FIELD-QUOTE-BACKUP.md).

Validation: `npm test` passed the full site gate, including 14 new field-backup contract groups and the existing deterministic build, static, pricing, form, contact, application, privacy and seasonal checks. A separate isolated Chrome run passed 13 actual-browser groups using synthetic records and a localhost-only request allowlist: file-input review/cancel/confirm, unchanged destination records/settings, decoded restored photo, stable displayed/shared amount, repeated import, malformed/missing-photo rejection, actual IndexedDB rollback after a queued photo write, conflict created after review, cancelled sharing, and offline service-worker reload with the restored image. The 390px review screen was visually inspected; the added controls have 48px minimum height. No external form or analytics requests occurred. `git diff --check` passed.

Actual final local toolchain: Node **24.19.0**, npm **12.1.0**, Python **3.14.5**. The first test pass used npm 11.17.0. The parent implementation work then backed up that package manager, installed the repository-pinned npm 12.1.0 within the existing Node 24.19.0 environment, and reran the full site gate successfully. The dependency lockfile was not changed. Remote CI and production-device checks remain release steps.

Recovery limits: old quotes-only `mgls-quotes-1` exports contain neither photo bytes nor pricing inputs and are explicitly rejected; a new complete backup must come from the original device when available. The new file limit is 100 MB. Photo integrity checks verify bytes, not provenance; camera originals and orphan/unattached storage records are not included. Snapshots preserve the amount shown at backup time, not any earlier accepted value that was never stored. Physical iPhone/Android Files/share-sheet behavior, real cross-device transfer and browser storage-pressure behavior remain unverified. Publication and production-device follow-through remain separate release work.

## November 12, 2026 Eastern — authorized Field Quote release

Sean approved public publication and live release after reporting a 404 on the private review-package link. Authenticated checks found the exact review file; private browser access remains a possible cause of that 404. This approval supersedes the unpublished/draft authorization status in the November 11 entry above. [Release PR #33](https://github.com/seanpr1/magnolia-gardens/pull/33) carries the tested implementation plus documentation status updates; see that PR for the observed production revision and post-release checks.

The exact application candidate is `21a8aab911aa9b9d9dd93db6f7fbee9e9434b40c`. Fresh full `npm test` and all 13 isolated Chrome groups passed on Node 24.19.0, npm 12.1.0 and Python 3.14.5; the working tree remained clean. The follow-up edits only clarify documentation and release authorization, with no application-byte change. Normal PR checks and merge controls apply.

Pre-release production and rollback reference: clean main revision `3028193fe5efe020b66749002ab0917d5238b24d`, Cloudflare Pages deployment `f3f16c3e-bcce-4dd6-bbc2-d6034986b7d3`, immutable URL https://f3f16c3e.magnolia-gardens.pages.dev. Ordinary-URL GETs showed the previous export-only quote UI, no backup module, and service-worker cache v7. Post-release verification must establish the new merge revision, new controls, exact backup-module bytes and v8 worker at the ordinary production URLs. Existing browser data must be retained during any online refresh.

The existing limits remain: no physical-device file-picker/share-sheet certification, no reconstruction of earlier unstored accepted prices, and no live lead submission, customer message, Jobber write or automation activation as part of this website release.
