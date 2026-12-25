export interface Motif {id:string;label:string;symbol:string}
export declare class WlaMotifFavorites extends HTMLElement { catalog:Motif[];favorites:string[];favoritesOnly:boolean;readonly visibleMotifs:Motif[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-motif-favorites": WlaMotifFavorites } }
