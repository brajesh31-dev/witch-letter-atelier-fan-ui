export interface RouteLayer {id:string;label:string;color:string;points:[number,number][] }
export declare class WlaRouteLegend extends HTMLElement { layers:RouteLayer[]; visible:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-route-legend": WlaRouteLegend } }
