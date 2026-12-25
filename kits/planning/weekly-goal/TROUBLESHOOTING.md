# Weekly Goal — troubleshooting and scope boundaries

## Distinguish expected state from a defect

This is not calendar or reminder automation; caller defines week and goal units. Lowering goal may clamp old completed; explicitly preserve history externally if required. Completed > goal rejects; no external task mutation.

## Reproduce with the public contract

goal integer1–52; completed integer0–goal; remaining read-only; label literal. Goal change clamps completed silently; native complete/undo/reset zero emit wla-weekly-goal-change previous,completed,goal,remaining,action. Progress and illustrated cells reflect actual count.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-weekly-goal` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/weekly-goal/demo.html)
