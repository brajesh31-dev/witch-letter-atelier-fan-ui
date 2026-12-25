export interface ChapterSearchItem {id:string;title:string;excerpt:string}
export declare class WlaChapterSearch extends HTMLElement { chapters:ChapterSearchItem[];query:string;readonly matchedChapters:ChapterSearchItem[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-chapter-search": WlaChapterSearch } }
