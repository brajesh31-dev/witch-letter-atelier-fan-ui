export interface PriorityLevel {label:string;note:string}
export declare class WlaTaskPriority extends HTMLElement { levels:PriorityLevel[]; level:number; readonly priority:PriorityLevel & {level:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-task-priority": WlaTaskPriority } }
