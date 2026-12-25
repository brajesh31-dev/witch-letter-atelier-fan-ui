export interface ArchiveItem { id:string; name:string; description:string; color:string }
export interface ArchiveChangeDetail { value:string; previous:string; item:ArchiveItem }
export class WlaArchiveIndex extends HTMLElement {
  items:ArchiveItem[];
  query:string;
  value:string;
  disabled:boolean;
}
declare global {
  interface HTMLElementTagNameMap {'wla-archive-index':WlaArchiveIndex}
  interface HTMLElementEventMap {'wla-archive-change':CustomEvent<ArchiveChangeDetail>}
}
