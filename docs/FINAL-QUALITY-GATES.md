# Final quality and release gates

This is an active engineering checklist, not an assertion of a finished 97-component release. The current live count and public registry versions are tracked in the repository README and component roadmap.

## Functional and architectural completeness

- Exactly 97 independent component constructors, each unique tag, stable public API, meaningful distinct operation, independent state, lifecycle, and typed declaration.
- Each has an original standalone demo, independent browser contract including user actions and meaningful negative paths, and documented parts/slots and programmatic state.
- Source-only API guides document state and event contracts, interoperability, known limits, troubleshooting, and accessibility checks; exact reviewed 485-guide [catalog](GUIDE-CATALOG.json) and SHA256/Git blob/byte validation must match actual source. These documents are outside immutable component packages already published at v0.1.0.
- Original illustrations/effects only. No franchise imagery, audio, lyrics, or protected assets.

## Browser quality

- All independent contracts run in an actual browser and aggregate import must instantiate every constructor. The approved isolated TypeScript5.9.3 strict noEmit consumer check and exact one-lock advisory audit must pass separately; no compiler install occurs in package-write job. Static export uniqueness remains mandatory.
- Test desktop and narrow viewports; verify 930, 390, and 320 CSS pixels, reduced motion off/on, keyboard focus, pointer/touch interactions where applicable, actual overflow, invalid input, and multiple isolated instances.
- Record console/runtime errors and unexpected external requests. A failed assertion must remain blocking.
- Verify production Pages artifact, paths, source and standalone demos after deployment. Keep direct URLs stable and derive sitemap from exactly the published catalog.
- Verify metadata, canonical links, robots, category/search navigation, and source-only documentation links.

## Publication and integrity

- Historical immutable v0.1.0 releases remain unchanged. Corrected Route Map v0.1.1 and five native DOM compatibility versions v0.2.0 are separately verified; never republish or pretend amended documentation changes existing tarballs.
- Create final version explicitly only after source and browser gates pass. Pack with exact approved code-only allowlists; generate manifest with package name/version, byte length and SHA-256. Publish the exact verified archive bytes through authorized GitHub Packages and compare registry integrity metadata.
- Attach final original-only package archives, manifest and SHA256SUMS to a new final GitHub release. Preserve the earlier prerelease and tag unchanged.
- Validate all expected 98 public package names (97 individual plus aggregate), live Pages count, final tag/source, and package integrity. Public listing and private registry integrity are separate checks.
- Retain original-source MIT notices, SUPPORT, security and contribution policy, source-only documentation, issue templates and appropriate workflows. Do not create meaningless filler to meet a file-count target.

## Completion status

Each gate must be backed by a specific run, source revision, public result, or artifact. Marking the target as complete requires actual success, not merely implementation or queued deployment. If a gate fails, report its exact observed state and fix it without weakening assertions.
