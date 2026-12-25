export interface PressedLeafEntry {id:string;label:string;detail:string}
export declare class WlaPressedLeafAccordion extends HTMLElement { entries:PressedLeafEntry[]; open:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-pressed-leaf-accordion": WlaPressedLeafAccordion } }
