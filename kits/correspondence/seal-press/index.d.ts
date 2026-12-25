export interface SealChangeDetail {
  sealed: boolean;
  previous: boolean;
  recipient: string;
}
export class WlaSealPress extends HTMLElement {
  sealed: boolean;
  disabled: boolean;
  recipient: string;
  addEventListener<K extends keyof HTMLElementEventMap>(
    type: K,
    listener: (this: WlaSealPress, ev: HTMLElementEventMap[K]) => unknown,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(
    type: 'wla-seal-change',
    listener: (this: WlaSealPress, ev: CustomEvent<SealChangeDetail>) => unknown,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
}
declare global {
  interface HTMLElementTagNameMap { 'wla-seal-press': WlaSealPress }
}
