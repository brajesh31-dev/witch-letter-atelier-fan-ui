export interface RouteStop {id:string; label:string}
export interface RouteChange {movedId:string; previous:string[]; order:string[]; from:number;to:number}
export class WlaRouteSequence extends HTMLElement {stops:RouteStop[]; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-route-sequence":WlaRouteSequence} interface HTMLElementEventMap {"wla-route-change":CustomEvent<RouteChange>}}
