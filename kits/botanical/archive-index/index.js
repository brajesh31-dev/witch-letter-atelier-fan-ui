/** A searchable original specimen catalog, not a recipe or botanical advice tool. */
const original=[
{id:'violet',name:'Violet ink',description:'A lavender paper swatch',color:'#80779b'},
{id:'willow',name:'Willow sketch',description:'A sage paper swatch',color:'#748864'},
{id:'rose',name:'Rose border',description:'A dusty rose paper swatch',color:'#b16c79'},
{id:'fern',name:'Fern motif',description:'A fern-shaped stationery ornament',color:'#65856b'}
];
const shell=document.createElement('template');
shell.innerHTML=`<style>
:host{display:block;color:var(--wla-ink,#342c25);font:1rem Georgia,serif}
section{border:1px solid;background:var(--wla-paper,#fff2d9);padding:1.25rem;box-shadow:4px 5px 0 #6c503329}
h2{font-size:1.2rem;margin:0 0 1rem}label{display:block;margin-bottom:.3rem;font:600 .8rem system-ui}
input[type=search]{box-sizing:border-box;width:100%;font:1rem system-ui;padding:.65rem;border:1px solid #766950;background:#fffbf2;color:#342c25}
fieldset{border:0;margin:1rem 0;padding:0;display:grid;gap:.5rem}legend{font:600 .8rem system-ui}
label.card{display:flex;gap:.5rem;align-items:center;padding:.45rem;background:#e5d6b9;border-bottom:1px solid #99815d;cursor:pointer}
input[type=radio]{accent-color:#38634f}.specimen{height:2.6rem;width:2.6rem;flex:none;border:1px solid #746650;border-radius:50% 10% 50% 10%;background:var(--swatch,#9a8d6b);transform:rotate(-15deg);transition:transform .28s}
input:checked+.specimen{transform:rotate(0) scale(1.1);box-shadow:1px 1px 0 #342c25}.label{flex:1}.label span{display:block;font: .75rem system-ui}
input:focus-visible{outline:3px solid #1c5b50;outline-offset:3px}.card:focus-within{outline:1px solid currentColor}
output{display:block;font: .8rem system-ui}@media(prefers-reduced-motion:reduce){.specimen{transition:none}}
</style><section part="panel"><h2><slot name="title">Botanical index</slot></h2><label for="search">Search stationery motifs</label><input id="search" type="search" part="filter" placeholder="Find a swatch"><output class="result" aria-live="polite" part="result"></output><fieldset part="choices"><legend>Choose a motif</legend></fieldset><output class="status" aria-live="polite" part="status"></output></section>`;
export class WlaArchiveIndex extends HTMLElement{
 static observedAttributes=['value','disabled'];#items=original.map(x=>({...x}));#query='';#filter;#choices;#result;#status;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(shell.content.cloneNode(true));this.#filter=this.shadowRoot.querySelector('#search');this.#choices=this.shadowRoot.querySelector('fieldset');this.#result=this.shadowRoot.querySelector('.result');this.#status=this.shadowRoot.querySelector('.status')}
 get items(){return this.#items.map(x=>({...x}))}
 set items(values){if(!Array.isArray(values))throw new TypeError('items must be an array');const seen=new Set();this.#items=values.map(x=>{if(!x||typeof x.id!=='string'||!x.id||seen.has(x.id))throw new TypeError('item id must be unique');seen.add(x.id);return{id:x.id,name:String(x.name??x.id),description:String(x.description??''),color:/^#[0-9a-f]{6}$/i.test(x.color??'')?x.color:'#9a8d6b'}});this.#draw()}
 get query(){return this.#query}
 set query(v){this.#query=String(v??'');this.#filter.value=this.#query;this.#draw()}
 get value(){const v=this.getAttribute('value')||'';return this.#items.some(x=>x.id===v)?v:''}
 set value(v){v==null||v===''?this.removeAttribute('value'):this.setAttribute('value',String(v))}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#filter.addEventListener('input',()=>{this.query=this.#filter.value},{signal:this.#abort.signal});this.#choices.addEventListener('change',e=>{if(this.disabled||e.target.tagName!=='INPUT'||!e.target.checked)return;const previous=this.value;this.value=e.target.value;if(previous!==this.value)this.dispatchEvent(new CustomEvent('wla-archive-change',{bubbles:true,composed:true,detail:{value:this.value,previous,item:{...this.#items.find(x=>x.id===this.value)}}}))},{signal:this.#abort.signal});this.#draw()}
 disconnectedCallback(){this.#abort?.abort()}attributeChangedCallback(){this.#sync()}
 #draw(){const q=this.#query.trim().toLocaleLowerCase();const items=this.#items.filter(x=>(x.name+' '+x.description).toLocaleLowerCase().includes(q));this.#choices.querySelectorAll('label').forEach(x=>x.remove());for(const item of items){const label=document.createElement('label'),input=document.createElement('input'),sample=document.createElement('span'),name=document.createElement('span'),detail=document.createElement('span');label.className='card';input.type='radio';input.name='motif';input.value=item.id;sample.className='specimen';sample.setAttribute('aria-hidden','true');sample.style.setProperty('--swatch',item.color);name.className='label';name.textContent=item.name;detail.textContent=item.description;name.append(detail);label.append(input,sample,name);this.#choices.append(label)}this.#result.value=items.length===0?'No matching motifs':items.length+' matching motifs';this.#sync()}
 #sync(){this.#filter.disabled=this.disabled;for(const input of this.#choices.querySelectorAll('input')){input.disabled=this.disabled;input.checked=input.value===this.value}const item=this.#items.find(x=>x.id===this.value);this.#status.value=item?'Selected: '+item.name:'No motif selected'}
}
if(!customElements.get('wla-archive-index'))customElements.define('wla-archive-index',WlaArchiveIndex);
