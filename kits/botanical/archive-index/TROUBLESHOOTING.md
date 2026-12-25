# Archive Index — troubleshooting and scope boundaries

## Distinguish expected state from a defect

An empty search result is not necessarily empty selection. Check `query` and clear if needed before changing `items`. Non-hex colors are normalized; labels and descriptions render as text, so never expect markup or fetched image data.

## Reproduce with the public contract

`items` cloned array of unique nonempty ids, name, description, six-digit hex color; invalid color uses neutral default. `query` case-insensitively searches name/description; `value` retains chosen ID through filtering but clears if record removed. `disabled` gates controls. User selection emits `wla-archive-change` {value,previous,item}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-archive-index` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-index/demo.html)
