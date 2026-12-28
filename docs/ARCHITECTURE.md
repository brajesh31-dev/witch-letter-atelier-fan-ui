# Native component architecture

Witch Letter Atelier is a small, dependency-light custom element library with an explicit split between app integration and the gallery. The planned collection has 97 distinct interactions. The gallery never increases the completed count based on a roadmap entry, a duplicate visual skin, or a mockup alone.

## Component boundary

Each independently packaged control has a unique `wla-*` tag, a class export, a dedicated folder, an isolated Shadow DOM template, native controls where they are the best semantic fit, and public properties/attributes/events as documented in its own README. The static template is declared once at module evaluation; each constructor clones its content. Private instance state lives on the instance rather than shared mutable module scope. Default arrays and objects are copied before use.

## Data ownership and state transitions

A component may expose local state through a getter, but consumers should receive a fresh shallow copy of public arrays or records, preventing accidental mutation of internal arrays. Validate new caller data before replacing existing state. For example, row identifiers must be unique, durations must use validated local time values, and numeric bounds must reject nonfinite values. Text labels are inserted using textContent, never caller-supplied HTML.

Programmatic settings and user activation are intentionally different paths. Programmatic assignments generally synchronize UI silently, whereas native user input emits a bubbling composed event. Event details contain before/after values rather than requiring a consumer to inspect private shadow trees. The timer's explicit public methods are an exception by contract: invoking a state transition emits its event. Component README files document these distinctions and exact payload names. Consumers can record event values in their own application, but the library does not perform remote storage or send correspondence.

## Lifecycle and accessibility

Connected event handlers are scoped with an AbortController and cleaned up on disconnect. Stateful resources, such as elapsed time intervals, are stopped on disconnect. On reattachment, controllers are fresh; listeners do not multiply. Public native controls preserve keyboard access, and components use explicit focus recovery after rerendering lists where meaningful. Where selecting data results in a decorative visual change, status text and native checked state provide the semantic result independently of that decoration.

Native Shadow DOM isolates each instance's IDs and styles. Theme variables and documented CSS parts provide controlled styling points. Host applications can override these without relying on private structure; they should verify modified contrast and focus behavior. Reduced motion rules remove nonessential temporal transforms and leave state fully interpretable.

## Source, gallery, and package boundaries

`kits/<family>/<control>/index.js` contains the independent implementation; companion files document its types, license, demo, and browser behavior. The umbrella module exports independent component constructors and is tested in an actual browser fixture. Its package manifest lists exact permitted code and documentation paths. GitHub Pages is a demonstration surface, not the package; its workflow copies only verified entry points and demos. Test fixtures, release automation, and the roadmap remain repository source rather than accidentally appearing as package payload.

Each individual package has its own license and explicit file allowlist. Packages do not include third-party franchise artwork, protected music, or confidential assets. Original code-native shapes and decoration are implemented in CSS/SVG or DOM; externally authored visual or audio assets would require separate provenance and permission checks and are not part of these code-only artifacts.

## Example integration

```html
<wla-stationery-grid id="desk"></wla-stationery-grid>
<script type="module">
  import '@brajesh31-dev/witch-letter-atelier-ui/stationery-grid';
  const desk = document.querySelector('#desk');
  desk.items = [
    { id: 'paper-a', label: 'Ivory sheet', tone: '#f5e5c8' },
    { id: 'paper-b', label: 'Sage card', tone: '#c3cfaf' }
  ];
  desk.addEventListener('wla-stationery-change', event => {
    console.log(event.detail.selected);
  });
</script>
```

The bare package specifier requires a configured JavaScript bundler or suitable import map. For plain HTML without either, import the standalone component source module from the project's verified path. The documented GitHub registry installation commands use the public project scope and may require an authorized GitHub token depending on the client configuration; never commit such a token.


## Historical archive versus source guides

The 485 reviewed source-only guides provide expanded state, installation, accessibility, troubleshooting and worked examples; their exact catalog is immutable in this maintenance pass. Source root documentation can change without repacking published assets. Each historical individual archive uses the explicit four-file allowlist plus manifest; umbrella lists 97 independent export paths, original runtimes/types and approved published README/license files. Do not infer current docs are installed bytes. Proposed individual release attachments reuse matching archive bytes from immutable aggregate v1.0.0. Consumer examples can be run against authorized installed versions independently; see [Installation](INSTALLATION.md), [Troubleshooting](TROUBLESHOOTING.md).

No outbound services or audio; host owns actual application actions, personal data, authorization and independent policy. Abstract route, address, date, money and equipment controls are local demonstrations, not actual navigation, postal/financial, booking or official service.
