# Form measurement and delivery verification

## Business-card contract and launch checks — December 4, 2026

The card flow was published and verified on December 5, 2026 at 9:47–9:48 a.m.
Eastern, following Sean's explicit release approval; see [RELEASE.md](RELEASE.md)
for the revision, redirect checks and remaining verification limits.
The QR payload is the owned `/card`
URL. `mg_card_entry` counts qualifying **tagged landing document loads**, including
reloads and shared/bookmarked tagged URLs. It does not establish unique people,
physical scans or distributed cards. Retained context on internal navigation
must not emit another entry. No card traffic before launch is not a failure.

First-touch UTMs and the independent card touch are overlapping attribution
views. A Google/referral visit followed by a marked card landing keeps its original
campaign and adds seven separate `card_*` fields. Website first touch does not
claim to reproduce GA4 acquisition rules. The card context lasts 30 minutes from
the latest marked document, never from a getter, submit or ordinary navigation.
Storage errors retain current-page memory only; no-JavaScript native form fallback
remains usable, but new client-side attribution is not guaranteed without scripts.

`npm test` checks the exact fixed redirect rules, verbatim build publication and
private-source exclusions; fresh/prior-source context; navigation, duplicate and
invalid markers, stored-value validation, fixed expiry and no same-document
recapture; removal/replacement of caller-supplied card fields; rendered phone-only
and full-detail requests; terminal outcomes and nonthrowing privacy-safe metrics.
All transport and telemetry are mocked. Hosted redirects, provider acceptance,
workflow configuration, actual Jobber receipt and customer acknowledgment are
separate evidence. A browser success event establishes only provider HTTP acceptance.

For the existing weekly review, read `/version.json`, then GET `/card` and `/card/`.
Record the revision, status/redirect chain and final URL. Both must return a 302
to `/estimate/` with exactly `utm_source=business_card`, `utm_medium=print`,
`utm_campaign=evergreen`, `utm_content=owner_card`, and `card_entry=owner_card`.
Check that the final page is usable. A diagnostic-tool 403 or inaccessible source
is an unverified check, not proof of a customer outage. Do not submit live inquiries
without the separate required authorization.

Weekly reporting uses the last seven complete America/New_York days. Keep tagged
loads/sessions (with their actual unit), operational accepted submissions deduplicated
by intake reference, confirmed Jobber requests, delivery mismatches, acknowledgment,
and explicitly linked quotes/jobs separate. Analytics-only acceptances are labeled
as such. Do not sum `mg_form_accepted`, `lead_submit` and `generate_lead`; they are
aliases for one accepted attempt. Use rates only with compatible scope, periods
and deduplication. Do not sum original-source and card-assisted counts as new leads,
or equate quote/contract values with collected revenue or profit. Reloads, blockers,
direct calls, shared URLs, cross-device use and expiry limit attribution.

Account-side GA4 event dimensions and provider-to-Jobber mappings need independent
inspection/read-back. Browser payloads cannot certify either. Record the actual
launch/measurement-change date only after deployment verification; small samples
cannot establish conversion improvement. Private mappings, task identifiers,
customer records and execution evidence stay outside this public repository.

## What each outcome means

| Signal | Definition | Counting rule |
|---|---|---|
| `mg_form_view` | At least 25% of the form is visible, or the visitor interacts/submits before visibility detection. | Once per form instance. |
| `mg_form_start` | Trusted interaction with a form control. Programmatic focus and Tab navigation alone are excluded. | Once per form instance. |
| `mg_form_attempt` | Submit reaches validation while the form is idle. | Each attempt, including validation failures. |
| `mg_form_invalid` | Invalid phone or optional email. | Fixed reason: `invalid_phone` or `invalid_email`; no transport. |
| `mg_form_error` | Provider rejection, network failure or deadline. | Fixed reason: `http_rejected`, `network_failure`, or `timeout`; no conversion. |
| `mg_form_accepted` | Formspree returns an HTTP success status. | Once per accepted form instance. Canonical browser acceptance metric. |
| Observable inquiry | An actionable request is visible in an authorized Magnolia inbox or record. | Verify downstream separately; reconcile duplicates. |
| Qualified inquiry / booked job | Confirmed business outcome in existing operational records. | Separate from acceptance and call/text clicks. |

Funnel properties use measurement version `3`, a fixed form location, and allowed service/size/frequency values. Missing values remain `unknown`. `lead_submit` and `generate_lead` are compatibility aliases for the same acceptance; never add all three together. Text/call clicks are intent, not completed calls, texts or leads. Preview hosts keep analytics disabled.

