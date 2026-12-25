export interface StorageSlot {id:string;label:string;capacity:number;occupied:number}
export interface SlotTotals {capacity:number;occupied:number;remaining:number}
export declare class WlaSlotCapacityMeter extends HTMLElement { slots:StorageSlot[];readonly totals:SlotTotals;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-slot-capacity-meter": WlaSlotCapacityMeter } }
