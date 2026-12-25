/** Inclusive date range control using UTC calendar arithmetic for local date strings. */
const template=document.createElement('template');
template.innerHTML=`<style>
:host{display:block;color:var(--wla-ink,#342c25);font:1rem Georgia,serif}
section{border:1px solid;background:var(--wla-paper,#fff3da);padding:1.25rem;box-shadow:4px 5px 0 #62513230}h2{font-size:1.3rem;margin:0 0 1rem}
.dates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:.8rem}label{display:grid;gap:.4rem;background:#e7dbb9;padding:.7rem;border:1px solid #9d875d;font:600 .85rem system-ui}
input{font:1rem system-ui;padding:.45rem;color:#342c25;background:#fffaf1;border:1px solid #806c4d;min-width:0;margin:0}
input:focus-visible,button:focus-visible{outline:3px solid #315e52;outline-offset:3px}input:disabled,button:disabled{opacity:.5;cursor:default}
.track{display:grid;grid-template-columns:repeat(14,1fr);gap:.25rem;margin:1.2rem 0}.day{aspect-ratio:1;background:#e5d1a7;border:1px solid #9d875d;transition:background .25s,border-color .25s}
.day.filled{background:#81916e;border-color:#465b42}.day.last{box-shadow:0 0 0 2px #843849 inset}
output{display:block;font:.85rem system-ui;color:#342c25}.invalid{color:#843849;font-weight:700}button{margin-top:.8rem;min-height:44px;background:#e7dbb9;border:1px solid #9d875d;color:inherit;font:600 .85rem system-ui;padding:.5rem .75rem;cursor:pointer}
@media(prefers-reduced-motion:reduce){.day{transition:none}}
</style><section part="panel"><h2><slot name="title">Atelier date range</slot></h2><div class="dates" part="dates"><label>Start date<input type="date" data-field="start" part="start-input"></label><label>End date<input type="date" data-field="end" part="end-input"></label></div><div class="track" part="calendar-strip" aria-hidden="true"></div><output part="status" aria-live="polite"></output><button type="button">Clear range</button></section>`;
const date=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s??''))return '';const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?s:''};
const span=(start,end)=>start&&end&&end>=start?(Date.parse(end+'T00:00:00Z')-Date.parse(start+'T00:00:00Z'))/86400000+1:null;
export class WlaDateRange extends HTMLElement{
 static observedAttributes=['start','end','disabled'];#inputs;#track;#output;#clear;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(template.content.cloneNode(true));this.#inputs=[...this.shadowRoot.querySelectorAll('input')];this.#track=this.shadowRoot.querySelector('.track');this.#output=this.shadowRoot.querySelector('output');this.#clear=this.shadowRoot.querySelector('button');for(let i=0;i<14;i++){const day=document.createElement('span');day.className='day';this.#track.append(day)}}
 get start(){return date(this.getAttribute('start'))}set start(v){const x=date(String(v??''));x?this.setAttribute('start',x):this.removeAttribute('start')}
 get end(){return date(this.getAttribute('end'))}set end(v){const x=date(String(v??''));x?this.setAttribute('end',x):this.removeAttribute('end')}
 get days(){return span(this.start,this.end)}get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();for(const input of this.#inputs)input.addEventListener('change',()=>{if(!this.disabled){const previous={start:this.start,end:this.end};this[input.dataset.field]=input.value;this.#emit(previous)}},{signal:this.#abort.signal});this.#clear.addEventListener('click',()=>{if(this.disabled)return;const previous={start:this.start,end:this.end};this.start='';this.end='';this.#emit(previous)},{signal:this.#abort.signal});this.#sync()}
 disconnectedCallback(){this.#abort?.abort()}attributeChangedCallback(){this.#sync()}
 #emit(previous){if(previous.start!==this.start||previous.end!==this.end)this.dispatchEvent(new CustomEvent('wla-date-range-change',{bubbles:true,composed:true,detail:{start:this.start,end:this.end,days:this.days,valid:this.days!==null,previous}}))}
 #sync(){const invalid=Boolean(this.start&&this.end&&this.days===null);for(const x of this.#inputs){x.value=this[x.dataset.field];x.disabled=this.disabled;x.setAttribute('aria-invalid',String(invalid))}this.#clear.disabled=this.disabled||(!this.start&&!this.end);const n=this.days;this.#output.classList.toggle('invalid',invalid);this.#output.value=invalid?'End date must not precede start date':n===null?'Choose start and end dates':n+' inclusive calendar '+(n===1?'day':'days')+(n>14?' · strip shows first 14 days':'');for(const [i,d] of [...this.#track.children].entries()){d.classList.toggle('filled',n!==null&&i<n);d.classList.toggle('last',n!==null&&i===Math.min(n,14)-1)}}
}
if(!customElements.get('wla-date-range'))customElements.define('wla-date-range',WlaDateRange);
