export interface PickupItem {id:string;label:string}
export interface PickupChange {action:"advance"|"undo";item:PickupItem;waiting:PickupItem[];completed:PickupItem[]}
export class WlaPickupQueue extends HTMLElement {items:PickupItem[];readonly waiting:PickupItem[];readonly completed:PickupItem[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-pickup-queue":WlaPickupQueue} interface HTMLElementEventMap {"wla-pickup-change":CustomEvent<PickupChange>}}
