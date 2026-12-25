export interface DateRangeChange {start:string;end:string;days:number|null;valid:boolean;previous:{start:string;end:string}}
export class WlaDateRange extends HTMLElement {start:string;end:string;readonly days:number|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-date-range":WlaDateRange} interface HTMLElementEventMap {"wla-date-range-change":CustomEvent<DateRangeChange>}}
