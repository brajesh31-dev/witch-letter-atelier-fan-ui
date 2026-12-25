export interface Resource {id:string;label:string;capacity:number}
export interface ResourceTask {id:string;label:string}
export interface ResourceConfiguration {resources:Resource[];tasks:ResourceTask[]}
export interface ResourceAssignment {taskId:string;resourceId:string}
export declare class WlaResourceAssignment extends HTMLElement { configuration:ResourceConfiguration; readonly resources:Resource[]; readonly tasks:ResourceTask[]; assignments:ResourceAssignment[]; readonly loads:{id:string;assigned:number;capacity:number}[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-resource-assignment": WlaResourceAssignment } }
