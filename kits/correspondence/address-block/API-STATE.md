# Address Block — API and state

## Context and public behavior

Use a fictional mailing-label form to demonstrate required-field validation and literal address preview. No real names, contact information, mailing API or shipping verification is needed; store only imaginary examples.

`address` partial object recipient/street/city/postal/region; returns complete fresh object. Required recipient,street,city nonblank; readonly `missing` and `valid`; postal/region optional and not jurisdiction-validated, lines normalized/capped. `disabled`; user `wla-address-change` {previous,address,field,valid,missing}; setter silent.

## Exact typed surface

The module registers `wla-address-block`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface FictionalAddress {recipient:string;street:string;city:string;postal:string;region:string}
export interface AddressChange {previous:FictionalAddress;address:FictionalAddress;field:keyof FictionalAddress|"clear";valid:boolean;missing:string[]}
export class WlaAddressBlock extends HTMLElement {get address():FictionalAddress;set address(value:Partial<FictionalAddress>);readonly missing:string[];readonly valid:boolean;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-address-block":WlaAddressBlock} interface HTMLElementEventMap {"wla-address-change":CustomEvent<AddressChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initially3 missing. Edit fictional courier, Garden desk, Booktown→valid while companion invalid. Assign recipient '<img>' and postal X1 silently, literal preview. Disabled street edit leaves Garden desk; Clear returns invalid; reconnect edit Local reader emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/address-block/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
