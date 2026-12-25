# Reader Settings — API and state

## Context and public behavior

Use in a reader preferences panel to preview typography in one local instance. Changes to sample font size, line height and spacing should not globally modify the application.

`settings` accepts partial config and returns normalized full object: fontSize integer12–28px, lineHeight120–200% step10, spacing0–3px step.25, face serif/sans/mono. Defaults fallback; reset, disabled. `wla-reader-settings-change` {field,previous,settings}; assignments silent.

## Exact typed surface

The module registers `wla-reader-settings`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ReaderAppearance {fontSize:number;lineHeight:number;spacing:number;face:"serif"|"sans"|"mono"}
export interface ReaderSettingsChange {field:keyof ReaderAppearance|"reset";previous:ReaderAppearance;settings:ReaderAppearance}
export class WlaReaderSettings extends HTMLElement {get settings():ReaderAppearance;set settings(value:Partial<ReaderAppearance>);disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reader-settings":WlaReaderSettings} interface HTMLElementEventMap {"wla-reader-settings-change":CustomEvent<ReaderSettingsChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture font22→companion16, event field fontSize. Spacing1.25 applies --tracking 1.25px; face mono. Set font999,lineHeight100,bad face→28/120/serif silently. Disabled ignored, Reset→16 spacing0, reconnect lineHeight180 one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reader-settings/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
