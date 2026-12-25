# Footnote Viewer

Read local supplied passage and disclose one numbered footnote inline.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-footnote-viewer --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-footnote-viewer><span slot="title">Footnote Viewer</span></wla-footnote-viewer>
```

## Public contract

Passage at most 10,000 characters; at most 100 unique-ID notes with label max 100 and text max 5000. Select a numbered reference to open, replace or close the inline note. Close restores exact triggering reference focus. User selection emits wla-footnote-change with previous and selected. Literal text only.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/footnote-viewer/demo.html). MIT covers original source only.
