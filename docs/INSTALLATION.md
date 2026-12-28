# Installation and native module integration

The verified historical production umbrella is @brajesh31-dev/witch-letter-atelier-ui@1.0.0. Individual `@brajesh31-dev/wla-<slug>` versions vary by actual release; use exact mapping in [README Distribution](../README.md#distribution). Existing 98 GitHub package names are public historical records, not a promise anonymous registry clients all work without auth. Use only your authorized GitHub Packages read access and scope registry; do not commit credentials or expose them in browser.

For an existing verified individual package, the published historical install example is:

    npm install @brajesh31-dev/wla-seal-press@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Alternatively use the existing umbrella and one subpath import from a bundler that resolves exports:

    import '@brajesh31-dev/witch-letter-atelier-ui/seal-press';

These are alternative import forms. Do not import conflicting installed definitions of the same tag into one document. A bare package import requires bundler or a suitable local import map, not automatically available via file URL. For authorized source-only experimentation run:

    python3 -m http.server 8000 --bind 127.0.0.1

Open source demo [Seal Press](../kits/correspondence/seal-press/demo.html), or create host markup under authorized local dev directory with source module URL. Do not serve arbitrary node_modules or directories containing credentials.

## Native independent state

Seal Press [public declaration](../kits/correspondence/seal-press/index.d.ts) has sealed, disabled, recipient and wla-seal-change event detail sealed/previous/recipient. Use host-owned fictional text and public API; programmatic assignments are silent, user-driven button activation dispatches composed bubbling event. Named title slot and default note slot, trigger/status parts documented. This example assumes bundler import resolution:

```html
<wla-seal-press id="first" recipient="Paper sample A">
  <span slot="title">Local paper closure</span>
</wla-seal-press>
<wla-seal-press id="second" recipient="Paper sample B"></wla-seal-press>
<output id="result"></output>
<script type="module">
  import '@brajesh31-dev/wla-seal-press';
  const first = document.querySelector('#first');
  const second = document.querySelector('#second');
  first.sealed = true;
  second.sealed = false;
  first.addEventListener('wla-seal-change', event => {
    document.querySelector('#result').textContent =
      event.detail.sealed ? 'First is sealed' : 'First is open';
  });
</script>
```

Inspect the first native user toggle and second state stays independent. No actual postal dispatch, seal authority, signatures or service; no external effects. This is documented integration behavior, not a new observed browser pass. Avoid private shadow DOM selectors; override documented CSS parts and slots, evaluate visual contrast/focus independently.

Reading Timer [type](../kits/reading-room/reading-timer/index.d.ts) exposes readonly elapsed/running, disabled and start/pause/reset. Unlike silent property setters, explicit public transition methods emit documented wla-reading-timer-change with action/running/elapsed. Disconnect freezes elapsed timing; reconnect must not multiply listener/timer resources. No automatic action or real scheduling. Verify independent instances via own host code and exact installed version.

## Source versus installed version

The original 485 source-only guides and new root docs remain repository guidance. Do not assume every source detail exists in any past installed version. Use exact historical individual public version and declaration; inspect export map and asset digest, actual import resolution and constructor registration. Existing original package payload includes original runtime/types, package README, license and manifest only; component demos and detailed guides remain source-only. New individual GitHub release attachments reuse matching original registry archives from v1.0.0 aggregate, never repack them to reflect current docs. Public npm staging deferred; personal and organization candidate preparation offline only. [Distribution](DISTRIBUTION.md), [Troubleshooting](TROUBLESHOOTING.md), [Architecture](ARCHITECTURE.md).


## Known integration limits in the verified source

Existing declarations expose component properties and data interfaces. Two separate source audit batches found runtime event names lacking corresponding declarations: 43 of 59 eventful controls in one reviewed batch, 26 of 37 in the other. This does not establish missing runtime events; it means the installed type declarations do not always provide typed inference for that custom event name. Read actual component API and JS contract rather than inventing an HTMLElementEventMap extension. A consumer listener may explicitly narrow an Event to a CustomEvent and validate detail fields before use; do not claim unsupported typed overloads. For example, the Slot Capacity Meter JS emits wla-slot-capacity-change while its existing type file declares properties but not a name-specific listener overload. In a host TypeScript module that already imported the component:

```ts
const slot = document.querySelector("wla-slot-capacity-meter");
slot?.addEventListener("wla-slot-capacity-change", (event: Event) => {
  if (!(event instanceof CustomEvent)) return;
  const detail: unknown = event.detail;
  if (typeof detail !== "object" || detail === null ||
      !("id" in detail) || typeof detail.id !== "string" ||
      !("occupied" in detail) || typeof detail.occupied !== "number") return;
  // Host observes validated local model values; no external action.
  console.log(detail.id, detail.occupied);
});
```

Use actual installed declaration/runtime version, and validate any additional fields you consume against component API. Historical archive declarations remain unchanged.

Host should bound collection sizes before setting large external input arrays: archive-index.items, stationery-grid.items, dispatch-window.slots, route-sequence.stops and herbarium-matrix.blocked lack explicit collection length caps in audited runtime; inventory-editor row count and label length also need host limits. Avoid untrusted huge values and measure actual workload. This is not a demonstrated vulnerability or a fixed issue.

Letter Composer and Text Preview Truncation use Intl.Segmenter when available; fallback Array.from counts Unicode code points, not full grapheme clusters (e.g. joined emoji or combining marks can differ). Very long raw attribute/text can be processed before truncation; bound raw input size at host, not just displayed character limit. Some static component templates use innerHTML with fixed source-defined literals; host applications enforcing strict Trusted Types should test policy compatibility in intended environment, not disable policy or treat source content as externally trusted. No user HTML is intended by the contract. These known resource/compatibility boundaries are not demonstrated vulnerabilities, not new runtime fixes and no historical package changes implied.
