export interface MessageStage {id:string;label:string;note:string}
export declare class WlaMessageStatus extends HTMLElement { stages:MessageStage[]; current:string|null; readonly progress:{complete:number;current:string|null;total:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-message-status": WlaMessageStatus } }
