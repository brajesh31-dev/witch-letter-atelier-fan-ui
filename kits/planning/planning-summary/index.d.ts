export interface SummaryTask {id:string;label:string;status:"todo"|"doing"|"done"}
export interface SummaryCounts {all:number;todo:number;doing:number;done:number}
export declare class WlaPlanningSummary extends HTMLElement { tasks:SummaryTask[]; filter:"all"|"todo"|"doing"|"done"; readonly counts:SummaryCounts; readonly visible:SummaryTask[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-planning-summary": WlaPlanningSummary } }
