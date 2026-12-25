/** Local bookmark state for any caller-configured book length. */
const template=document.createElement('template');
template.innerHTML=`<style>
:host{display:block;color:var(--wla-ink,#342c25);font:1rem Georgia,serif}
section{border:1px solid;background:var(--wla-paper,#fff2d9);padding:1.25rem;box-shadow:4px 5px 0 #62513230}
h2{font-size:1.3rem;margin:0}.book{height:8rem;margin:1rem 0;background:linear-gradient(90deg,#eddbb6 0 48%,#bba47d 49.5%,#efddba 51%,#f7e6c9 100%);border:1px solid #806f50;position:relative;border-radius:.5rem .5rem .1rem .1rem;display:grid;place-items:center}
.book:before{content:"";position:absolute;inset:.5rem;border-block:1px solid #b39c78}.book span{font:700 1.25rem system-ui;color:#695b45}
.ribbon{position:absolute;left:var(--mark,15%);top:-.3rem;width:1.2rem;height:4rem;background:#843849;clip-path:polygon(0 0,100% 0,100% 100%,50% 85%,0 100%);opacity:0;transition:left .35s,opacity .2s}
:host([bookmark]) .ribbon{opacity:1}
label{display:grid;gap:.35rem;font:600 .85rem system-ui}input{width:100%;box-sizing:border-box;font:1rem system-ui;padding:.55rem;border:1px solid #7f6b4e;background:#fffbf0;color:inherit}
.actions{display:flex;gap:.5rem;flex-wrap:wrap;margin:.7rem 0}button{border:1px solid #76674c;color:#342c25;background:#e4d3b0;padding:.5rem .75rem;min-height:44px;font:600 .85rem system-ui;cursor:pointer}
button:disabled,input:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible{outline:3px solid #315e52;outline-offset:3px}output{font:.85rem system-ui}
@media(prefers-reduced-motion:reduce){.ribbon{transition:none}}
</style><section part="panel"><h2><slot name="title">Reading bookmark</slot></h2><div class="book" part="book" aria-hidden="true"><span></span><div class="ribbon" part="ribbon"></div></div><label>Current page<input type="number" min="1" step="1" part="page-input"></label><div class="actions"><button data-action="save">Save page</button><button data-action="return">Return to bookmark</button><button data-action="clear">Clear bookmark</button></div><output aria-live="polite" part="status"></output></section>`;
export class WlaReadingBookmark extends HTMLElement{
 static observedAttributes=['page','pages','bookmark','disabled'];#input;#book;#output;#buttons;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(template.content.cloneNode(true));this.#input=this.shadowRoot.querySelector('input');this.#book=this.shadowRoot.querySelector('.book');this.#output=this.shadowRoot.querySelector('output');this.#buttons=[...this.shadowRoot.querySelectorAll('button')]}
 get pages(){const n=Number(this.getAttribute('pages')??240);return Number.isInteger(n)&&n>=1&&n<=100000?n:240}set pages(v){this.setAttribute('pages',String(v))}
 #bound(v){const n=Number(v);return Number.isFinite(n)?Math.max(1,Math.min(this.pages,Math.round(n))):1}
 get page(){return this.#bound(this.getAttribute('page')??1)}set page(v){this.setAttribute('page',String(this.#bound(v)))}
 get bookmark(){if(!this.hasAttribute('bookmark'))return null;return this.#bound(this.getAttribute('bookmark'))}set bookmark(v){v==null?this.removeAttribute('bookmark'):this.setAttribute('bookmark',String(this.#bound(v)))}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#input.addEventListener('change',()=>{if(!this.disabled){const previous={page:this.page,bookmark:this.bookmark};this.page=this.#input.value;this.#emit('page',previous)}},{signal:this.#abort.signal});for(const b of this.#buttons)b.addEventListener('click',()=>{if(this.disabled||b.disabled)return;const previous={page:this.page,bookmark:this.bookmark};const action=b.dataset.action;if(action==='save')this.bookmark=this.page;else if(action==='return'&&this.bookmark!==null)this.page=this.bookmark;else if(action==='clear')this.bookmark=null;this.#emit(action,previous)},{signal:this.#abort.signal});this.#sync()}
 disconnectedCallback(){this.#abort?.abort()}
 attributeChangedCallback(){this.#sync()}
 #emit(action,previous){if(previous.page!==this.page||previous.bookmark!==this.bookmark)this.dispatchEvent(new CustomEvent('wla-bookmark-change',{bubbles:true,composed:true,detail:{action,previous,page:this.page,bookmark:this.bookmark,pages:this.pages}}))}
 #sync(){this.#input.value=String(this.page);this.#input.max=String(this.pages);this.#input.disabled=this.disabled;this.#book.querySelector('span').textContent=this.page+' / '+this.pages;this.#book.style.setProperty('--mark',(this.bookmark===null?15:7+82*this.bookmark/this.pages)+'%');for(const b of this.#buttons)b.disabled=this.disabled||(b.dataset.action!=='save'&&this.bookmark===null)||(b.dataset.action==='save'&&this.bookmark===this.page);this.#output.value='Page '+this.page+' of '+this.pages+(this.bookmark===null?' · no bookmark':' · bookmarked '+this.bookmark)}
}
if(!customElements.get('wla-reading-bookmark'))customElements.define('wla-reading-bookmark',WlaReadingBookmark);
