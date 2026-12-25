export interface ScriptSizeConfiguration {min:number;max:number;size:number;initial:number}
export declare class WlaScriptSize extends HTMLElement { configuration:ScriptSizeConfiguration; size:number; text:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-script-size": WlaScriptSize } }
