export interface DispatchRow { id:string;destination:string;date:string;parcels:number; }
export interface DispatchSort { key:'destination'|'date'|'parcels';direction:'ascending'|'descending'; }
export declare class WlaSortableDispatchTable extends HTMLElement { rows:DispatchRow[];sort:DispatchSort;readonly orderedRows:DispatchRow[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-sortable-dispatch-table": WlaSortableDispatchTable } }
