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

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-shelves): `npm install @brajesh31-dev/wla-archive-shelves@0.1.0 --registry=https://npm.pkg.github.com`. Actual browser fixture, exact code-only inventory and registry publication passed in [Actions 51750503421](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51750503421). Public deployed JS and standalone demo matched the tested source byte-for-byte in the [eighteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=ef41dad). License: original code MIT only.

## Native DOM API compatibility correction (v0.2.0)

v0.2.0 uses `matchedItems` for matched records, restoring native `Element.matches(selector)`. Existing event payload fields and selection/filter semantics are unchanged. The older v0.1.0 archive is retained unchanged and has the historic getter collision. [Public code-only package v0.2.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-shelves): `npm install @brajesh31-dev/wla-archive-shelves@0.2.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979). Historical v0.1.0 remains unchanged; prior install description above refers to that historical version. The browser contract now asserts actual native DOM method behavior in addition to all previous component interactions.
