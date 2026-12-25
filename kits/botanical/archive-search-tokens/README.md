# Archive Search Tokens

Combine multiple normalized search terms and show actual matching records.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-archive-search-tokens --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-archive-search-tokens><span slot="title">Archive Search Tokens</span></wla-archive-search-tokens>
```

## Public contract

Up to 500 unique-ID records with title and up to 30 tags; up to 12 unique nonempty NFKC-normalized case-insensitive terms. All terms must match title or any tag, case-insensitive substring. User add/remove/clear emits wla-search-tokens-change with previous, tokens, matching IDs, action. Focus returns to search input.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-search-tokens/demo.html). MIT covers original source only.
