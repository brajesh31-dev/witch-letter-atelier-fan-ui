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

Planned code-only package: `npm install @brajesh31-dev/wla-draft-compare --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
