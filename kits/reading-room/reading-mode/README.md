# Reading Mode

Choose a local light, sepia, night or device-following palette with actual contrast ratio.

## Installation and usage

Planned code-only package: `npm install @brajesh31-dev/wla-reading-mode --registry=https://npm.pkg.github.com`. Use source until publication is verified.

```html
<script type="module" src="./index.js"></script>
<wla-reading-mode><span slot="title">Reading Mode</span></wla-reading-mode>
```

## Public contract

Mode reflects light, sepia, night or system; invalid attributes fall back to light and invalid property values throw. System resolves using matchMedia and updates only the shadow sample when preference changes. Contrast is computed from WCAG relative luminance for the actual foreground and background palette, not an accessibility certification. Sample text is literal, up to 1,500 characters. Event detail includes action user/system, previous, previousResolved, mode, resolvedMode and actual contrast ratio; explicit property changes are silent.

Programmatic changes are silent unless otherwise noted; supported actual interactions emit bubbling and composed `wla-reading-mode-change` events. Each instance owns separate state and removes listeners on disconnect. Literal text and original local visual state stay inside the shadow DOM. Native controls retain visible focus and keyboard operation; decorative motion follows reduced-motion preference. No remote artwork, fonts, audio or service is called. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The contract fixture exercises two independent instances, actual transitions, meaningful invalid/disabled cases and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-mode/demo.html). MIT applies to original code only.
