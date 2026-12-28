# Consumer troubleshooting and exact version evidence

Use actual installed package version and its component contract; new source docs are not packaged historical updates. Distinguish source demo, published registry artifact, aggregate release asset and proposed individual release.

| Observed symptom | Check actual cause |
|---|---|
| Bare package specifier not resolved | Browser needs import map/bundler; local modules need HTTP, not file URLs |
| Custom tag unknown | Correct module imported and unique registered tag; await customElements.whenDefined |
| Duplicate or conflicting registration | Avoid mixing multiple versions of same tag or redundant differing individual and umbrella definitions |
| No emitted event on property update | Most programmatic setting is silent, user native interaction emits composed event; Timer methods explicit exception |
| Disabled UI still changed through JS | Host API may permit programmatic assignment per component; UI isn't authorization boundary |
| App CSS not affecting control | Shadow DOM isolates private selectors; documented parts/slots/tokens only |
| Companion state changes unexpectedly | Separate host instances, don't assign shared state improperly; verify public state and event target |
| Timer ticking unexpectedly after removed element | Check actual connected/disconnected lifecycle and exact installed version; documented disconnect should freeze |
| Capacity or task prerequisite invalid | Inspect exact component required properties, validated bounds and cloned event; do not infer actual booking or user eligibility |
| Custom event inferred as generic Event | Runtime event may lack declaration name mapping; use documented event and explicit typed narrowing/validated detail |
| Long text or collection slow | Bound raw host input/rows before assignment; some setters lack explicit array length caps; Intl.Segmenter fallback differs for graphemes |
| Strict Trusted Types policy blocks template | Static source template innerHTML may need host compatibility review; do not disable security policy |
| Declaration collision | Use actual umbrella v1.0.0 explicit DrawerSpecimen and ChecklistTask aliases, not two old colliding package types |
| GitHub install unavailable | Scope registry config, exact historical version and authorized read scope; no public npm fallback or exposed tokens |
| Source README newer than tarball | Published bytes immutable; 485 guide files source only; compare historical archive checksum |
| Individual release absent | Proposed exact existing tarball attachments only; local archive not public release, no republish |
| Gallery search or direct demo stale | Exact Pages deployment run/commit, canonical actual demo URL, current catalog and sitemap, not merely source commit |

For regression provide exact package/version/source SHA, observed browser, viewport, motion settings, synthetic data, event detail types and expected/actual public model. Include focus state and independent instance behavior, avoid private shadow selectors except diagnostic inspection and no real correspondence, student records, finances or navigation. [Installation](INSTALLATION.md), [Accessibility](ACCESSIBILITY.md), [Support](../SUPPORT.md), [Privacy](PRIVACY.md), [Release provenance](RELEASE-PROVENANCE.md).
