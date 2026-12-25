// Original gallery-only search. No package runtime, storage, analytics or network requests.
const form=document.querySelector('#catalog-filter');
if(form){
  const search=form.querySelector('input'),category=form.querySelector('select'),status=form.querySelector('output');
  const sections=[...document.querySelectorAll('section.gallery')];
  const categories=new Map();
  for(const section of sections){
    const serial=section.querySelector('.serial')?.textContent??'';
    const pieces=serial.split('/').map(x=>x.trim());
    const raw=/^Kit \d+$/.test(pieces[0])?(pieces[1]||'Correspondence'):pieces[0];
    const normalized=raw.toLowerCase();
    const name=normalized.includes('dispatch')?'Dispatch':normalized.includes('botanical')?'Botanical archive':normalized.includes('reading')?'Reading room':normalized.includes('planning')?'Atelier planning':raw;
    section.dataset.catalogCategory=name;
    if(!categories.has(name))categories.set(name,0);
    categories.set(name,categories.get(name)+1);
  }
  for(const name of [...categories.keys()].sort()){const o=document.createElement('option');o.value=name;o.textContent=name;category.append(o)}
  const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('en').trim();
  const apply=()=>{
    const terms=normalize(search.value).split(/\s+/).filter(Boolean);let count=0;
    for(const section of sections){const text=normalize([section.querySelector('.serial')?.textContent,section.querySelector('h2')?.textContent,section.querySelector('p:not(.serial)')?.textContent].join(' ')),visible=(!category.value||category.value===section.dataset.catalogCategory)&&terms.every(t=>text.includes(t));section.hidden=!visible;if(visible)count++}
    status.value=count+' of '+sections.length+' components shown';
  };
  form.addEventListener('submit',e=>e.preventDefault());
  search.addEventListener('input',apply);category.addEventListener('change',apply);
  form.addEventListener('reset',()=>queueMicrotask(apply));apply();
}
