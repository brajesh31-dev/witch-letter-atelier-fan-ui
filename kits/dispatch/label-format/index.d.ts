export interface LabelTemplate {id:string;label:string;width:number;height:number}
export declare class WlaLabelFormat extends HTMLElement { formats:LabelTemplate[]; selected:string|null; readonly format:(LabelTemplate & {aspectRatio:number})|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-label-format": WlaLabelFormat } }
