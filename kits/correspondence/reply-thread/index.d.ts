export interface ReplyMessage {id:string;sender:string;text:string;replies?:ReplyMessage[]}
export declare class WlaReplyThread extends HTMLElement { messages:ReplyMessage[]; expanded:string[]; readonly visibleIds:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reply-thread": WlaReplyThread } }
