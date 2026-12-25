export interface CompletionValue {label:string;completed:number;total:number}
export interface ProgressDifference {aPercent:number;bPercent:number;pointDelta:number;rawDelta:number}
export declare class WlaProgressCompare extends HTMLElement { values:{a:CompletionValue;b:CompletionValue}; mode:"percentage"|"raw"; readonly result:ProgressDifference; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-progress-compare": WlaProgressCompare } }
