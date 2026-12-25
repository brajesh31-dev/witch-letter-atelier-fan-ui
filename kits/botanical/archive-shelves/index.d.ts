export interface ArchiveShelfItem {id:string;title:string;category:string}
export interface ShelvesChange {previous:string[];filters:string[];matchedIds:string[]}
export class WlaArchiveShelves extends HTMLElement {items:ArchiveShelfItem[];filters:string[];readonly categories:string[];readonly matchedItems:ArchiveShelfItem[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-archive-shelves":WlaArchiveShelves} interface HTMLElementEventMap {"wla-shelves-change":CustomEvent<ShelvesChange>}}
