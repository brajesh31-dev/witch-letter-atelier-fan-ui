# Annotation List

Create, edit and remove local reading notes using stable identifiers.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-annotation-list ></wla-annotation-list>
```

## Public component interface

Assign notes to up to 40 unique nonempty string-ID and nonempty text records; each text is trimmed and capped at 500 code units. Getter clones every row. Add generates an unused stable id; edit preserves the id; remove deletes one exact record. Disabled prevents edits. User operations emit composed bubbling wla-annotation-change with action, id, previous and cloned notes. Programmatic assignment is silent.

## Accessibility, customization and lifecycle

A labeled native textarea, explicit Add/Save, Edit/Remove and Cancel support keyboard and touch. Focus returns to textarea or a remaining control. Notes use literal text nodes plus semantic list markup; no HTML insertion or remote storage. Title slot and panel/notes/status parts.

## Verification

Test trimming, independent note creation, literal safe editing preserving id, removal, disabling, id generation collision handling and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-annotation-list): `npm install @brajesh31-dev/wla-annotation-list@0.1.0 --registry=https://npm.pkg.github.com`. Actual browser fixture, exact code-only inventory and registry publication passed in [Actions 51750503421](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51750503421). Public deployed JS and standalone demo matched the tested source byte-for-byte in the [eighteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=ef41dad). License: original code MIT only.
