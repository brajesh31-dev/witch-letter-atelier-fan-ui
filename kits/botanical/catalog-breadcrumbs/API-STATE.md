# Catalog Breadcrumbs — API and state

## Context and public behavior

Navigate a caller-supplied fictional folder hierarchy and backtrack to ancestors without changing browser location. The component exposes actual path through validated parent-child edges rather than a textual breadcrumb guess.

`tree` max300 unique-ID nodes/depth12. `path` starts root and traverses real child links; replacement resets to root. readonly cloned `current`. Child/ancestor user actions emit `wla-catalog-path-change` {previous,path,current}; disabled prevents navigation, assignments silent.

## Exact typed surface

The module registers `wla-catalog-breadcrumbs`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface CatalogFolder {id:string;label:string;children?:CatalogFolder[]}
export declare class WlaCatalogBreadcrumbs extends HTMLElement { tree:CatalogFolder; path:string[]; readonly current:CatalogFolder; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-catalog-breadcrumbs": WlaCatalogBreadcrumbs } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture descend fern from Leaves→archive,botanical,leaves,fern while companion Leaves. Backtrack ancestor1→botanical length2 and heading focus. Invalid archive,fern path throws. Replace literal x root/y child silently; disabled ignored; reconnect choose y third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/catalog-breadcrumbs/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
