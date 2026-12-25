export interface AnnotationNote {id:string;text:string}
export interface AnnotationChange {action:"add"|"edit"|"remove";id:string;previous:AnnotationNote[];notes:AnnotationNote[]}
export class WlaAnnotationList extends HTMLElement {notes:AnnotationNote[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-annotation-list":WlaAnnotationList} interface HTMLElementEventMap {"wla-annotation-change":CustomEvent<AnnotationChange>}}
