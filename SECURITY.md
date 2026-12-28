# Security policy

Witch Letter Atelier has a historical verified public production umbrella v1.0.0 and 97 original native controls. The published versions and prior previews are immutable. Security reports of affected historical versions are welcome; no permanent support contract, SLA or blanket assurance is implied by a production label. Review current source and actual installed version separately.

## Reporting

Report suspected vulnerabilities through GitHub's private vulnerability reporting interface when enabled. If unavailable, contact the maintainer privately to request a secure reporting channel. Do not post credentials, private data, working exploits, or third-party sensitive information in a public issue.

Include affected file or component, revision, expected behavior, observed effect, minimal reproduction steps using non-sensitive fictional data, and relevant environment details. Provide enough information for maintainers to assess the impact without exposing secrets.

## Threat model

The library is intended as client-side reusable controls. Its public properties and event details can contain untrusted application data; treat them as text, not HTML or executable code. Components must not fetch remote data, access credentials, record personal correspondence, or create hidden global side effects. Consumer applications remain responsible for authentication, authorization, server-side validation, and data retention.

Keep dependencies limited and independently audit any additions. Do not weaken test, secret scanning, repository protections or package provenance checks to make a release pass.

## Incident handling

Maintain a private record while reproducing a report and determine affected scope. Fix root causes, add regression checks, and verify behavior before public disclosure or release. If a fix is incomplete, communicate its actual limits and avoid claiming the risk was removed. Never commit secrets, private reports, or credential material to the repository.


## Distribution and integrity incident boundary

The verified v1.0.0 aggregate release contains 98 registry tarballs and two integrity manifests. A proposed individual release uses its exact matching original asset, not current source repack. Report actual package identity, version, SHA-256, SHA-512 integrity, byte length and manifest/export discrepancy if relevant. Existing tags/versions/assets must not be replaced or republished. Root source documentation is not a new installed version. Never touch the historical publication request markers or trigger their publishing workflows for documentation or individual release preparation. Personal/organization npm candidates are offline only; no npm contact/staging/approval bypass authorized.

Host applications own authentication, storage, external messages, contacts, transactions and booking; custom events may contain untrusted text supplied by host. Use safe text, validate and clone as appropriate. User-driven event versus silent property updates matter; disabled UI is not an authorization barrier. Verify actual connected/disconnected lifecycle and independent instances. Do not log real addresses, signatures, correspondence, dates or private records. Decorative geometry, budgets, delivery and route controls are local fictional models, not guidance to perform real services. No audio or media is included.

For a block or compromised archive, preserve actual evidence privately, stop unverified external action and inspect exact source/version/asset before correction. Do not retry historical publisher or overwrite material. [Release provenance](docs/RELEASE-PROVENANCE.md), [Privacy](docs/PRIVACY.md), [Distribution](docs/DISTRIBUTION.md).

## Source audit limitations (not demonstrated vulnerabilities)

Source audit identified event-name declarations incomplete in portions of the typed API, host collection-size limits absent in some public setters and Unicode segmentation fallbacks. Treat untrusted data defensively, bound external input size/collection lengths and explicitly narrow event detail before use. Letter Composer and Text Preview Truncation can process a raw long string before display cap; fallback counts code points, not full graphemes. Some source-built static innerHTML templates may have compatibility limits with strict Trusted Types host policies; do not weaken such policy. See [installation limitations](docs/INSTALLATION.md#known-integration-limits-in-the-verified-source). No actual vulnerability has been demonstrated from these source findings; no runtime or manifest changed, and no new release asserted.
