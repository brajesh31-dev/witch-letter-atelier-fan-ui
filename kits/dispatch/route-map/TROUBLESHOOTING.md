# Route Map — troubleshooting and scope boundaries

## Distinguish expected state from a defect

When neighbor list is empty, selected node may have no direct edges; no transitive routes are inferred. Reject edges to missing IDs, duplicates or self-loops. Normalized positions are illustration coordinates, not geographic locations.

## Narrow-container overflow (fixed in v0.1.1)

In historical `0.1.0`, the aspect ratio and minimum height could force the map wider than its available parent, including a narrow grid. Version `0.1.1` constrains the host with `min-width:0` and `max-width:100%`; the map uses border-box sizing, `width:100%`, `max-width:100%` and `min-width:0`. Graph state, node controls and the equivalent full-name button list are unchanged. The updated fixture checks actual map containment inside a 230px host and host containment inside a 230px grid; [strict hosted Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51777647065) and [exact public package integrity verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51778003461) passed. If a narrow layout still overflows, confirm your installed version is `0.1.1`, inspect the actual parent grid constraints and check that both diagram and full-name controls remain reachable. This regression evidence does not certify accessibility for every host layout.

## Reproduce with the public contract

`graph` up to20 unique nodes id,label,x,y at10–90% and190 unique undirected non-self edges; invalid edge atomic reject. `selected` valid node or null, readonly `neighbors` direct IDs. Replacement clears unavailable selection. Disabled; `wla-route-node-change` {previous,selected,neighbors}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-route-map` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html)
