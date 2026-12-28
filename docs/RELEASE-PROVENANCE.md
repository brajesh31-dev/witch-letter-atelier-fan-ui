# Release provenance and individual asset checks

The verified v1.0.0 aggregate release and all 98 public GitHub package names remain immutable: 97 individual controls (91 at 0.1.0; Route Map 0.1.1; Archive Shelves, Contact Picker, Draft Compare, Dispatch Filter and Archive Search Tokens 0.2.0) plus umbrella 1.0.0. The aggregate release contains the 98 exact original registry tarballs and packages.json/SHA256SUMS (100 assets) at tag source ac3257500299eecbb5e15ed9487f8d1e43119dc7. Historical production evidence is release run 51791238376; source docs do not alter published bytes.

## Why immutable bytes matter

Production source documentation records successful hosted release, and the historical trigger marker publication/final-v1.0.0.json records a prior authorized request and pre-publication state, not current result. Do not edit or touch any publication marker, trigger historical publish-pilot/publish-preview-set/final-release workflow or invoke tools/final-release.py (which has registry publish behavior). No new GitHub registry package publication is needed for individual asset releases. Keep original historical tags, previous umbrella and all 98 package versions unchanged.

## Verification checklist per individual

- Read exact existing component manifest and actual name/version; compare latest production release packages.json record for that exact identity.
- Inspect verified production release tag/commit, 100 aggregate assets and SHA256SUMS; use exact original matching tarball from this historical aggregate, not a fresh pack of source docs/runtime.
- Compare recorded archive SHA256, SHA512 integrity and byte length. Verify every archive member is a safe regular package/ path, no duplicate/traversal; manifest name/version/license/exports and strict allowed runtime/types/published documentation/license.
- Candidate tag `<component-slug>-v<actual-version>` and title `Witch Letter Atelier — <actual component name> v<version>`. Check exact tag/release absence, do not overwrite or retag. Verify target source provenance, exact asset bytes and separately authorized destination.
- For an existing identical release, preserve and record actual asset identity; if mismatch or partial state, stop and reconcile evidence rather than retry blindly. Verify actual release tag/source and attached tarball size/digest after authorized creation. No new release claim from a local candidate check.

Report source SHA, exact historical asset identity, candidate tag, expected/actual digest, actual external result and blocked steps. Registry listing/versions remain historical; new release does not republish. Personal/organization npm offline-only separate provenance; no public npm interaction. [Distribution](DISTRIBUTION.md), [Final quality gates](FINAL-QUALITY-GATES.md), [Security](../SECURITY.md).
