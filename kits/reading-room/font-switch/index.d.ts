export type FontChoice='serif'|'sans'|'mono'|'slab';
export declare class WlaFontSwitch extends HTMLElement { styleChoice:FontChoice;text:string;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-font-switch": WlaFontSwitch } }
