export interface PaperRange {low:number;high:number;minimum:number;maximum:number}
export declare class WlaPaperGauge extends HTMLElement { range:PaperRange; readonly span:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-paper-gauge": WlaPaperGauge } }
