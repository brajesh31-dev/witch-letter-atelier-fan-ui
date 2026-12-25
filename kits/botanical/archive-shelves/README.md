# Archive Shelves

Filter a caller-defined local folio collection across multiple inclusive OR category facets.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-archive-shelves ></wla-archive-shelves>
```

## Public component interface

Assign items to an array of at most 300 unique nonempty ids, titles and nonempty categories. categories lists distinct labels. filters accepts/returns cloned existing categories; zero selected means all. matches returns cloned records and inclusive OR matching when filters active. A user filter edit emits bubbling composed wla-shelves-change containing previous/filters and matchedIds. Disabled prevents user selection. Programmatic assignment is silent.

## Accessibility, customization and lifecycle

Native checkboxes with category labels, a clear button and live count output provide keyboard access and distinguish empty results. Folio display is a semantic list styled as archive shelves; safe literal text, no HTML injection. Title/default slots, panel/status/shelves parts. No external lookup or storage.

## Verification

Test independent filter state, multiple category OR behavior, clear, literal caller data, disabled controls, empty result state and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-archive-shelves --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
