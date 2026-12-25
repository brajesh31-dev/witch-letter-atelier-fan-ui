export interface ReadingPositionChange {previous:number;position:number;action:"slider"|"previous"|"next";line:string}
export class WlaReadingRuler extends HTMLElement {lines:string[];position:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reading-ruler":WlaReadingRuler} interface HTMLElementEventMap {"wla-reading-position-change":CustomEvent<ReadingPositionChange>}}
