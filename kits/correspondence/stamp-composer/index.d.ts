export interface StampValue {monogram:string;shape:"round"|"diamond"|"oval"}
export declare class WlaStampComposer extends HTMLElement { value:Partial<StampValue>; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-stamp-composer": WlaStampComposer } }
