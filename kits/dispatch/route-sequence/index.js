/** Local accessible reordering of an ordered fictional route. */
const defaults=[{id:'desk',label:'Writing desk'},{id:'gate',label:'Garden gate'},{id:'post',label:'Evening postbox'}];
const t=document.createElement('template');
t.innerHTML=`<style>
:host{display:block;font:1rem Georgia,serif;color:var(--wla-ink,#332c27)}
section{border:1px solid;background:var(--wla-paper,#fff3da);padding:1.25rem;box-shadow:4px 5px 0 #62513230}
h2{font-size:1.3rem;margin:0}ol{padding:0 0 0 2rem;list-style:none;position:relative}
ol::before{content:"";position:absolute;left:.8rem;top:.9rem;bottom:.9rem;border-left:2px dotted #688264}
li{position:relative;display:flex;gap:.8rem;align-items:center;border-bottom:1px solid #9f875e;padding:.5rem 0}
.marker{position:absolute;left:-2rem;width:1.7rem;height:1.7rem;border:1px solid #435d48;border-radius:50%;display:grid;place-items:center;color:#435d48;background:#e6dfc1;font:600 .8rem system-ui}
.name{flex:1}button{background:#eee0bd;border:1px solid #786950;color:#382e26;font:600 1rem system-ui;min-width:44px;min-height:44px;cursor:pointer}
button:disabled{opacity:.4;cursor:default}button:focus-visible{outline:3px solid #315e52;outline-offset:2px}
li.moved{animation:arrival .5s ease-out}@keyframes arrival{from{transform:translateX(-.6rem);background:#bfcb9e}to{transform:none;background:none}}
output{font:.85rem system-ui}@media(prefers-reduced-motion:reduce){li.moved{animation:none}}
</style><section part="panel"><h2><slot name="title">Route sequence</slot></h2><p><slot>Move each fictional stop up or down to arrange the letter's route.</slot></p><ol part="route"></ol><output aria-live="polite" part="status"></output></section>`;
export class WlaRouteSequence extends HTMLElement{
 static observedAttributes=['disabled'];#stops=defaults.map(x=>({...x}));#route;#output;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(t.content.cloneNode(true));this.#route=this.shadowRoot.querySelector('ol');this.#output=this.shadowRoot.querySelector('output')}
 get stops(){return this.#stops.map(x=>({...x}))}
 set stops(items){if(!Array.isArray(items))throw new TypeError('stops must be an array');const seen=new Set();const next=items.map(x=>{if(!x||typeof x.id!=='string'||!x.id||seen.has(x.id))throw new TypeError('unique nonempty stop id required');seen.add(x.id);return{id:x.id,label:String(x.label??x.id)}});this.#stops=next;this.#draw()}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#route.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||this.disabled)return;const i=this.#stops.findIndex(x=>x.id===b.dataset.id),delta=Number(b.dataset.delta),j=i+delta;if(i<0||j<0||j>=this.#stops.length)return;const previous=this.#stops.map(x=>x.id);[this.#stops[i],this.#stops[j]]=[this.#stops[j],this.#stops[i]];this.#draw(b.dataset.id,delta);this.#output.value='Moved '+this.#stops[j].label+' to position '+(j+1);this.dispatchEvent(new CustomEvent('wla-route-change',{bubbles:true,composed:true,detail:{movedId:b.dataset.id,previous,order:this.#stops.map(x=>x.id),from:i,to:j}}))},{signal:this.#abort.signal});this.#draw()}
 disconnectedCallback(){this.#abort?.abort()}attributeChangedCallback(){this.#draw()}
 #draw(moved,delta){this.#route.replaceChildren();let focus=null;for(const [i,s] of this.#stops.entries()){const li=document.createElement('li'),marker=document.createElement('span'),name=document.createElement('span');if(s.id===moved)li.classList.add('moved');marker.className='marker';marker.setAttribute('aria-hidden','true');marker.textContent=String(i+1);name.className='name';name.textContent=s.label;li.append(marker,name);for(const dir of [-1,1]){const b=document.createElement('button');b.type='button';b.dataset.id=s.id;b.dataset.delta=String(dir);b.textContent=dir===-1?'↑':'↓';b.setAttribute('aria-label','Move '+s.label+(dir===-1?' up':' down'));b.disabled=this.disabled||i+dir<0||i+dir>=this.#stops.length;if(moved===s.id&&!b.disabled&&(dir===delta||!focus))focus=b;li.append(b)}this.#route.append(li)}
 if(!moved)this.#output.value=this.#stops.length+' stops';focus?.focus()}
}
if(!customElements.get('wla-route-sequence'))customElements.define('wla-route-sequence',WlaRouteSequence);
