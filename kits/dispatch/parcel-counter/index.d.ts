export interface ParcelCountConfiguration {min:number;max:number;step:number;count:number}
export declare class WlaParcelCounter extends HTMLElement { configuration:ParcelCountConfiguration; count:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-counter": WlaParcelCounter } }
