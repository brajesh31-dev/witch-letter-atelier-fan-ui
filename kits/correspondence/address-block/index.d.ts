export interface FictionalAddress {recipient:string;street:string;city:string;postal:string;region:string}
export interface AddressChange {previous:FictionalAddress;address:FictionalAddress;field:keyof FictionalAddress|"clear";valid:boolean;missing:string[]}
export class WlaAddressBlock extends HTMLElement {get address():FictionalAddress;set address(value:Partial<FictionalAddress>);readonly missing:string[];readonly valid:boolean;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-address-block":WlaAddressBlock} interface HTMLElementEventMap {"wla-address-change":CustomEvent<AddressChange>}}
