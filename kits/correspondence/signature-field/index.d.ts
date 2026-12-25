export type Point = [number,number]
export declare class WlaSignatureField extends HTMLElement { strokes:Point[][]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-signature-field": WlaSignatureField } }
