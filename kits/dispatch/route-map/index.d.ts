export interface RouteGraph {nodes:{id:string;label:string;x:number;y:number}[];edges:[string,string][]}
export declare class WlaRouteMap extends HTMLElement { graph:RouteGraph; selected:string|null; readonly neighbors:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-route-map": WlaRouteMap } }
