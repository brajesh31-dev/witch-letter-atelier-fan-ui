export interface FlowerMonth {month:number;label:string;note:string;color:string}
export declare class WlaFlowerCalendar extends HTMLElement { entries:FlowerMonth[]; month:number; readonly entry:FlowerMonth; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-flower-calendar": WlaFlowerCalendar } }
