# Security policy

Witch Letter Atelier is an in-development original component library. No version is presently released or security-supported as a production artifact. Security review of published previews remains welcome.

## Reporting

Report suspected vulnerabilities through GitHub's private vulnerability reporting interface when enabled. If unavailable, contact the maintainer privately to request a secure reporting channel. Do not post credentials, private data, working exploits, or third-party sensitive information in a public issue.

Include affected file or component, revision, expected behavior, observed effect, minimal reproduction steps using non-sensitive fictional data, and relevant environment details. Provide enough information for maintainers to assess the impact without exposing secrets.

## Threat model

The library is intended as client-side reusable controls. Its public properties and event details can contain untrusted application data; treat them as text, not HTML or executable code. Components must not fetch remote data, access credentials, record personal correspondence, or create hidden global side effects. Consumer applications remain responsible for authentication, authorization, server-side validation, and data retention.

Keep dependencies limited and independently audit any additions. Do not weaken test, secret scanning, repository protections or package provenance checks to make a release pass.

## Incident handling

Maintain a private record while reproducing a report and determine affected scope. Fix root causes, add regression checks, and verify behavior before public disclosure or release. If a fix is incomplete, communicate its actual limits and avoid claiming the risk was removed. Never commit secrets, private reports, or credential material to the repository.
