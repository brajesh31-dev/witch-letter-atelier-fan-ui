# Specimen Drawer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not try simultaneous retrieval: tray holds one specimen, return first. State is fictional local selection not physical loan or catalogue synchronization. Reassign whole collection to update records, inspect selected after replacement. No remote or image requests.

## Reproduce with the public contract

specimens≤30 unique IDs/literal name,note,glyph; selected ID/null means occupied/empty tray. Other specimen buttons disabled while occupied. Replacement invalidating selected ID clears silently. User retrieves/returns emits wla-specimen-transfer previous,selected,copied specimen/null.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-specimen-drawer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-drawer/demo.html)
