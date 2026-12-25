export interface EnvelopeItem {id:string;label:string;units:number}
export declare class WlaEnvelopeInsert extends HTMLElement { items:EnvelopeItem[]; selected:string[]; capacity:number; readonly used:number; readonly remaining:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-envelope-insert": WlaEnvelopeInsert } }
