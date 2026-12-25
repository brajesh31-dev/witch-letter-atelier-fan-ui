export interface Chapter {id:string;title:string;children?:Chapter[]}
export declare class WlaChapterOutline extends HTMLElement { chapters:Chapter[]; selected:string|null; readonly expanded:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-chapter-outline": WlaChapterOutline } }
