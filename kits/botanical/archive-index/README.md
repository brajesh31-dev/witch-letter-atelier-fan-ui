# Archive Index

A searchable stationery-motif chooser. The displayed swatches and tiny pressed-leaf shapes are original code-native decorations; they do not describe edible plants, medicine, or recipes. Consumers can replace them with any safe labels and color swatches.

```html
<script type="module" src="./index.js"></script>
<wla-archive-index value="fern"></wla-archive-index>
```

## API

The `items` property accepts an array of `{id, name, description, color}` objects with nonempty unique ids. It returns cloned data. Colors accept six-digit hex notation only and otherwise use a neutral default. Names and descriptions always render as text. `query` filters the name/description case-insensitively; `value` selects an item by id. A selection stays active when excluded by a search filter. Changing the data set clears the effective selection when its item no longer exists. `disabled` disables search and selection in the instance.

```js
const index = document.querySelector('wla-archive-index');
index.items = [{id:'paper', name:'Cream paper', description:'A warm blank card', color:'#ead7a5'}];
index.query = 'paper';
index.addEventListener('wla-archive-change', ({detail}) => console.log(detail.value, detail.item));
```

User selection dispatches `wla-archive-change`, a bubbling composed event whose detail contains `{value, previous, item}`. Programmatic updates do not emit user selection events. Search input is native, and radio controls provide predictable focus and keyboard use. Live status indicates result count and selection even if the chosen item is filtered out.

Customize via title slot, CSS parts `panel`, `filter`, `result`, `choices`, `status`, and paper/ink token variables. Swatches are not the only identification mechanism: labels and descriptions always remain visible. Reduced motion suppresses decorative movement.

## Package and verification

Public [GitHub Packages v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-archive-index): `npm install @brajesh31-dev/wla-archive-index@0.1.0 --registry=https://npm.pkg.github.com`. Serve the source and open `test.html` for eight behavioral assertions. Hosted browser and code-only artifact verification passed in [Actions run 51743584416](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51743584416). The live preview's first archive was filtered to one Rose result and selected while the second instance remained Fern with four results. No remote image or data dependency is required.
