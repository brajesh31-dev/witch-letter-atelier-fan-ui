export interface TimelineChange {start:number;end:number;span:number;endpoint:"start"|"end";previous:{start:number;end:number}}
export class WlaTimelineRange extends HTMLElement {min:number;max:number;start:number;end:number;readonly span:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-timeline-range":WlaTimelineRange} interface HTMLElementEventMap {"wla-timeline-change":CustomEvent<TimelineChange>}}
