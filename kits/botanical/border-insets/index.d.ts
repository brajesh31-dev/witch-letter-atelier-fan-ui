export interface Insets {top:number;right:number;bottom:number;left:number}
export declare class WlaBorderInsets extends HTMLElement { insets:Partial<Insets>; readonly visibleArea:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-border-insets": WlaBorderInsets } }
