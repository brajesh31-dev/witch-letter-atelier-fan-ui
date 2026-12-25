export interface IndexEntry {id:string;title:string}
export interface IndexGroup {letter:string;entries:IndexEntry[]}
export declare class WlaIndexNavigator extends HTMLElement { entries:IndexEntry[]; readonly groups:IndexGroup[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-index-navigator": WlaIndexNavigator } }
