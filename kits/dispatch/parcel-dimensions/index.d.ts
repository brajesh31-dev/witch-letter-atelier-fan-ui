export interface Dimensions {length:number;width:number;height:number}
export declare class WlaParcelDimensions extends HTMLElement { unit:"cm"|"in"; dimensions:Dimensions; readonly volume:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-dimensions": WlaParcelDimensions } }
