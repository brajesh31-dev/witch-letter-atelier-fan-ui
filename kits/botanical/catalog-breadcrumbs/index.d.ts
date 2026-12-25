export interface CatalogFolder {id:string;label:string;children?:CatalogFolder[]}
export declare class WlaCatalogBreadcrumbs extends HTMLElement { tree:CatalogFolder; path:string[]; readonly current:CatalogFolder; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-catalog-breadcrumbs": WlaCatalogBreadcrumbs } }
