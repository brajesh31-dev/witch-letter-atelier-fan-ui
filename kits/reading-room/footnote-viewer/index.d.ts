export interface Footnote {id:string;label:string;text:string}
export declare class WlaFootnoteViewer extends HTMLElement { passage:string; notes:Footnote[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-footnote-viewer": WlaFootnoteViewer } }
