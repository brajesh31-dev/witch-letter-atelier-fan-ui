# Slot Capacity Meter — installation and integration

## When to use it

Allocate fictional botanical storage units to individually capacity-limited slots while keeping local totals consistent with each slot's actual occupancy.

The reviewed source declares code-only package coordinate `@brajesh31-dev/wla-slot-capacity-meter@0.1.0`. Check the actual GitHub Packages listing for this version before installing; the coordinate alone does not attest to publication. The combined edition also offers a separately versioned umbrella. These source guides and standalone test/demos are outside the public component archive.

## Registry setup and installation

Once the exact version is available, configure your authorized GitHub npm environment for the scope; never commit an access token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/wla-slot-capacity-meter@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use an authorized read:packages credential if your registry configuration requires it. This is GitHub Packages, not npmjs.

## Mount in an ES-module host

A bundler or import resolver must resolve the package import. Mount after the module registers the native element.

```js
import '@brajesh31-dev/wla-slot-capacity-meter';
```

```html
<wla-slot-capacity-meter></wla-slot-capacity-meter>
```

Alternatively, in this checked-out component folder, load the relative local module:

```html
<script type="module" src="./index.js"></script>
<wla-slot-capacity-meter></wla-slot-capacity-meter>
```

For verification, serve the checked-out source and open `test.html` or the standalone demo. Read actual public state and use the documented controls: [API and state](API-STATE.md), [worked example](WORKED-EXAMPLE.md), [accessibility](ACCESSIBILITY.md), [troubleshooting](TROUBLESHOOTING.md).

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
