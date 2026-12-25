# Quote Card — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Default prose original fictional sample; host is responsible for supplying excerpt rights and correct attribution. No external source fetch, copying or verification of citation. Empty array means no selection, not network error.

## Reproduce with the public contract

quotes≤100 unique IDs/title≤100/text≤4000/source≤200; selected ID/null and quote read-only. Replacement retains existing selection when valid, otherwise available fallback; empty disables select. User emits wla-quote-change previous,selected,quote.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-quote-card` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/quote-card/demo.html)
