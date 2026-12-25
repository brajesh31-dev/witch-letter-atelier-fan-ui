export interface BookplateValue {title:string;subtitle:string;border:"botanical"|"stamped"|"plain"}
export declare class WlaBookplateEditor extends HTMLElement { value:Partial<BookplateValue>; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-bookplate-editor": WlaBookplateEditor } }
