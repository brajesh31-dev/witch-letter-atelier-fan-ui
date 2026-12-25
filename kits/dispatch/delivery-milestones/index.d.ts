export interface DeliveryMilestone {id:string;label:string;state:"complete"|"current"|"pending";note:string}
export declare class WlaDeliveryMilestones extends HTMLElement { items:DeliveryMilestone[]; expanded:string[]; readonly counts:{complete:number;current:number;pending:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-delivery-milestones": WlaDeliveryMilestones } }
