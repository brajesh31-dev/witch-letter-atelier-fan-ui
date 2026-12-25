export type FoldPattern="half"|"tri"|"accordion";
export interface FoldChange {previous:{pattern:FoldPattern;folded:boolean};action:"pattern"|"fold";pattern:FoldPattern;folded:boolean;panelCount:number}
export class WlaFoldLayout extends HTMLElement {pattern:FoldPattern;folded:boolean;readonly panelCount:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-fold-layout":WlaFoldLayout} interface HTMLElementEventMap {"wla-fold-change":CustomEvent<FoldChange>}}
