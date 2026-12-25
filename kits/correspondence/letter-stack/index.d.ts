export interface LetterDraft {id:string;title:string;note:string}
export declare class WlaLetterStack extends HTMLElement { items:LetterDraft[]; order:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-letter-stack": WlaLetterStack } }
