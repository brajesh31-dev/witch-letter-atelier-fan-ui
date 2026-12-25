
export declare class WlaStencilMirror extends HTMLElement { lines:[number,number][][]; axes:{x:boolean;y:boolean}; readonly transformed:[number,number][][]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-stencil-mirror": WlaStencilMirror } }
