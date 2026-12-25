export interface MatrixAxisItem {id:string;label:string}
export interface MatrixCoordinate {row:string;column:string}
export interface MatrixChange {previous:MatrixCoordinate|null;selection:MatrixCoordinate|null}
export class WlaHerbariumMatrix extends HTMLElement {rows:MatrixAxisItem[];columns:MatrixAxisItem[];blocked:MatrixCoordinate[];selection:MatrixCoordinate|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-herbarium-matrix":WlaHerbariumMatrix} interface HTMLElementEventMap {"wla-matrix-change":CustomEvent<MatrixChange>}}
