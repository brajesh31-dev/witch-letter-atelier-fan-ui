export interface CalendarMonth {year:number;month:number}
export declare class WlaDeliveryCalendar extends HTMLElement { month:CalendarMonth; available:string[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-delivery-calendar": WlaDeliveryCalendar } }
