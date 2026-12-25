/** Original correspondence seal control; no external data or art. */
const template = document.createElement('template');
template.innerHTML = `
<style>
:host {display:block; color:var(--wla-ink,#332c27); font:1rem Georgia,serif; --paper:var(--wla-paper,#fff5df); --seal:var(--wla-seal,#a23c4d)}
section {position:relative; isolation:isolate; overflow:hidden; background:var(--paper); border:1px solid currentColor; padding:1.25rem; box-shadow:5px 6px 0 #392d2420}
h2 {font-size:1.2rem; margin:0 0 .25rem}
.envelope {position:relative; margin:2rem auto 1.5rem; max-width:20rem; min-height:9.5rem; background:#ead5ae; border:1px solid #756348; box-shadow:2px 4px 8px #503a3533; display:grid;place-items:center}
.envelope::before {content:"";position:absolute;inset:0; background:linear-gradient(150deg,transparent 49.7%,#ae9265 50%,transparent 50.4%),linear-gradient(30deg,transparent 49.7%,#ae9265 50%,transparent 50.4%); pointer-events:none}
.flap {position:absolute;inset:0; clip-path:polygon(0 0,100% 0,50% 67%);background:#f0dcba; transform-origin:top; transform:rotateX(165deg); transition:transform 400ms cubic-bezier(.2,.8,.2,1)}
.stamp {position:absolute; bottom:20%;left:calc(50% - 1.75rem); width:3.5rem; height:3.5rem; display:grid;place-items:center;border-radius:46% 50% 45% 51%; border:3px double #fff5df; background:var(--seal); color:#fff5df; font-size:2rem;opacity:0;transform:translateY(-2rem) scale(1.2); transition:opacity .16s linear,transform .42s cubic-bezier(.22,1,.36,1); pointer-events:none}
:host([sealed]) .flap {transform:rotateX(0)}
:host([sealed]) .stamp {opacity:1;transform:none; transition-delay:.15s}
.botanical {position:absolute; inset:auto 0 0 auto; width:45%; height:75%; color:#8b8f64; pointer-events:none; opacity:.55}
button {font:600 .95rem system-ui; background:var(--seal);color:white;padding:.7rem 1.25rem; border:1px solid var(--wla-ink,#332c27);border-radius:2px;cursor:pointer;min-height:44px; min-width:44px; box-shadow:2px 3px 0 #392d24}
button:hover:not(:disabled){filter:brightness(1.12)}
button:active:not(:disabled){transform:translate(2px,2px);box-shadow:none}
button:focus-visible{outline:3px solid #135b59;outline-offset:4px}
button:disabled{opacity:.65;cursor:default}
footer{display:flex;align-items:center;gap:.75rem; flex-wrap:wrap}
output{font: .85rem system-ui}
@media(prefers-reduced-motion: reduce){*,*::before{transition:none!important;animation:none!important}}
</style>
<section part="panel" aria-labelledby="title">
  <h2 id="title" part="heading"><slot name="title">Letter seal</slot></h2>
  <p part="note"><slot>Close the envelope with the atelier stamp, or open it again before dispatch.</slot></p>
  <div class="envelope" part="envelope" aria-hidden="true">
    <svg class="botanical" viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M112 100Q79 42 39 6M90 66Q102 37 118 37M79 53Q56 58 33 42M61 33Q70 14 66 1M95 78Q68 74 50 83"/>
      <path d="M39 6Q14 12 30 23Q47 22 39 6ZM118 37Q96 31 98 48Q110 52 118 37ZM33 42Q28 65 51 61Q55 48 33 42ZM66 1Q54 10 63 20Q82 16 66 1ZM50 83Q55 99 74 87Q68 77 50 83Z" fill="currentColor" opacity=".4"/>
    </svg>
    <div class="flap" part="flap"></div><span class="stamp" part="stamp">✦</span>
  </div>
  <footer><button type="button" part="trigger" aria-pressed="false">Seal letter</button><output aria-live="polite" part="status">Open</output></footer>
</section>`;

export class WlaSealPress extends HTMLElement {
  static observedAttributes = ['sealed', 'disabled', 'recipient'];
  #button;
  #output;
  #abort;
  constructor() {
    super();
    this.attachShadow({mode:'open'}).append(template.content.cloneNode(true));
    this.#button = this.shadowRoot.querySelector('button');
    this.#output = this.shadowRoot.querySelector('output');
  }
  get sealed(){return this.hasAttribute('sealed')}
  set sealed(value){this.toggleAttribute('sealed',Boolean(value))}
  get disabled(){return this.hasAttribute('disabled')}
  set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
  get recipient(){return this.getAttribute('recipient') || ''}
  set recipient(value){ value == null ? this.removeAttribute('recipient') : this.setAttribute('recipient',String(value)) }
  connectedCallback(){
    this.#abort?.abort(); this.#abort=new AbortController();
    this.#button.addEventListener('click', () => {
      if(this.disabled) return;
      const previous=this.sealed;
      this.sealed=!previous;
      this.dispatchEvent(new CustomEvent('wla-seal-change',{bubbles:true,composed:true,detail:{sealed:this.sealed,previous,recipient:this.recipient}}));
    },{signal:this.#abort.signal});
    this.#render();
  }
  disconnectedCallback(){this.#abort?.abort()}
  attributeChangedCallback(){this.#render()}
  #render(){
    this.#button.disabled=this.disabled;
    this.#button.setAttribute('aria-pressed',String(this.sealed));
    this.#button.textContent=this.sealed?'Open letter':'Seal letter';
    this.#output.value=(this.sealed?'Sealed':'Open')+(this.recipient?' · '+this.recipient:'');
  }
}
if(!customElements.get('wla-seal-press')) customElements.define('wla-seal-press',WlaSealPress);