Every transport result closes that form instance to repeat submissions. Timeout/network failure cannot establish whether the request arrived. Customer quote forms send once to Formspree; its server-side webhook forwards accepted submissions to Zapier. The former browser-to-Zapier mirror is retired. Recovery provides native call/text links and a masked, read-only copy of entered details. It does not automatically resend a submission. Analytics exceptions cannot change the displayed result or reopen submission.

## Attribution and privacy

`assets/campaign-context.js` retains the original marketing path, external referrer origin and bounded campaign tags in session storage for a 30-minute visit. Internal navigation renews the expiry without replacing the original campaign. The submitting page is recorded separately. Service selection belongs to form context and does not overwrite campaign attribution. Storage failure falls back to the current page's in-memory context; cross-page retention cannot be guaranteed when browser storage is blocked.

Never put customer contact values in campaign tags. Arbitrary queries, referrer paths, email-shaped values and long phone-like values are excluded. Browser events have an allowlist of properties and values; diagnostic events contain fixed error categories, not error messages/URLs. Text links carry generic copy, not typed addresses or notes. Detailed input remains in the provider payload and masked form controls only.

## Current phone-only intake evidence — October 18, 2026

The published intake automation was verified ON at version 4 after the authorized phone-only repair. A custom Jobber action handles normalized valid-phone inquiries without a valid email: it checks for an exact phone match, creates a client without inventing an email when no match exists, and creates an unscheduled request with the original inquiry in Notes. An intake reference in the request title provides a repeat-processing check. Ambiguous or archived matches and processing failures return an owner-review result. Submitted property details remain in the inquiry; a service property must be confirmed before quoting or scheduling.

The valid-email path and its server-side Meta inquiry sharing are unchanged. The phone-only branch does not send that Meta inquiry event or a customer email acknowledgment. The owner-notification mapping now uses the custom action's result. Browser measurement remains separate from the server-side inquiry event.

An isolated custom-action test created a fresh client without email and one request; repeating the same input returned the existing request rather than creating another. The test client and request were archived in Jobber afterward. The standard connector's missing-email failure was also reproduced before the custom action was used. No real customer record was changed by these tests. Exact account-side identifiers and cleanup status belong in the private operations record.

This is component evidence, not a new end-to-end website submission test. The production step mapping was tested with an existing non-phone-only sample to verify the guard; the owner email test was skipped. A new website submission through Formspree, the complete phone-only branch and receipt of its owner notice was not exercised in this repair. Repeated-input testing does not prove concurrent or indefinite exactly-once processing. Physical-device behavior, analytics receipt and advertising attribution remain separate verification work.

The historical observations below remain dated evidence. Their manual-only or unverified-routing statements do not describe the current phone-only action.

## September 29 read-only evidence

- Eleven existing delivery notifications were inspected: nine homepage requests and two historical estimator requests. Some optional email/message fields were blank, but none established a fully phone-only receipt. They are historical route evidence, not acceptance totals for this draft.
- The featured submission recording showed a confirmation; a corresponding populated homepage notification was observable. The featured abandonment recording reached the first estimator step at the end. It did not identify a problematic field.
- The single dead-click recording targeted static headings/body copy and included text selection. It did not justify another interaction change.
- The existing testimonial was verified against its original five-star Google review. The homepage links its source listing. No new rating or claim was added.
- The current Formspree dashboard required sign-in. Phone-only provider rules, downstream routing and any Jobber creation remain unverified. The live Zap stayed read-only; no live form was submitted.

## Open verification after the approved September 29 release

PR #6 is merged and published; hosting revision and critical-page checks passed as recorded in [RELEASE.md](RELEASE.md). The following device and delivery checks remain unverified. The release did not include live test submissions or Zap changes.

1. With authorized provider access, inspect existing minimal requests for each route: homepage hero, homepage detailed, `/estimate/`, and service/area quote block. Verify usable phone, optional blanks, destination and follow-up ownership. If no qualifying record exists, obtain separate authorization for a controlled live test with downstream effects understood; do not infer delivery from mocks.
2. On physical iPhone and Android, verify phone keyboard/autofill, keyboard-open sticky clearance, optional details, error focus and native call/text handoff without sending. Desktop Chrome responsive checks are recorded in release evidence; they do not replace physical-device or assistive-technology checks.
3. Hosting revision and critical pages were verified after publication. Next compare complete periods with counts and denominators for starts, attempts, acceptances, observable inquiries, qualified inquiries and bookings. Production analytics receipt remains unverified. Investigate acquisition/collection changes separately from conversion changes. September 20–26 predates this redesign.

No new CRM integration, dashboard or traffic campaign is introduced by this work.
