# Quote-page visual verification, December 4, 2026

Application revision: `d95cd7eb18a55814000c42e7c8e88cbe67eb9e28`, clean local build.
Browser: isolated Chrome, 320 × 780, 390 × 844 and 1440 × 1000 viewport sizes.
Captured December 4, 2026, America/New_York. Images were visually inspected.

All browser transport was intercepted. Three synthetic Formspree attempts were
fulfilled/rejected/aborted locally; no live inquiry or production telemetry was
sent. All 32 browser assertions passed: original Google campaign plus card touch,
no overflow, phone-only required fields, 50px controls, heading/phone/action order,
visible keyboard focus and skip-link order, project-link round trip, invalid phone
and optional email rejection, acceptance/error focus and no repeat transport.
The native no-JavaScript form was checked without submitting it. Physical phones,
Safari, assistive technology and real downstream delivery remain separate checks.

Local static serving cannot prove hosting redirects. The Netlify draft at
https://deploy-preview-34--heartfelt-halva-7fa350.netlify.app identified the same
clean application revision. Both `/card` and `/card/` returned 302 to the exact
contract target followed by 200 at 13:37 Eastern. Production remained unchanged.

## 320px

![Quote form at 320px](quote-320.png)

## 390px

![Quote form at 390px](quote-390.png)

## 1440px

![Quote form at desktop width](quote-1440.png)
