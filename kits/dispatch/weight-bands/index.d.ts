export interface WeightBand {id:string;label:string;max:number}
export declare class WlaWeightBands extends HTMLElement { bands:WeightBand[]; weight:number; readonly band:WeightBand|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-weight-bands": WlaWeightBands } }
