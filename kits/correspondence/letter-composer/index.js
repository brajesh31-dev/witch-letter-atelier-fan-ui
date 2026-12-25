/** Reusable local draft editor with grapheme-aware limits and a visible ink gauge. */
const t=document.createElement('template');
t.innerHTML=`<style>
:host{display:block;font:1rem Georgia,serif;color:var(--wla-ink,#332c27)}
section{background:var(--wla-paper,#fff4dc);border:1px solid currentColor;padding:1.25rem;box-shadow:4px 5px 0 #62513230}
h2{font-size:1.3rem;margin:0}.sheet{position:relative;padding:1rem 0 0 1rem;border-left:2px solid #b86c6544;background:repeating-linear-gradient(transparent 0 1.72rem,#6c513520 1.72rem 1.8rem)}
label{display:block;font:600 .8rem system-ui;padding-top:.6rem}
textarea{box-sizing:border-box;display:block;width:100%;min-height:10.8rem;resize:vertical;font:1rem/1.8rem Georgia,serif;background:transparent;border:0;color:inherit;padding:.3rem 1rem .3rem 0}
textarea:focus-visible{outline:2px solid #285a50;outline-offset:2px}
footer{display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;margin-top:1rem}
meter{width:7rem;accent-color:#843849}button{background:#843849;color:white;border:1px solid #342d27;padding:.55rem .75rem;font:600 .85rem system-ui;cursor:pointer;min-height:44px}
button:focus-visible{outline:3px solid #285a50;outline-offset:3px}button:disabled,textarea:disabled{opacity:.65;cursor:default}
output{font:.8rem system-ui}.ink{height:.4rem;overflow:hidden;background:#d8c7aa;border-radius:20px;margin-top:.6rem}.ink span{display:block;height:100%;background:#843849;width:var(--written,0%);transition:width .2s}
@media(prefers-reduced-motion:reduce){.ink span{transition:none}}
</style><section part="panel"><h2><slot name="title">Letter composer</slot></h2><label for="draft">Your draft</label><div class="sheet" part="paper"><textarea id="draft" part="editor" placeholder="Write a fictional note"></textarea></div><div class="ink" part="ink-gauge" aria-hidden="true"><span></span></div><footer><output part="status" aria-live="polite"></output><button type="button" part="reset">Clear draft</button></footer></section>`;
const graphemes=s=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)].map(v=>v.segment):Array.from(s);
export class WlaLetterComposer extends HTMLElement{
 static observedAttributes=['value','limit','disabled'];#editor;#output;#button;#ink;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(t.content.cloneNode(true));this.#editor=this.shadowRoot.querySelector('textarea');this.#button=this.shadowRoot.querySelector('button');this.#output=this.shadowRoot.querySelector('output');this.#ink=this.shadowRoot.querySelector('.ink')}
 get limit(){const raw=this.getAttribute('limit');const n=Number(raw??280);return Number.isSafeInteger(n)&&n>=1&&n<=10000?n:280}
 set limit(n){this.setAttribute('limit',String(n))}
 get value(){return graphemes(this.getAttribute('value')||'').slice(0,this.limit).join('')}
 set value(s){this.setAttribute('value',graphemes(String(s??'')).slice(0,this.limit).join(''))}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#editor.addEventListener('input',()=>{if(!this.disabled)this.#commit(this.#editor.value,'input')},{signal:this.#abort.signal});this.#button.addEventListener('click',()=>{if(!this.disabled)this.#commit('','clear')},{signal:this.#abort.signal});this.#sync()}
 disconnectedCallback(){this.#abort?.abort()}
 attributeChangedCallback(){this.#sync()}
 #commit(value,reason){const previous=this.value;this.value=value;if(previous!==this.value)this.dispatchEvent(new CustomEvent('wla-draft-change',{bubbles:true,composed:true,detail:{value:this.value,previous,reason,count:graphemes(this.value).length}}))}
 #sync(){const v=this.value,count=graphemes(v).length;if(this.#editor.value!==v)this.#editor.value=v;this.#editor.disabled=this.disabled;this.#button.disabled=this.disabled||count===0;this.#output.value=count+' / '+this.limit+' characters';this.#ink.style.setProperty('--written',(100*count/this.limit)+'%')}
}
if(!customElements.get('wla-letter-composer'))customElements.define('wla-letter-composer',WlaLetterComposer);
