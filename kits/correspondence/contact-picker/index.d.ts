export interface FictionalContact {id:string;name:string;role:string}
export declare class WlaContactPicker extends HTMLElement { contacts:FictionalContact[]; query:string; selected:string|null; readonly contact:FictionalContact|null; readonly matchedContacts:FictionalContact[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-contact-picker": WlaContactPicker } }
