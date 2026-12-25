export type WorkroomStatus="waiting"|"active"|"done";
export interface WorkroomTask {id:string;title:string;status:WorkroomStatus}
export interface WorkroomChange {task:WorkroomTask;previous:WorkroomStatus;status:WorkroomStatus}
export class WlaWorkroomBoard extends HTMLElement {tasks:WorkroomTask[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-workroom-board":WlaWorkroomBoard} interface HTMLElementEventMap {"wla-workroom-change":CustomEvent<WorkroomChange>}}
