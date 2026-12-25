export interface TaskNoteTask {id:string;label:string}
export interface TaskNote {id:string;task:string;text:string}
export declare class WlaTaskNotes extends HTMLElement { tasks:TaskNoteTask[];notes:TaskNote[];selected:string|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-task-notes": WlaTaskNotes } }
