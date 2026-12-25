# Slot Capacity Meter — worked local interaction fixture

## Scenario

Allocate fictional botanical storage units to individually capacity-limited slots while keeping local totals consistent with each slot's actual occupancy.

## Expected fixture behavior

Fixture: occupancy5/remain5 and sealed full disables Allocate; allocate leaves→occupied6/slot3, companion5; remove sealed→occupied5/slot1; occupied2/capacity1 rejects preserving3 slots; disabled remove ignored; reconnect remove leaves→occupied4 third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native progress per slot exposes actual occupied/capacity labels; Allocate/Remove buttons disable at corresponding bounds or when component disabled. Focus returns to same enabled action or sibling; numeric labels accompany meter graphics. Each instance independent.
4. Exercise the documented boundary: Capacity0 is valid for empty slots but not an allocation. Do not infer quantity from meter proportions; totals provide numeric values. Caller retains actual storage records externally; no real inventory reservation, external service or misleading animation-only updates.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
