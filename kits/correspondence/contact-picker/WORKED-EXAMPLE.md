# Contact Picker — worked local interaction fixture

## Scenario

Pick from caller-supplied fictional names and roles using literal search without accessing real contacts.

## Expected fixture behavior

Fixture: desk matches2 vs companion3; choose garden role Botanical desk; archive filter leaves garden selected; clear null/focus input; replace literal <img> name; disabled ignored; reconnect selects x.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled search and native result/clear buttons; clear restores input focus; disabled prevents user selection. Each instance owns independent query and selected contact.
4. Exercise the documented boundary: A missing selected item in filtered matches does not necessarily mean deselection; inspect selected/contact explicitly. No address book, remote lookup, message sending, or identity verification. Rendered strings are literal.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/contact-picker/demo.html)
