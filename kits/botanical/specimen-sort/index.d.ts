export interface Specimen {id:string;name:string;category:string;count:number}
export interface Sort {field:"name"|"category"|"count";direction:"asc"|"desc"}
export declare class WlaSpecimenSort extends HTMLElement { rows:Specimen[]; sort:Sort; readonly sortedRows:Specimen[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-specimen-sort": WlaSpecimenSort } }
