export interface BookmarkChange {action:"save"|"return"|"clear"|"page"; previous:{page:number;bookmark:number|null};page:number;bookmark:number|null;pages:number}
export class WlaReadingBookmark extends HTMLElement {page:number;pages:number;bookmark:number|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reading-bookmark":WlaReadingBookmark} interface HTMLElementEventMap {"wla-bookmark-change":CustomEvent<BookmarkChange>}}
