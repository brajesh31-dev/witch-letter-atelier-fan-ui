export interface ScheduleBlock {id:string;title:string;start:string;end:string}
export interface ScheduleChange {action:"add"|"remove";id:string;previous:ScheduleBlock[];blocks:ScheduleBlock[];totalMinutes:number;overlapPairs:number}
export class WlaDaySchedule extends HTMLElement {blocks:ScheduleBlock[];readonly totalMinutes:number;readonly overlapPairs:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-day-schedule":WlaDaySchedule} interface HTMLElementEventMap {"wla-schedule-change":CustomEvent<ScheduleChange>}}
