# Address Block — worked local interaction fixture

## Scenario

Use a fictional mailing-label form to demonstrate required-field validation and literal address preview. No real names, contact information, mailing API or shipping verification is needed; store only imaginary examples.

## Expected fixture behavior

Fixture initially3 missing. Edit fictional courier, Garden desk, Booktown→valid while companion invalid. Assign recipient '<img>' and postal X1 silently, literal preview. Disabled street edit leaves Garden desk; Clear returns invalid; reconnect edit Local reader emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native required labels and aria-required/aria-invalid; visible missing-fields list and accessible Clear. Envelope preview literal text, title/panel/envelope/address/status parts. Don't rely on decorative wax stamp for validation.
4. Exercise the documented boundary: An optional postal string does not make address valid without required fields; no jurisdiction validation. Partial assignments preserve other settings as actual state; read `missing` for clear next action. Never supply personal data.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/address-block/demo.html)
