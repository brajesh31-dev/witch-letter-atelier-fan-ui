export interface PatternTile {id:string;label:string;pattern:"grid"|"dots"|"diagonal"|"weave";disabled?:boolean}
export declare class WlaPatternTilePicker extends HTMLElement { tiles:PatternTile[]; selected:string|null; readonly tile:PatternTile|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-pattern-tile-picker": WlaPatternTilePicker } }
