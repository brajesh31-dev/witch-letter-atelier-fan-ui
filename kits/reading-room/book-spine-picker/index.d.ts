export interface FictionalBook {id:string;title:string;detail:string;cover:string;available:boolean}
export declare class WlaBookSpinePicker extends HTMLElement { books:FictionalBook[]; selected:string|null; readonly book:FictionalBook|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-book-spine-picker": WlaBookSpinePicker } }
