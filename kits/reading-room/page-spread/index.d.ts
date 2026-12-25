
export declare class WlaPageSpread extends HTMLElement { pages:string[]; page:number; layout:"single"|"double"; readonly visiblePages:number[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-page-spread": WlaPageSpread } }
