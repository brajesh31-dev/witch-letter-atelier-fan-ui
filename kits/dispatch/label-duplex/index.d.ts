export interface LabelFace {title:string;text:string}
export interface LabelFaces {front:LabelFace;reverse:LabelFace}
export declare class WlaLabelDuplex extends HTMLElement { faces:LabelFaces; side:"front"|"reverse"; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-label-duplex": WlaLabelDuplex } }
