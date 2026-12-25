export type DispatchStatus = "ready"|"held"|"sent"|"draft"
export interface DispatchFilterRecord {id:string;label:string;status:DispatchStatus}
export declare class WlaDispatchFilter extends HTMLElement { records:DispatchFilterRecord[]; filters:DispatchStatus[]; readonly matchedRecords:DispatchFilterRecord[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-dispatch-filter": WlaDispatchFilter } }
