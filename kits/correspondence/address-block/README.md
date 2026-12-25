# Address Block

Enter a structured fictional recipient address and view a literal envelope label preview.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-address-block ></wla-address-block>
```

## Public component interface

The address property accepts a partial object with recipient, street, city, postal and region strings; getter returns a fresh complete object. Recipient, street and city must be nonblank; missing is a read-only array and valid reflects completion. Postal code and region are optional and not jurisdiction-validated. Strings are normalized to one line and individually capped. User changes or clear emit bubbling composed wla-address-change with previous, address, field, valid and missing. Programmatic assignments silent; disabled prevents edits. This is fictional local text, not a shipping API or address verification service.

## Accessibility, customization and lifecycle

Native input labels indicate required fields, set aria-required/aria-invalid, and visible status lists missing fields. The envelope preview renders literal text only. Clear button retains native keyboard support. Title slot and panel/envelope/address/status parts. No persistence, external sharing or personal information needed.

## Verification

Check all three required fields, independent instance validity, literal preview text, programmatic silent changes, disabled and clear and reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-address-block): `npm install @brajesh31-dev/wla-address-block@0.1.0 --registry=https://npm.pkg.github.com`. Actual hosted browser fixture, exact package inventory, and registry publication passed in [Actions 51754011874](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51754011874). Deployed JS and demo match the hosted-tested source byte-for-byte in the [twenty-seven-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=3850b5d). License: original code MIT only.
