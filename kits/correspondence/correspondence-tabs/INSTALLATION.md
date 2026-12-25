# Correspondence Tabs — installation and integration

## When to use it

Use a true tablist for distinct local fictional letter sections, each with independently selected text panel. Helpful when switching between greeting, body and closing without navigating the host page.

The code-only component `@brajesh31-dev/wla-correspondence-tabs@0.1.0` is among the 72 verified individual packages in the [successful registry workflow](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772661865). The combined edition also offers a separately versioned umbrella. These source guides and standalone test/demos are outside the public component archive.

## Registry setup and installation

Configure your authorized GitHub npm environment for the scope, never commit an access token:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

```sh
npm install @brajesh31-dev/wla-correspondence-tabs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use an authorized read:packages credential if your registry configuration requires it. This is GitHub Packages, not npmjs.

## Mount in an ES-module host

A bundler or import resolver must resolve the package import. Mount after the module registers the native element.

```js
import '@brajesh31-dev/wla-correspondence-tabs';
```

```html
<wla-correspondence-tabs></wla-correspondence-tabs>
```

Alternatively, in this checked-out component folder, load the relative local module:

```html
<script type="module" src="./index.js"></script>
<wla-correspondence-tabs></wla-correspondence-tabs>
```

For verification, serve the checked-out source and open `test.html` or the standalone demo. Read actual public state and use the documented controls: [API and state](API-STATE.md), [worked example](WORKED-EXAMPLE.md), [accessibility](ACCESSIBILITY.md), [troubleshooting](TROUBLESHOOTING.md).

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/correspondence-tabs/demo.html)
