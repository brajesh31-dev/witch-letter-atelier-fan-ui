export type ReadingMode='light'|'sepia'|'night'|'system';
export type ResolvedReadingMode='light'|'sepia'|'night';
export declare class WlaReadingMode extends HTMLElement { mode:ReadingMode;readonly resolvedMode:ResolvedReadingMode;readonly contrast:number;text:string;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reading-mode": WlaReadingMode } }
