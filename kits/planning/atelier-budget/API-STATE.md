# Atelier Budget — API and state

## Context and public behavior

Maintain a fictional expense ledger using integer cents for exact arithmetic. This is local UI for teaching precise decimal accumulation, not real payment, accounting or financial advice.

`expenses` accepts cloned max50 unique IDs, nonempty title, integer cents1–100000000. `totalCents` sums exact integer cents; native amount accepts positive units max2 decimal places. `disabled`; composed `wla-budget-change` {action,id,previous,expenses,totalCents}; programmatic data silent.

## Exact typed surface

The module registers `wla-atelier-budget`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface FictionalExpense {id:string;title:string;cents:number}
export interface BudgetChange {action:"add"|"remove";id:string;previous:FictionalExpense[];expenses:FictionalExpense[];totalCents:number}
export class WlaAtelierBudget extends HTMLElement {expenses:FictionalExpense[];readonly totalCents:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-atelier-budget":WlaAtelierBudget} interface HTMLElementEventMap {"wla-budget-change":CustomEvent<BudgetChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture Paper0.10 + Ribbon0.20→30 cents, companion0; 0.001 rejected. Remove Paper→20. Set literal x=123 cents silently; disabled add blocked. Reconnect add1.00→223 and exactly one new user event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/atelier-budget/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
