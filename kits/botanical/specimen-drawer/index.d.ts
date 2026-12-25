export interface Specimen { id:string;name:string;note:string;glyph:string; }
export declare class WlaSpecimenDrawer extends HTMLElement { specimens:Specimen[];selected:string|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-specimen-drawer": WlaSpecimenDrawer } }
