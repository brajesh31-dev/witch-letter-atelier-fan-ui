export interface TimerChange {action:"start"|"pause"|"reset";running:boolean;elapsed:number}
export class WlaReadingTimer extends HTMLElement {readonly elapsed:number;readonly running:boolean;disabled:boolean;start():void;pause():void;reset():void}
declare global {interface HTMLElementTagNameMap {"wla-reading-timer":WlaReadingTimer} interface HTMLElementEventMap {"wla-reading-timer-change":CustomEvent<TimerChange>}}
