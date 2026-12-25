export interface ReadingNote {id:string;title:string;text:string}
export declare class WlaReadingDrawer extends HTMLElement { notes:ReadingNote[]; readonly selected:string|null; readonly open:boolean; disabled:boolean; show(id:string):boolean; close():void; }
declare global { interface HTMLElementTagNameMap { "wla-reading-drawer": WlaReadingDrawer } }
