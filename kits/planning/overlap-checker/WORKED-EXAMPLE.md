# Overlap Checker — worked local interaction fixture

## Scenario

Compare two local same-day intervals on a normalized time axis, explicitly distinguishing positive overlap, touching and gap. Intended for fictional scheduling visualizations, not appointment booking.

## Expected fixture behavior

Fixture default overlap60 min starting600. Set bStart660 then Apply→touching0, companion60. Set690→gap30. bEnd650 invalid preserves720 and error. Assign A0–1440/B10–20→10 min silently; disabled ignored, reconnect BStart15→5 and third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled minute inputs, Compare button, time-scale diagram and explicit text overlap/gap/touching/error. Error preserves committed pair, so status distinguishes draft field from value. Keyboard and reduced-motion independent.
4. Exercise the documented boundary: Invalid reversed endpoints do not overwrite committed interval; correct draft before Apply. No overnight wrap or timezone policy; convert to same-day minute bounds in host. Touching endpoints are not positive overlap.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/overlap-checker/demo.html)
