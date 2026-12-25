# Timeline Range — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a handle stops moving, it may have reached the other endpoint rather than being broken. Tightening max/min can collapse both endpoints; set effective bounds before choosing values. Units are fictional, not time-of-day or reservation.

## Reproduce with the public contract

`min/max` whole bounds within ±100000 with max≥min; `start/end` properties clamp against opposite endpoint; attributes normalize sorted bounded endpoints; `span` readonly end−start. `disabled`; user input emits `wla-timeline-change` {start,end,span,endpoint,previous}; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-timeline-range` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/timeline-range/demo.html)
