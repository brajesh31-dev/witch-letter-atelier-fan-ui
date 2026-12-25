export interface FictionalExpense {id:string;title:string;cents:number}
export interface BudgetChange {action:"add"|"remove";id:string;previous:FictionalExpense[];expenses:FictionalExpense[];totalCents:number}
export class WlaAtelierBudget extends HTMLElement {expenses:FictionalExpense[];readonly totalCents:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-atelier-budget":WlaAtelierBudget} interface HTMLElementEventMap {"wla-budget-change":CustomEvent<BudgetChange>}}
