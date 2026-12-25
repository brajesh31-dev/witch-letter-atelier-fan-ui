# Label Format — API and state

## Context and public behavior

Choose an original local label template and inspect proportionally scaled width/height. This is a mock print label preview rather than printing, shipment creation or physical sizing guarantee.

`formats` max100 unique {id,label,width,height}, dimensions5–500 mm; `selected` id|null, readonly `format` template+aspectRatio|null. Empty disables picker/hides preview; uniform scale preserves shape. `disabled`; `wla-label-format-change` {previous,selected,format}; setter silent.

## Exact typed surface

The module registers `wla-label-format`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface LabelTemplate {id:string;label:string;width:number;height:number}
export declare class WlaLabelFormat extends HTMLElement { formats:LabelTemplate[]; selected:string|null; readonly format:(LabelTemplate & {aspectRatio:number})|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-label-format": WlaLabelFormat } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initial ratio1.5; select square→1 while companion1.5; tall→70/105 with height105. Assign literal x width80,height40→ratio2 silently. Empty→null, disabled picker. Reconnect choose y40×80→.5 and third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-format/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
