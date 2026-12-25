# Draft Compare

Compare local text revisions using bounded true line-level LCS differences.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-draft-compare before="First&#10;Old&#10;Last" after="First&#10;New&#10;Last"></wla-draft-compare>
```

## Public component interface

Set `before` and `after` strings; LF normalization, 12,000 code-unit and 200-line caps apply. The read-only `changes` getter returns fresh rows (kind same/added/removed and literal text). The LCS algorithm preserves common lines even when content is inserted or removed, not an index-by-index visual imitation. The boolean disabled prevents edits. User input emits composed bubbling wla-draft-compare-change with before, after, previous pair and counts; programmatic changes are silent.

## Accessibility, customization and lifecycle

Two native labeled textareas plus explicit “added”, “removed” and “unchanged” text provide access independently of color and strike-through. Title/default slots, panel/diff/status parts; content uses text nodes only. No persistence or remote comparisons. Bounded input limits computational cost.

## Verification

Check an inserted/replaced line, exact unchanged sequence, edits, safe literal text, 200-line limit, independent state, disabled edits and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-draft-compare): `npm install @brajesh31-dev/wla-draft-compare@0.1.0 --registry=https://npm.pkg.github.com`. Exact package inventory, browser fixture and registry publication passed in [Actions 51748697611](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51748697611). Public deployed JS and demo matched browser-tested source; direct interaction was verified on the [fifteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=fbc43a6). License: original code MIT only.

## Native DOM API compatibility correction (v0.2.0)

v0.2.0 uses `beforeText` and `afterText` for text properties, restoring native `Element.before()` and `Element.after()` methods. HTML attributes `before`/`after`, event object fields `before`/`after` and text behavior remain unchanged. The older v0.1.0 archive is retained unchanged and has the historic getter collision. [Public code-only package v0.2.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-draft-compare): `npm install @brajesh31-dev/wla-draft-compare@0.2.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979). Historical v0.1.0 remains unchanged; prior install description above refers to that historical version. The browser contract now asserts actual native DOM method behavior in addition to all previous component interactions.
