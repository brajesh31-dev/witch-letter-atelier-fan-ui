# Specimen Drawer — API and state

## Context and public behavior

Retrieve one fictional herbarium specimen into a study tray and return it to its exact original drawer position before another can be chosen.

specimens≤30 unique IDs/literal name,note,glyph; selected ID/null means occupied/empty tray. Other specimen buttons disabled while occupied. Replacement invalidating selected ID clears silently. User retrieves/returns emits wla-specimen-transfer previous,selected,copied specimen/null.

## Exact typed surface

The module registers `wla-specimen-drawer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Specimen { id:string;name:string;note:string;glyph:string; }
export declare class WlaSpecimenDrawer extends HTMLElement { specimens:Specimen[];selected:string|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-specimen-drawer": WlaSpecimenDrawer } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: retrieve fern→Fern imprint, companion null, focus Return and rose disabled; return restores fern focus; replace x literal <img>/<script> glyph and assign selected silently; disabled return ignored; reconnect return clears.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-drawer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
