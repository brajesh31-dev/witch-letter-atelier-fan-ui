export interface DispatchSlot { id:string; label:string; time:string; available:boolean }
export interface DispatchChangeDetail { value:string; previous:string; slot:DispatchSlot|null }
export class WlaDispatchWindow extends HTMLElement {
  slots:DispatchSlot[];
  value:string;
  disabled:boolean;
}
declare global {
  interface HTMLElementTagNameMap {'wla-dispatch-window':WlaDispatchWindow}
  interface HTMLElementEventMap {'wla-dispatch-change':CustomEvent<DispatchChangeDetail>}
}
