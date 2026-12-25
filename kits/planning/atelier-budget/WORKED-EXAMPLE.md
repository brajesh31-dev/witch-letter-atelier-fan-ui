# Atelier Budget — worked local interaction fixture

## Scenario

Maintain a fictional expense ledger using integer cents for exact arithmetic. This is local UI for teaching precise decimal accumulation, not real payment, accounting or financial advice.

## Expected fixture behavior

Fixture Paper0.10 + Ribbon0.20→30 cents, companion0; 0.001 rejected. Remove Paper→20. Set literal x=123 cents silently; disabled add blocked. Reconnect add1.00→223 and exactly one new user event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native fields, semantic table headers/caption, descriptive remove buttons and polite total/status with keyboard focus recovery. Row titles are literal text. Use panel/ledger/status parts to retain visible totals.
4. Exercise the documented boundary: Use cents in programmatic rows (not dollars or arbitrary float). Native amount 0.001 rejects; don't round invalid extra precision silently. Keep real financial records outside this fictional control.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/atelier-budget/demo.html)
