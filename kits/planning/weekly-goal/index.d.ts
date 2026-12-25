
export declare class WlaWeeklyGoal extends HTMLElement { goal:number; completed:number; label:string; readonly remaining:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-weekly-goal": WlaWeeklyGoal } }
