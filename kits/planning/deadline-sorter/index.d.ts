export interface DeadlineItem {id:string;label:string;date:string|null}
export declare class WlaDeadlineSorter extends HTMLElement { items:DeadlineItem[]; direction:"asc"|"desc"; readonly sorted:(DeadlineItem & {valid:boolean})[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-deadline-sorter": WlaDeadlineSorter } }
