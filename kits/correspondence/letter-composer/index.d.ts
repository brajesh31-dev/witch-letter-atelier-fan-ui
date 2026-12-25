export interface LetterDraftChange { value:string; previous:string; reason:"input"|"clear"; count:number }
export class WlaLetterComposer extends HTMLElement {value:string; limit:number; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-letter-composer":WlaLetterComposer} interface HTMLElementEventMap {"wla-draft-change":CustomEvent<LetterDraftChange>}}
