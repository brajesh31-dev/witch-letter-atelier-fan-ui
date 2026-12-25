
export declare class WlaTextPreviewTruncation extends HTMLElement { text:string; limit:number; expanded:boolean; readonly count:number; readonly visibleText:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-text-preview-truncation": WlaTextPreviewTruncation } }
