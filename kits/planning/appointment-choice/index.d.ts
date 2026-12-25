export interface AppointmentOption {id:string;label:string;start:number;end:number;available:boolean}
export declare class WlaAppointmentChoice extends HTMLElement { options:AppointmentOption[]; selected:string|null; readonly choice:AppointmentOption|null; readonly conflicts:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-appointment-choice": WlaAppointmentChoice } }
