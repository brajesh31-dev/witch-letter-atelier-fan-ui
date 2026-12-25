# Contact Picker — API and state

## Context and public behavior

Pick from caller-supplied fictional names and roles using literal search without accessing real contacts.

contacts ≤500 unique IDs/name/role; query NFKC case-insensitive literal name or role match; selected ID/null; contact and matchedContacts read-only. Selection persists when hidden by filter; clear resets selection/focus. User choose/clear emits wla-contact-change previous,selected,contact.

## Native API compatibility

Corrected v0.2.0 replaces the historical v0.1.0 result getter `matches` with `matchedContacts`, restoring native DOM `Element.matches(selector)`. The component event payload and selection/filter semantics are unchanged. Historical v0.1.0 remains immutable; update public getter usage for the corrected version.

## Exact typed surface

The module registers `wla-contact-picker`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface FictionalContact {id:string;name:string;role:string}
export declare class WlaContactPicker extends HTMLElement { contacts:FictionalContact[]; query:string; selected:string|null; readonly contact:FictionalContact|null; readonly matchedContacts:FictionalContact[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-contact-picker": WlaContactPicker } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: desk matches2 vs companion3; choose garden role Botanical desk; archive filter leaves garden selected; clear null/focus input; replace literal <img> name; disabled ignored; reconnect selects x.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/contact-picker/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
