/** Calculate WCAG-style contrast for any two user-provided opaque RGB hex values. */
const t=document.createElement('template');
t.innerHTML=`<style>
:host{display:block;font:1rem Georgia,serif;color:var(--wla-ink,#332c27)}
section{background:var(--wla-paper,#fff3da);border:1px solid;padding:1.25rem;box-shadow:4px 5px 0 #62513230}
h2{font-size:1.3rem;margin:0 0 1rem}.tools{display:flex;flex-wrap:wrap;gap:.8rem}label{flex:1 1 8rem;font:600 .85rem system-ui;display:grid;gap:.35rem}
input{height:44px;width:100%;box-sizing:border-box;border:1px solid #756951;background:none;cursor:pointer}input:focus-visible{outline:3px solid #315e52;outline-offset:3px}
.sample{border:1px solid #756951;margin:1rem 0;display:grid;min-height:7rem;place-items:center;position:relative;background:var(--sample-bg);color:var(--sample-ink);transition:color .15s,background .15s}
.sample::before{content:"";position:absolute;inset:.5rem;border:1px solid currentColor;pointer-events:none}
.sample span{font-size:1.6rem;padding:1rem}.result{padding:.7rem;background:#eee0bd;color:#332c27;border-left:3px solid #6c7557}
output{font:600 .9rem system-ui}button{margin-top:.75rem;min-height:44px;border:1px solid;background:#eee0bd;color:#332c27;padding:.45rem .75rem;cursor:pointer;font:600 .85rem system-ui}
button:focus-visible{outline:3px solid #315e52;outline-offset:3px}button:disabled,input:disabled{opacity:.5;cursor:default}@media(prefers-reduced-motion:reduce){.sample{transition:none}}
</style><section part="panel"><h2><slot name="title">Palette comparison</slot></h2><div class="tools"><label>Ink color<input type="color" value="#332c27" data-role="foreground" part="ink-picker"></label><label>Paper color<input type="color" value="#fff3da" data-role="background" part="paper-picker"></label></div><div class="sample" part="sample"><span><slot>Letter from the atelier</slot></span></div><div class="result"><output aria-live="polite" part="ratio"></output></div><button type="button" part="swap">Swap ink and paper</button></section>`;
const valid=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(value??'')?value.toLowerCase():fallback;
function luminance(hex){const rgb=hex.slice(1).match(/.{2}/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722}
export class WlaPaletteCompare extends HTMLElement{
 static observedAttributes=['foreground','background','disabled'];#inputs;#sample;#output;#swap;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(t.content.cloneNode(true));this.#inputs=[...this.shadowRoot.querySelectorAll('input')];this.#sample=this.shadowRoot.querySelector('.sample');this.#output=this.shadowRoot.querySelector('output');this.#swap=this.shadowRoot.querySelector('button')}
 get foreground(){return valid(this.getAttribute('foreground'),'#332c27')}set foreground(v){this.setAttribute('foreground',valid(v,'#332c27'))}
 get background(){return valid(this.getAttribute('background'),'#fff3da')}set background(v){this.setAttribute('background',valid(v,'#fff3da'))}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 get ratio(){const a=luminance(this.foreground),b=luminance(this.background);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();for(const input of this.#inputs)input.addEventListener('input',()=>{if(!this.disabled){const previous={foreground:this.foreground,background:this.background};this[input.dataset.role]=input.value;this.#emit(previous)}},{signal:this.#abort.signal});this.#swap.addEventListener('click',()=>{if(this.disabled)return;const previous={foreground:this.foreground,background:this.background};this.foreground=previous.background;this.background=previous.foreground;this.#emit(previous)},{signal:this.#abort.signal});this.#sync()}
 disconnectedCallback(){this.#abort?.abort()}
 attributeChangedCallback(){this.#sync()}
 #emit(previous){if(previous.foreground!==this.foreground||previous.background!==this.background)this.dispatchEvent(new CustomEvent('wla-palette-change',{bubbles:true,composed:true,detail:{foreground:this.foreground,background:this.background,ratio:this.ratio,previous}}))}
 #sync(){for(const x of this.#inputs){x.value=this[x.dataset.role];x.disabled=this.disabled}this.#swap.disabled=this.disabled;this.#sample.style.setProperty('--sample-ink',this.foreground);this.#sample.style.setProperty('--sample-bg',this.background);const r=this.ratio;this.#output.value=r.toFixed(2)+':1 · '+(r>=4.5?'meets 4.5:1 normal text threshold':r>=3?'meets 3:1 large text threshold, not 4.5:1 normal':'below both displayed text thresholds')}
}
if(!customElements.get('wla-palette-compare'))customElements.define('wla-palette-compare',WlaPaletteCompare);
