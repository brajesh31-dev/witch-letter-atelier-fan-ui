# Shelf Arrangement — worked local interaction fixture

## Scenario

Rearrange fictional book records within capacity-limited shelves, supporting local ordering and transfer without physical collection operations.

## Expected fixture behavior

Fixture: fern down→paper,fern on garden while companion fern first; transfer fern to archive fills spare capacity and disables paper transfer; focus remains fern; capacity0 with book rejects, old layout survives; disabled transfer ignored; reconnect transfers fern back garden.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native up/down/transfer buttons, disabled for unavailable moves and host disabled. Focus returns to enabled control for moved book, or focusable row when no move possible. Text labels/counts explain capacity and state; independent instances.
4. Exercise the documented boundary: Capacity zero valid only if no books assigned; invalid shelf IDs/over-capacity reject whole layout. Transfer is deterministic next available shelf rather than arbitrary destination. Caller owns durable catalogue/order; no actual lending or storage operations.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
