export interface InventoryItem {id:string;label:string;quantity:number;min:number;max:number}
export interface InventoryChange {id:string;previous:number;quantity:number;total:number}
export class WlaInventoryEditor extends HTMLElement {items:InventoryItem[];readonly total:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-inventory-editor":WlaInventoryEditor} interface HTMLElementEventMap {"wla-inventory-change":CustomEvent<InventoryChange>}}
