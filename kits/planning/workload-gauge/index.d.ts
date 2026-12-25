export interface Workload {capacity:number;assigned:number}
export interface WorkloadResult extends Workload {remaining:number;overflow:number;percent:number}
export declare class WlaWorkloadGauge extends HTMLElement { workload:Workload; readonly result:WorkloadResult; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-workload-gauge": WlaWorkloadGauge } }
