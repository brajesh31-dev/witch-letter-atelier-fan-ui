export interface OverlapIntervals {aStart:number;aEnd:number;bStart:number;bEnd:number}
export interface OverlapResult {start:number|null;end:number|null;minutes:number;gap:number;touching:boolean}
export declare class WlaOverlapChecker extends HTMLElement { intervals:OverlapIntervals; readonly overlap:OverlapResult; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-overlap-checker": WlaOverlapChecker } }
