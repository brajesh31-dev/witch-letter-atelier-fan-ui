# Route Map

Select a graph node and highlight its genuine direct relationship edges.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-route-map): `npm install @brajesh31-dev/wla-route-map@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51759528324); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51759489719).

```html
<script type="module" src="./index.js"></script>
<wla-route-map><span slot="title">Route Map</span></wla-route-map>
```

## Responsive patch v0.1.1

The v0.1.1 source correction sets an explicit available width and zero minimum sizing on the host and map, preserving full graph geometry, keyboard-visible controls and the equivalent native button list. This prevents the aspect ratio and minimum height from expanding a narrow parent grid. The hosted narrow-viewport regression checks actual rendered geometry; the package version is not a claim of registry availability before the publication gate passes. v0.1.0 remains the unchanged historical package.

## Public contract

Up to 20 unique nodes, positions 10–90% each axis, and up to 190 unique undirected non-self edges. Map nodes and full-name list synchronize; selected direct neighbors are emitted, without actual travel or navigation. User selection emits wla-route-node-change with previous, selected and neighbors.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html). MIT covers original source only.
