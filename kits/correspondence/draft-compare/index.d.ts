export type RevisionKind="same"|"added"|"removed";
export interface RevisionLine {kind:RevisionKind;text:string}
export interface DraftCompareChange {before:string;after:string;previous:{before:string;after:string};counts:{same:number;added:number;removed:number}}
export class WlaDraftCompare extends HTMLElement {before:string;after:string;readonly changes:RevisionLine[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-draft-compare":WlaDraftCompare} interface HTMLElementEventMap {"wla-draft-compare-change":CustomEvent<DraftCompareChange>}}
