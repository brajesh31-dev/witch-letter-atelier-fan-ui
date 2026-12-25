export interface StudyPassage {id:string;title:string;text:string;required:boolean}
export interface PassageProgressSummary {required:number;requiredDone:number;optional:number;optionalDone:number}
export declare class WlaPassageChecklist extends HTMLElement { passages:StudyPassage[];completed:string[];readonly summary:PassageProgressSummary;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-passage-checklist": WlaPassageChecklist } }
