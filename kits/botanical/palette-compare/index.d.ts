export interface PaletteChange {foreground:string; background:string; ratio:number; previous:{foreground:string;background:string}}
export class WlaPaletteCompare extends HTMLElement {foreground:string; background:string; readonly ratio:number; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-palette-compare":WlaPaletteCompare} interface HTMLElementEventMap {"wla-palette-change":CustomEvent<PaletteChange>}}
