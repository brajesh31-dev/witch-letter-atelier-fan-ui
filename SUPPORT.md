# Support and troubleshooting

Witch Letter Atelier is an independent original web-component design study. The public gallery demonstrates reusable local controls and does not connect to actual postal, contact, financial, booking, or shipping services. We do not operate a staffed support service or promise response times.

## Choose the right place

- For installation, package names, registry versions, and standalone examples, start with the [repository README](README.md).
- For a broken interaction, use the repository's Bug report template. Include a reproducible local HTML example, the exact component package/version, browser name/version, and expected vs actual behavior.
- For a new component API or accessibility improvement, use the Feature request template. Explain the use case, input/output contract, state behavior, and how it can be tested without private information.
- For potential security problems, use the private reporting process in [SECURITY.md](SECURITY.md). Never post tokens, session cookies, real addresses, private contact details, or actual correspondence.
- For licensing concerns, consult [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE). Original code and third-party names have separate rights boundaries.

## Installation problems

These are scoped GitHub Packages, not public npm packages. Make the registry explicit, for example:

```sh
npm install @brajesh31-dev/wla-seal-press@0.1.0 --registry=https://npm.pkg.github.com
```

If a package needs authentication, configure the scoped registry and an authorized read token in your local environment. Do not place a token in source, screenshots, logs, issues, or a browser bundle. A public registry listing is not proof that arbitrary anonymous package downloads work in every client.

Use a modern browser supporting native custom elements, Shadow DOM, ES modules, and any native element identified in the specific component's guide. Open a local HTTP server, rather than a file:// URL, when testing module imports.

## Runtime, styles, and state

A component registers its unique tag when its module is imported. Import one entry per component or the documented umbrella entry. Each instance owns state; if you want two instances to synchronize, listen to the documented composed event and assign public properties deliberately. Do not rely on private shadow internals.

The component may render inside Shadow DOM while your application styles remain global. Use documented slots, parts and CSS custom properties. Browser developer tools can reveal styles for diagnosis, but internal selectors are not API.

A disabled component prevents user state changes; programmatic state writes may still be permitted by its contract. Most property assignments are silent. Verify whether the host application is waiting on an event that only occurs after real user interaction.

## Accessibility reporting

Describe the path, input method, focus location, visible and spoken labels, browser and assistive technology used. If possible, reproduce with keyboard alone, then touch or pointer. Include reduced-motion preference and viewport width. Do not report a generic claim of compliance based only on automated checks; concrete observations are most useful.

## What happens next

A reproducible report should produce a narrow fix, independently observable browser test, and updated contract where needed. Existing published versions remain immutable. New versions or source fixes receive explicit provenance. Historical production 97-component gallery evidence does not establish a newly changed source deployment; require exact current hosted gates before claiming new verification.


## Installed-version and release questions

Consult [installation](docs/INSTALLATION.md), [distribution](docs/DISTRIBUTION.md) and [troubleshooting](docs/TROUBLESHOOTING.md). GitHub historical version list differs across individuals; umbrella version 1.0.0. Do not assume latest source documentation was packed into any immutable historical archive. Individual release assets are proposed exact original registry bytes, not new registry package versions. No actual new individual release claimed. Personal/organization npm scope forms remain offline-only; do not point scoped clients to public npm to fix GitHub authentication errors.

For metadata or broken demo links see [SEO and Pages](docs/SEO.md); for privacy [local data boundary](docs/PRIVACY.md).
