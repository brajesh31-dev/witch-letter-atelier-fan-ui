export interface StageHistoryChange {action:"apply"|"undo"|"redo";previous:string;current:string;index:number;history:string[]}
export class WlaStageHistory extends HTMLElement {stages:string[];readonly history:string[];readonly index:number;readonly current:string;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-stage-history":WlaStageHistory} interface HTMLElementEventMap {"wla-stage-history-change":CustomEvent<StageHistoryChange>}}
