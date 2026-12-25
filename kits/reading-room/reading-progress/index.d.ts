export declare class WlaReadingProgress extends HTMLElement { total:number;completed:number;readonly percent:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reading-progress": WlaReadingProgress } }
