export interface DestinationPair {destination:string;route:string}
export interface DestinationAxisItem {id:string;label:string}
export interface DestinationMatrix {destinations:DestinationAxisItem[];routes:DestinationAxisItem[];allowed:DestinationPair[]}
export declare class WlaDestinationMatrix extends HTMLElement { matrix:DestinationMatrix;selected:DestinationPair|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-destination-matrix": WlaDestinationMatrix } }
