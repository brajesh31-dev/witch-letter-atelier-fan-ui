/** Local three-lane workroom task board with keyboard-native status movement. */
const defaults=[{id:'ink',title:'Prepare blank pages',status:'waiting'},{id:'post',title:'Sort fictional letters',status:'active'},{id:'shelf',title:'Label archive',status:'done'}];
const lanes=[['waiting','Waiting'],['active','At the desk'],['done','Filed']];
const template=document.createElement('template');
template.innerHTML=`<style>
:host{display:block;color:var(--wla-ink,#342c25);font:1rem Georgia,serif}
section{border:1px solid;background:var(--wla-paper,#fff3da);padding:1.25rem;box-shadow:4px 5px 0 #62513230}h2{font-size:1.3rem;margin:0}
.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:.7rem}
.lane{border:1px solid #937d56;background:#e6d4ae;padding:.5rem}
h3{font:700 .85rem system-ui;margin:.4rem 0 .75rem;display:flex;justify-content:space-between;gap:.4rem}
ul{list-style:none;padding:0;margin:0;display:grid;gap:.5rem}.card{background:#fff6df;border:1px solid #93805e;box-shadow:2px 2px 0 #74604428;padding:.65rem}
.card.moved{animation:slide-in .4s ease-out}@keyframes slide-in{from{transform:translateY(-.5rem);box-shadow:4px 4px 0 #8d3a4877}to{transform:none}}
label{display:grid;gap:.3rem;font: .75rem system-ui;margin-top:.5rem}select{height:44px;max-width:100%;font:.85rem system-ui;color:#342c25;background:#fffaf1;border:1px solid #806c4d}
select:focus-visible{outline:3px solid #315e52;outline-offset:3px}select:disabled{opacity:.5}
output{display:block;margin-top:.9rem;font:.85rem system-ui}@media(prefers-reduced-motion:reduce){.card.moved{animation:none}}
</style><section part="panel"><h2><slot name="title">Workroom board</slot></h2><p><slot>Move a local task between the three fictional workroom stages.</slot></p><div class="board" part="board"></div><output part="status" aria-live="polite"></output></section>`;
export class WlaWorkroomBoard extends HTMLElement{
 static observedAttributes=['disabled'];#tasks=defaults.map(x=>({...x}));#board;#output;#abort;
 constructor(){super();this.attachShadow({mode:'open'}).append(template.content.cloneNode(true));this.#board=this.shadowRoot.querySelector('.board');this.#output=this.shadowRoot.querySelector('output')}
 get tasks(){return this.#tasks.map(x=>({...x}))}
 set tasks(values){if(!Array.isArray(values))throw new TypeError('tasks must be array');const ids=new Set();this.#tasks=values.map(x=>{if(!x||typeof x.id!=='string'||!x.id||ids.has(x.id)||!lanes.some(v=>v[0]===x.status))throw new TypeError('unique id and valid status required');ids.add(x.id);return{id:x.id,title:String(x.title??x.id),status:x.status}});this.#draw()}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 connectedCallback(){this.#abort?.abort();this.#abort=new AbortController();this.#board.addEventListener('change',e=>{if(this.disabled||e.target.tagName!=='SELECT')return;const task=this.#tasks.find(x=>x.id===e.target.dataset.id),status=e.target.value;if(!task||task.status===status||!lanes.some(v=>v[0]===status))return;const previous=task.status;task.status=status;const id=task.id;this.#draw(id);this.#output.value='Moved '+task.title+' to '+lanes.find(x=>x[0]===status)[1];this.dispatchEvent(new CustomEvent('wla-workroom-change',{bubbles:true,composed:true,detail:{task:{...task},previous,status}}))},{signal:this.#abort.signal});this.#draw()}
 disconnectedCallback(){this.#abort?.abort()}attributeChangedCallback(){this.#draw()}
 #draw(moved){this.#board.replaceChildren();let focus=null;for(const [status,name] of lanes){const lane=document.createElement('section'),heading=document.createElement('h3'),label=document.createElement('span'),count=document.createElement('span'),list=document.createElement('ul');lane.className='lane';lane.setAttribute('aria-label',name);const tasks=this.#tasks.filter(t=>t.status===status);label.textContent=name;count.textContent=String(tasks.length);heading.append(label,count);lane.append(heading,list);for(const task of tasks){const li=document.createElement('li'),title=document.createElement('strong'),label=document.createElement('label'),select=document.createElement('select');li.className='card';if(task.id===moved)li.classList.add('moved');title.textContent=task.title;label.textContent='Move '+task.title;select.dataset.id=task.id;select.disabled=this.disabled;for(const [key,name] of lanes){const opt=document.createElement('option');opt.value=key;opt.textContent=name;opt.selected=task.status===key;select.append(opt)}label.append(select);li.append(title,label);list.append(li);if(task.id===moved)focus=select}this.#board.append(lane)}if(!moved)this.#output.value=this.#tasks.length+' tasks';focus?.focus()}
}
if(!customElements.get('wla-workroom-board'))customElements.define('wla-workroom-board',WlaWorkroomBoard);
