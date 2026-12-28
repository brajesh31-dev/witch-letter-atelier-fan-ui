#!/usr/bin/env python3
"""Re-verify exact historical payloads, reproducibility and local resolution without runtime execution."""
import concurrent.futures, importlib.util, json, os, subprocess, tempfile
from pathlib import Path
spec=importlib.util.spec_from_file_location('wla_prepare',Path(__file__).with_name('prepare-wla-npm.py'))
w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
def tree(p): return sorted(f.relative_to(p).as_posix() for f in p.rglob('*') if f.is_file())
def run_install(task,tmp):
    scope,name,entry,path=task
    consumer=Path(tempfile.mkdtemp(prefix='consumer-',dir=tmp))
    pkg=consumer/'package.json';pkg.write_text('{"name":"offline-test","version":"1.0.0","private":true}\n')
    user=consumer/'user.npmrc';glob=consumer/'global.npmrc';user.touch();glob.touch()
    env={**os.environ,'NPM_CONFIG_OFFLINE':'true','NPM_CONFIG_AUDIT':'false','NPM_CONFIG_REGISTRY':'http://127.0.0.1:9'}
    subprocess.run(['npm','install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-update-notifier','--package-lock=false','--loglevel=error','--userconfig',str(user),'--globalconfig',str(glob),'--cache',str(consumer/'cache'),'--registry','http://127.0.0.1:9',str(path.resolve())],cwd=consumer,env=env,check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    newname='@'+scope+'/'+name.removeprefix(w.SOURCE_SCOPE)
    installed=consumer/'node_modules'/newname
    candidate=w.inspect_tar(path.read_bytes())
    w.need(tree(installed)==sorted(candidate),'installed file inventory '+newname)
    for rel,data in candidate.items():w.need((installed/rel).read_bytes()==data,'installed byte mismatch '+newname+' '+rel)
    # Resolve import condition via import.meta.resolve, without import/evaluation. Validate exported type destinations directly.
    exports=json.loads(candidate['package.json'])['exports']
    resolver=consumer/'resolve.mjs'
    resolver.write_text("""import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const {name,root,exports}=JSON.parse(process.argv[2]);
for(const [sub,conditions] of Object.entries(exports)){
 const spec=sub==='.'?name:name+'/'+sub.slice(2);
 const actual=fs.realpathSync(fileURLToPath(import.meta.resolve(spec)));
 const expected=fs.realpathSync(path.join(root,conditions.import));
 if(actual!==expected)throw Error('import resolution '+spec);
 if(!fs.statSync(path.join(root,conditions.types)).isFile())throw Error('type target '+spec);
}
""")
    subprocess.run(['node',str(resolver),json.dumps({'name':newname,'root':str(installed),'exports':exports})],cwd=consumer,check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    return (len(candidate)-1,len(exports),len(exports))
def verify(source,archives,audit,output,test_only):
    eligible,auth=w.historical_inputs(source,archives,audit,test_only)
    tasks=[]; exact_payload=0
    for scope in w.SCOPES:
        dir=output/scope;inventory=w.load(dir/'inventory.json');rows=inventory['packages'];w.need(len(rows)==len(eligible),'scope inventory')
        expected_files=[]
        for r in rows:
            name=r['sourceName'];entry=eligible[name];newname='@'+scope+'/'+name.removeprefix(w.SOURCE_SCOPE)
            arc=dir/r['candidateArchive'];data=arc.read_bytes();files=w.inspect_tar(data)
            w.need(w.sha(data)==r['sha256'] and w.integrity(data)==r['integrity'] and len(data)==r['size'],'candidate digest mismatch')
            w.need(set(files)==set(entry['files']),'candidate allowlist')
            for rel,base in entry['files'].items():
                if rel=='package.json':continue
                w.need(files[rel]==base,'historical payload byte mismatch '+name+' '+rel);exact_payload+=1
            old=entry['manifest'];new=json.loads(files['package.json'])
            expected=json.loads(w.jbytes(old));expected['name']=newname;expected['publishConfig']['registry']=w.REGISTRY
            w.need(new==expected,'unexpected manifest modification')
            w.validate_manifest(new,entry['expected'],newname,w.REGISTRY)
            w.need(r['submission']=='not-performed' and r['mode']==auth['mode'],'submission/mode')
            e=dir/'evidence'/arc.name.replace('.tgz','.json')
            w.need(w.load(e)==r,'evidence mismatch')
            expected_files.extend([arc.relative_to(dir).as_posix(),e.relative_to(dir).as_posix()])
            tasks.append((scope,name,entry,arc))
        w.need(tree(dir)==sorted(expected_files+['SHA256SUMS','inventory.json']),'candidate inventory mismatch')
    with tempfile.TemporaryDirectory(prefix='wla-offline-verify-') as tmp:
        rebuilt=Path(tmp)/'replay';w.prepare(source,archives,audit,rebuilt,test_only)
        files=tree(output);w.need(files==tree(rebuilt),'replay file inventory')
        for p in files:w.need((output/p).read_bytes()==(rebuilt/p).read_bytes(),'non deterministic replay '+p)
        print('PASS deterministic replay',len(files),'files byte-identical')
        installed=payload=imports=types=0
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            futures=[pool.submit(run_install,t,tmp) for t in tasks]
            for f in concurrent.futures.as_completed(futures):
                b,i,t=f.result();installed+=1;payload+=b;imports+=i;types+=t
                if installed%25==0:print('PASS offline installations',installed,'/',len(tasks),flush=True)
        w.need(payload==exact_payload,'installed original payload count')
        print(f'PASS {installed} exact offline installations; {payload} original historical payload byte matches; {imports} import resolutions and {types} type targets; no runtime execution or registry publication.')
if __name__=='__main__':
    a=w.args();verify(a.source.resolve(),a.archives.resolve(),a.audit.resolve(),a.output.resolve(),a.test_only)
