export interface ComparedParcel {label:string;length:number;width:number;height:number;grams:number}
export interface ParcelComparison {aVolume:number;bVolume:number;volumeDelta:number;weightDelta:number;lengthDelta:number;widthDelta:number;heightDelta:number}
export declare class WlaParcelCompare extends HTMLElement { parcels:{a:ComparedParcel;b:ComparedParcel}; readonly comparison:ParcelComparison; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-compare": WlaParcelCompare } }
