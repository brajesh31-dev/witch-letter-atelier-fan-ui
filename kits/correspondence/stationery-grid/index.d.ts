export interface StationeryItem {id:string;label:string;tone:string;disabled?:boolean}
export interface StationeryChange {previous:string[];selected:string[];action:"toggle"|"all"|"none"}
export class WlaStationeryGrid extends HTMLElement {items:StationeryItem[];selected:string[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-stationery-grid":WlaStationeryGrid} interface HTMLElementEventMap {"wla-stationery-change":CustomEvent<StationeryChange>}}
