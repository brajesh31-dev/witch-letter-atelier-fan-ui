export interface InkColor {id:string;label:string;hex:string}
export interface InkResult extends InkColor {paper:string;ratio:number;normalTextPass:boolean}
export declare class WlaInkSwatch extends HTMLElement { swatches:InkColor[]; paper:string; selected:string|null; text:string; readonly result:InkResult|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-ink-swatch": WlaInkSwatch } }
