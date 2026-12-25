export interface PostmarkValue {date:string;time:string}
export declare class WlaPostmarkClock extends HTMLElement { value:PostmarkValue; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-postmark-clock": WlaPostmarkClock } }
