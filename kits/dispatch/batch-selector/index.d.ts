export interface BatchParcel {id:string;label:string;grams:number;available:boolean}
export declare class WlaBatchSelector extends HTMLElement { parcels:BatchParcel[];limit:number;selected:string[];readonly totalGrams:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-batch-selector": WlaBatchSelector } }
