export interface TokenArchiveItem {id:string;title:string;tags:string[]}
export declare class WlaArchiveSearchTokens extends HTMLElement { items:TokenArchiveItem[]; tokens:string[]; readonly matchedItems:TokenArchiveItem[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-archive-search-tokens": WlaArchiveSearchTokens } }
