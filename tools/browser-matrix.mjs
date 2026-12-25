// Original zero-dependency hosted Chrome DevTools Protocol check, against exact Pages artifact.
// Node >=22 provides fetch and WebSocket. Only the loopback static server and Chrome debugging socket are used.
import {spawn} from 'node:child_process';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const root=process.argv[2]??'_site',base='http://127.0.0.1:8767';
const catalog=JSON.parse(await readFile(join(root,'catalog.json'),'utf8'));
if(catalog.components.length!==catalog.count)throw Error('catalog count mismatch');
const chrome=process.env.BROWSER;
if(!chrome)throw Error('Set BROWSER to hosted Chrome executable');
const profile=await mkdtemp(join(tmpdir(),'wla-browser-'));
const browser=spawn(chrome,['--headless','--disable-gpu','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1','--no-first-run','--no-default-browser-check','--disable-background-networking','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws,serial=0,pending=new Map(),errors=[],external=[],httpErrors=[];
const assert=(ok,message)=>{if(!ok)throw Error(message)};
try{
  let port;
  for(let i=0;i<100;i++){try{port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0];break}catch{await sleep(100)}}
  assert(port,'Chrome debug port unavailable');
  let target;
  for(let i=0;i<100;i++){try{target=(await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page');if(target)break}catch{}await sleep(100)}
  assert(target?.webSocketDebuggerUrl,'Chrome page target unavailable');
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.addEventListener('open',res,{once:true});ws.addEventListener('error',rej,{once:true})});
  ws.addEventListener('message',e=>{
    const m=JSON.parse(e.data);
    if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}return}
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.exception?.description??m.params.exceptionDetails?.text);
    if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(x=>x.value??x.description).join(' '));
    if(m.method==='Network.requestWillBeSent'){const u=m.params.request.url;if(!u.startsWith(base+'/')&&!u.startsWith('data:')&&!u.startsWith('blob:'+base)&&u!=='about:blank')external.push(u)}
    if(m.method==='Network.responseReceived'){const {status,url}=m.params.response;if(status>=400&&!url.endsWith('/favicon.ico'))httpErrors.push(status+' '+url)}
  });
  const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial,timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout '+method))},30000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}))});
  const evaluate=async expression=>{const r=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value};
  for(const domain of ['Page','Runtime','Network'])await call(domain+'.enable');
  async function viewport(width,reduced){
    await call('Emulation.setDeviceMetricsOverride',{width,height:820,deviceScaleFactor:1,mobile:width<500});
    await call('Emulation.setTouchEmulationEnabled',{enabled:width<500,maxTouchPoints:1});
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]});
  }
  async function navigate(path,tags){
    await call('Page.navigate',{url:base+'/'+path});
    let state;
    for(let i=0;i<100;i++){try{state=await evaluate('document.readyState+"|"+location.pathname');if(state==='complete|/'+path)break}catch{}await sleep(80)}
    assert(state==='complete|/'+path,'page not ready '+path+' '+state);
    const ready=await evaluate(`Promise.race([Promise.all(${JSON.stringify(tags)}.map(t=>customElements.whenDefined(t))).then(()=>true),new Promise(r=>setTimeout(()=>r(false),3000))])`);
    assert(ready,'custom elements not registered '+path);
    const data=await evaluate(`(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,tags:${JSON.stringify(tags)}.map(t=>({tag:t,n:document.querySelectorAll(t).length,ready:[...document.querySelectorAll(t)].every(x=>x.shadowRoot)}))}))()`);
    assert(data.tags.every(x=>x.n===2&&x.ready),'missing dual independent instances '+path+' '+JSON.stringify(data.tags.filter(x=>x.n!==2||!x.ready)));
    assert(data.scroll<=data.width+2,'document horizontal overflow '+path+' '+JSON.stringify({width:data.width,scroll:data.scroll}));
    return data;
  }
  async function diagnoseViewport(width,path){
    const overflow=await evaluate(`(()=>{const hits=[];const walk=(root)=>{for(const e of root.querySelectorAll('*')){const r=e.getBoundingClientRect();if(r.width&&r.right>${width}+1)hits.push({tag:e.localName,cls:typeof e.className==='string'?e.className:'svg',host:e.getRootNode().host?.localName??null,left:Math.round(r.left*10)/10,right:Math.round(r.right*10)/10,width:Math.round(r.width*10)/10,scroll:e.scrollWidth,client:e.clientWidth});if(e.shadowRoot)walk(e.shadowRoot)}};walk(document);return {inner:innerWidth,root:document.documentElement.clientWidth,screen:screen.width,body:document.body.scrollWidth,visual:visualViewport.width,overflow:hits.sort((a,b)=>b.right-a.right).slice(0,20)}})()`);
    console.error('Viewport geometry diagnostic',path,JSON.stringify(overflow));
  }
  const tags=catalog.components.map(x=>x.tag);
  for(const width of [930,390,320])for(const reduced of [false,true]){
    await viewport(width,reduced);
    const result=await navigate('index.html',tags);
    if(result.width!==width)await diagnoseViewport(width,'index.html');
    assert(result.width===width,'actual gallery viewport width '+result.width+' expected '+width);
    assert(result.reduce===reduced,'motion preference not applied');
    // Host gallery search must narrow actual section visibility and reset accurately.
    const search=await evaluate(`(()=>{const f=document.querySelector('#catalog-filter'),q=f?.querySelector('input');if(!q)return null;q.value='zzzz-unmatched-phrase';q.dispatchEvent(new Event('input'));const empty=[...document.querySelectorAll('section.gallery')].every(s=>s.hidden);q.value='';q.dispatchEvent(new Event('input'));return {empty,all:[...document.querySelectorAll('section.gallery')].every(s=>!s.hidden)}})()`);
    assert(search?.empty&&search?.all,'catalog search visibility/reset');
    console.log('Gallery',width,reduced?'reduce':'motion',tags.length,'dual instances');
  }
  await viewport(390,true);
  for(const c of catalog.components){const result=await navigate(c.demo,[c.tag]);if(result.width!==390)await diagnoseViewport(390,c.demo);assert(result.reduce&&result.width===390,'actual demo viewport/motion mismatch '+c.tag+' '+result.width);console.log('Standalone',c.tag,result.width,'dual instances')}
  assert(errors.length===0,'browser errors: '+errors.join('\n'));
  assert(external.length===0,'unexpected external requests: '+external.join('\n'));
  assert(httpErrors.length===0,'HTTP errors: '+httpErrors.join('\n'));
  console.log('PASS: hosted browser matrix, 6 gallery viewport/motion combinations and '+catalog.count+' standalone demos, zero page errors/external requests.');
} finally {
  ws?.close();browser.kill('SIGTERM');await new Promise(r=>{if(browser.exitCode!==null)r();else{browser.once('exit',r);setTimeout(r,2000)}});await rm(profile,{recursive:true,force:true});
}
