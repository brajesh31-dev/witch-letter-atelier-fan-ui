# Seal Press — worked local interaction fixture

## Scenario

Use as a local reversible completion decision in a fictional draft review screen: the flap and wax stamp represent a boolean, not an actual delivery, authentication or irreversible confirmation. Keep the host's draft record separate.

## Expected fixture behavior

Fixture: start first instance open with recipient Garden desk, companion sealed. Activate once: first sealed, companion sealed, event previous=false. Disable and activate: no second event. Set sealed=false silently, detach/reconnect twice and activate: exactly one additional event. Literal recipient markup stays text.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Use the native trigger with Space/Enter. Its name describes the next action, `aria-pressed` mirrors current seal state, and polite status includes recipient. Title/default slots and documented envelope/flap/stamp/trigger parts are available; motion can be suppressed without changing the decision.
4. Exercise the documented boundary: If a programmatic assignment does not notify your application, call your own state synchronization instead of expecting a user event. A disabled button cannot toggle. Supply literal recipient text, not markup; do not treat the seal as a security mechanism.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/seal-press/demo.html)
