# Draft Compare — troubleshooting and scope boundaries

## Distinguish expected state from a defect

This is line-level LCS, not character-level or merge-conflict resolution. Long documents can be truncated by caps; keep original outside component. A disabled edit is ignored; literal markup remains text.

## Reproduce with the public contract

`beforeText`/`afterText` text normalize LF and cap at 12,000 code units and 200 lines. `changes` readonly fresh rows {kind: same/added/removed,text} from LCS. `disabled` gates editing. `wla-draft-compare-change` emits before,after,previous pair,counts on input; programmatic setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-draft-compare` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/draft-compare/demo.html)
