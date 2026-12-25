# Workload Gauge — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Reject capacity zero/nonintegers; overflow is separate from remaining, percent may exceed100. No task updates or capacity reservations; caller reconciles external workload if needed.

## Reproduce with the public contract

workload {capacity integer1–10000,assigned integer0–10000}; result includes remaining,overflow,actual percent. Gauge fill clips only visuals. Native Apply emits wla-workload-change previous,workload,result; assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-workload-gauge` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workload-gauge/demo.html)
