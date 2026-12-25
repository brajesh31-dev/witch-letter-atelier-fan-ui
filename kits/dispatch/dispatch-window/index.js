/** A configurable single-choice dispatch timeline with real available slots. */
const defaultSlots=[
  {id:'morning',label:'Morning',time:'09:00',available:true},
  {id:'noon',label:'Midday',time:'12:00',available:false},
  {id:'evening',label:'Evening',time:'17:00',available:true}
];
const frame=document.createElement('template');
frame.innerHTML=`<style>
:host{display:block;font:1rem Georgia,serif;color:#342d27;--paper:var(--wla-paper,#fbf0d8);--ink:var(--wla-ink,#342d27);--spot:var(--wla-spot,#38634f)}
section{padding:1.25rem;border:1px solid var(--ink);background:var(--paper);box-shadow:4px 5px 0 #6c503326}
h2{font-size:1.3rem;margin:0}p{margin:.3rem 0 1.2rem}
fieldset{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.5rem;position:relative}
legend{font:600 .8rem system-ui;padding:0 0 .5rem}label{flex:1 1 6rem;position:relative}
input{position:absolute;left:.5rem;top:.5rem;accent-color:var(--spot);width:1rem;height:1rem}
.ticket{display:block;padding:2rem .7rem .8rem;background:#ecdbba;border:1px dashed #8f7c5a;min-height:6rem;transition:transform .25s,background .25s;cursor:pointer}
.ticket strong,.ticket span{display:block}.ticket span{font: .8rem system-ui}
input:checked+.ticket{background:#d7e2c7;border:2px solid var(--spot);transform:translateY(-.25rem)}
input:focus-visible+.ticket{outline:3px solid #175d51;outline-offset:3px}
input:disabled+.ticket{opacity:.6;cursor:default;transform:none}
.rail{height:3rem;position:relative;margin-top:1rem;border-top:2px dotted #857054}.carriage{position:absolute;left:var(--dispatch-position,0%);top:.4rem;transform:translateX(-50%);color:var(--spot);transition:left .5s cubic-bezier(.2,.8,.2,1);font-size:1.3rem}
output{display:block;font: .85rem system-ui}
@media(prefers-reduced-motion:reduce){.ticket,.carriage{transition:none!important}}
</style><section part="panel"><h2><slot name="title">Dispatch window</slot></h2><p><slot>Choose an available departure for your letter.</slot></p><fieldset part="choices"><legend>Available departure times</legend></fieldset><div class="rail" part="rail" aria-hidden="true"><span class="carriage" part="marker">✉</span></div><output aria-live="polite" part="status"></output></section>`;
export class WlaDispatchWindow extends HTMLElement{
 static observedAttributes=['value','disabled'];
 #slots=defaultSlots.map(x=>({...x}));#choices;#output;#rail;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(frame.content.cloneNode(true));this.#choices=this.shadowRoot.querySelector('fieldset');this.#output=this.shadowRoot.querySelector('output');this.#rail=this.shadowRoot.querySelector('.rail')}
 get slots(){return this.#slots.map(x=>({...x}))}
 set slots(values){if(!Array.isArray(values))throw new TypeError('slots must be an array');const seen=new Set();this.#slots=values.map(x=>{if(!x||typeof x.id!=='string'||!x.id||seen.has(x.id))throw new TypeError('slot id must be unique');seen.add(x.id);return {id:x.id,label:String(x.label??x.id),time:String(x.time??''),available:x.available!==false}});this.#draw()}
 get value(){const v=this.getAttribute('value')||'';return this.#slots.some(x=>x.id===v&&x.available)?v:''}
 set value(v){if(v==null||v==='')this.removeAttribute('value');else this.setAttribute('value',String(v))}
 get disabled(){return this.hasAttribute('disabled')}
 set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#choices.addEventListener('change',e=>{if(this.disabled||e.target.tagName!=='INPUT'||!e.target.checked)return;const previous=this.value;this.value=e.target.value;if(this.value!==previous)this.dispatchEvent(new CustomEvent('wla-dispatch-change',{bubbles:true,composed:true,detail:{value:this.value,previous,slot:this.#slots.find(x=>x.id===this.value)?{...this.#slots.find(x=>x.id===this.value)}:null}}))},{signal:this.#abort.signal});this.#draw()}
 disconnectedCallback(){this.#abort?.abort()}
 attributeChangedCallback(){this.#sync()}
 #draw(){
   this.#choices.querySelectorAll('label').forEach(x=>x.remove());
   for (const slot of this.#slots){const label=document.createElement('label'), input=document.createElement('input'), ticket=document.createElement('span'), strong=document.createElement('strong'), time=document.createElement('span');input.type='radio';input.name='departure';input.value=slot.id;ticket.className='ticket';strong.textContent=slot.label;time.textContent=slot.time+(slot.available?'':' · unavailable');ticket.append(strong,time);label.append(input,ticket);this.#choices.append(label)}
   this.#sync()
 }
 #sync(){const v=this.value;for(const input of this.#choices.querySelectorAll('input')){const slot=this.#slots.find(x=>x.id===input.value);input.checked=input.value===v;input.disabled=this.disabled||!slot?.available}
   const i=this.#slots.findIndex(x=>x.id===v);this.#rail.style.setProperty('--dispatch-position',i<0?'3%':(this.#slots.length<=1?50:8+84*i/(this.#slots.length-1))+'%');const active=this.#slots[i];this.#output.value=active?'Selected: '+active.label+' · '+active.time:'No departure selected'}
}
if(!customElements.get('wla-dispatch-window'))customElements.define('wla-dispatch-window',WlaDispatchWindow);
