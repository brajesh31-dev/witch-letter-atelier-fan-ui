# Route Map — installation and integration

## When to use it

Inspect direct relationships among supplied fictional route nodes. Selecting a node highlights only edges immediately incident to that node; this is a graph explorer, not shortest-path navigation or travel directions.

The current code-only component `@brajesh31-dev/wla-route-map@0.1.1` has a verified public listing and exact archive SHA-512 integrity in the [successful registry workflow](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51778003461). The original `0.1.0` remains unchanged as a historical version from the [72-control registry workflow](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772661865). Prefer `0.1.1` for the responsive correction in narrow containers; see [troubleshooting](TROUBLESHOOTING.md). The combined edition also offers a separately versioned umbrella. These source guides and standalone test/demos are outside the public component archive.

## Registry setup and installation

Configure your authorized GitHub npm environment for the scope, never commit an access token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/wla-route-map@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use an authorized read:packages credential if your registry configuration requires it. This is GitHub Packages, not npmjs.

## Mount in an ES-module host

A bundler or import resolver must resolve the package import. Mount after the module registers the native element.

```js
import '@brajesh31-dev/wla-route-map';
```

```html
<wla-route-map></wla-route-map>
```

Alternatively, in this checked-out component folder, load the relative local module:

```html
<script type="module" src="./index.js"></script>
<wla-route-map></wla-route-map>
```

For verification, serve the checked-out source and open `test.html` or the standalone demo. Read actual public state and use the documented controls: [API and state](API-STATE.md), [worked example](WORKED-EXAMPLE.md), [accessibility](ACCESSIBILITY.md), [troubleshooting](TROUBLESHOOTING.md).

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html)
