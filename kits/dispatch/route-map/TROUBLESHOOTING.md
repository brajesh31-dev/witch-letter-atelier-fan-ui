# Route Map — troubleshooting and scope boundaries

## Distinguish expected state from a defect

When neighbor list is empty, selected node may have no direct edges; no transitive routes are inferred. Reject edges to missing IDs, duplicates or self-loops. Normalized positions are illustration coordinates, not geographic locations.

## Reproduce with the public contract

`graph` up to20 unique nodes id,label,x,y at10–90% and190 unique undirected non-self edges; invalid edge atomic reject. `selected` valid node or null, readonly `neighbors` direct IDs. Replacement clears unavailable selection. Disabled; `wla-route-node-change` {previous,selected,neighbors}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-route-map` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html)
