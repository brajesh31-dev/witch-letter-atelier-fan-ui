export interface WorkroomTask {id:string;label:string;requires:string[]}
export declare class WlaWorkroomChecklist extends HTMLElement { tasks:WorkroomTask[];completed:string[];readonly blocked:string[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-workroom-checklist": WlaWorkroomChecklist } }
