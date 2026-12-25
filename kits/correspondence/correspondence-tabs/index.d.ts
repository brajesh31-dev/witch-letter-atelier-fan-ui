export interface CorrespondenceTab {id:string;label:string;text:string;disabled?:boolean}
export declare class WlaCorrespondenceTabs extends HTMLElement { items:CorrespondenceTab[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-correspondence-tabs": WlaCorrespondenceTabs } }
