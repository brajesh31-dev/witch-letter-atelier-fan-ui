export interface EnvelopeFit {fits:boolean;orientation:"straight"|"rotated"|"none";envelopeWidth:number;envelopeHeight:number}
export interface EnvelopeConfig {width:number;height:number;clearance:number;size:"c6"|"dl"|"c5"|"c4"}
export interface EnvelopeChange extends EnvelopeFit,EnvelopeConfig {previous:EnvelopeConfig}
export class WlaEnvelopeSizer extends HTMLElement {width:number;height:number;clearance:number;size:EnvelopeConfig["size"];readonly fit:EnvelopeFit;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-envelope-sizer":WlaEnvelopeSizer} interface HTMLElementEventMap {"wla-envelope-fit-change":CustomEvent<EnvelopeChange>}}
