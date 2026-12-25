export type HarmonyMode = "complementary"|"analogous"|"triadic"
export interface HarmonyColor {hue:number;hex:string;ink:string;contrast:number}
export declare class WlaColorHarmony extends HTMLElement { hue:number; mode:HarmonyMode; readonly colors:HarmonyColor[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-color-harmony": WlaColorHarmony } }
