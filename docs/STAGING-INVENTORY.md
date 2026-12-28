# Distribution and offline staging evidence

Sources: audited main baseline `9728abd9a071c46577060b163795ca6bdcf57a88`; immutable aggregate release `v1.0.0` target `ac3257500299eecbb5e15ed9487f8d1e43119dc7`. All 97 original component JS/declarations/licenses/manifests match their existing immutable versions. Historical READMEs differ from later source guides but match exact historical commits. The aggregate's 393 members and 485 individual members independently match historical source. No franchise artwork, media, new guide content or new GitHub registry version is included.

| Distribution | Count | Verified status |
|---|---:|---|
| [GitHub Packages and aggregate archives](STAGING-GITHUB.md) | 98 | Existing public versions verified, exact historical bytes |
| [Organization npm](STAGING-NPM-ORG.md) | 98 | Offline only; not submitted |
| [Personal npm](STAGING-NPM-PERSONAL.md) | 98 | Offline only; not submitted |
| Individual named GitHub releases | 97 | Exact original attachments reviewed, remote release publication not yet verified |

The 196 candidate tarballs passed independent isolated offline installations, 1,560 exact historical payload byte comparisons, 390 Node ESM import target resolutions without execution and 390 exported type target checks. A second deterministic build matched all 396 archive/evidence/inventory/checksum files. Candidate package manifests preserve versions; the personal scope name and both npm registry metadata are the only intended changes. No npm registry access, staging, owner approval or public npm submission was attempted.

Reproduce offline with the exact original archive set from the [immutable release](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/releases/tag/v1.0.0) and the [reviewed local inventory](../publication/individual-release-inventory-v1.json), e.g.:

```sh
python tools/prepare-wla-npm.py --source . --archives /path/to/historical-archives --audit publication/individual-release-inventory-v1.json --output /path/to/fresh-offline-directory
python tools/verify-wla-npm.py --source . --archives /path/to/historical-archives --audit publication/individual-release-inventory-v1.json --output /path/to/fresh-offline-directory
```

The verifier installs only local archives with scripts and audit disabled; no component runtime evaluation. Do not submit or publish these candidates while public npm remains on hold and do not bypass the registry's staging limit or 2FA. See [distribution](DISTRIBUTION.md) and [release provenance](RELEASE-PROVENANCE.md).
