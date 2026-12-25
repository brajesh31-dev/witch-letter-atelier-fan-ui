# Herbarium Tag Builder

Create and remove local stationery catalog tags with normalized duplicate protection.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-herbarium-tag-builder ></wla-herbarium-tag-builder>
```

## Public component interface

The tags property accepts a string array and returns a fresh normalized array. Empty entries, duplicates under Unicode NFKC and case folding, excess whitespace and entries beyond 20 are removed. Individual labels are capped at 40 code units. Native add rejects empty/duplicate/overflow; remove deletes exactly the selected tag. Disabled prevents edits. User changes emit bubbling composed wla-tag-change with action, tag, previous and tags. Programmatic assignment is silent.

## Accessibility, customization and lifecycle

Labeled text field and submit form support normal keyboard submission, native remove buttons provide descriptive accessible names, and focus returns to neighboring tag or field after removal. Status text describes count and validation messages. Title slot and panel/tags/status parts. Tags remain local fictional catalog labels, not medical or botanical advice.

## Verification

Check whitespace normalization, case-insensitive duplicate rejection, literal text, focus on removing, disabled controls, bounded programmatic arrays and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-herbarium-tag-builder --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
