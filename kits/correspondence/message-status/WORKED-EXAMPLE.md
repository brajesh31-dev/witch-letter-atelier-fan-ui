# Message Status — worked local interaction fixture

## Scenario

Render a caller-owned fictional dispatch lifecycle with a current stage and earlier completed/later pending stages.

## Expected fixture behavior

Fixture: initial Sealed with1 complete; set archive→Filed/2, companion1; replace literal stage/note clears current and total2; select x→literal <script> note/0; bad ID rejects; no internal controls; reconnect y→1.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Current stage aria-current=step and visible status note expose progress without relying on decoration. Host-owned controls must provide their own accessible labels; component intentionally has no input/buttons.
4. Exercise the documented boundary: Do not attach a change listener expecting a component event; update current from host state yourself. No message sending/tracking or evidence of real delivery. Disabled property is not a pause mechanism for application-driven state.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/message-status/demo.html)
