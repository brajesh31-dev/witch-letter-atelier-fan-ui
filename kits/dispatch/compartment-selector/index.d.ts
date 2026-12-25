export interface Compartment {id:string;label:string;capacity:number;available:boolean}
export declare class WlaCompartmentSelector extends HTMLElement { items:Compartment[]; required:number; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-compartment-selector": WlaCompartmentSelector } }
