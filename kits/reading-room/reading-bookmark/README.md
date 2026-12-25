# Reading Bookmark

Track a bounded local page and return to a saved bookmark. A ribbon moves along the original drawn book to reflect the saved page.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-reading-bookmark pages="120" page="24"></wla-reading-bookmark>
```

## Public component interface

The `pages` integer is the total number of pages, 1–100,000, default 240. The `page` property is the current clamped page. The `bookmark` property is a clamped saved page or null, reflected as an optional attribute. The `disabled` boolean disables editing and controls. Native input changes and save/return/clear emit a composed bubbling `wla-bookmark-change` with action, previous, page, bookmark, and pages. Programmatic changes are silent. No persistence is implied.

## Accessibility, customization and motion

Use title slot and parts panel, book, ribbon, page-input and status. Current page, total and bookmark are read aloud through a polite output. Return/clear are disabled when no bookmark is saved. The ribbon is decorative; the status contains the same information as readable text. Reduced motion disables the ribbon transition.

## Verification

Save a page, change it programmatically, return to the bookmark, clear it, and verify disabled, clamped limits, independent instance state, and reconnect. These behaviors are covered by test.html. The fixture and standalone demonstration are independently runnable. Confirm hosted Actions and live gallery before describing them as complete.

## Installation

Public [GitHub package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-bookmark): `npm install @brajesh31-dev/wla-reading-bookmark@0.1.0 --registry=https://npm.pkg.github.com`. Original code-only inventory, actual browser and publication verification passed in [Actions 51746277080](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51746277080). The component was directly checked in the [nine-control live gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=a7961ee). License: original code MIT only.
