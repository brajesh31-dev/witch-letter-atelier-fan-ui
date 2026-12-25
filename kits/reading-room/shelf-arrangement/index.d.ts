export interface Shelf {id:string;label:string;capacity:number}
export interface ShelfBook {id:string;title:string;shelf:string}
export interface ShelfLayout {shelves:Shelf[];books:ShelfBook[]}
export interface ShelfCount {id:string;used:number;capacity:number}
export declare class WlaShelfArrangement extends HTMLElement { layout:ShelfLayout;readonly shelfCounts:ShelfCount[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-shelf-arrangement": WlaShelfArrangement } }
