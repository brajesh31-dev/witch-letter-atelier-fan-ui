export interface TagChange {action:"add"|"remove";tag:string;previous:string[];tags:string[]}
export class WlaHerbariumTagBuilder extends HTMLElement {tags:string[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-herbarium-tag-builder":WlaHerbariumTagBuilder} interface HTMLElementEventMap {"wla-tag-change":CustomEvent<TagChange>}}
