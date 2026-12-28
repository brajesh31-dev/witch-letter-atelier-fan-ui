#!/usr/bin/env python3
"""Offline scope-only repack of root-audited immutable Witch Letter release archives."""
import argparse, base64, gzip, hashlib, io, json, re, tarfile
from pathlib import Path, PurePosixPath
SOURCE_SCOPE='@brajesh31-dev/'
SCOPES=('brajesh31-dev','brajesh31')
REGISTRY='https://registry.npmjs.org'
ROOT_FILES={'index.js','index.d.ts','README.md','LICENSE','package.json'}
BLOCKED_FIELDS={'dependencies','optionalDependencies','peerDependencies','devDependencies','bundledDependencies','bundleDependencies','scripts','bin'}
BASELINE='9728abd'
def need(condition,msg):
    if not condition: raise ValueError(msg)
def sha(data): return hashlib.sha256(data).hexdigest()
def integrity(data): return 'sha512-'+base64.b64encode(hashlib.sha512(data).digest()).decode('ascii')
def jbytes(obj): return (json.dumps(obj,ensure_ascii=False,indent=2)+'\n').encode()
def load(p): return json.loads(p.read_bytes())
def read_regular(p):
    need(p.is_file() and not p.is_symlink(),f'not a regular file: {p}')
    return p.read_bytes()
def safe_leaf(s):
    need(isinstance(s,str) and re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]*\.tgz',s) is not None,'invalid archive filename')
    return s
def inspect_tar(data):
    result={}
    with tarfile.open(fileobj=io.BytesIO(data),mode='r:gz') as t:
        for m in t:
            p=PurePosixPath(m.name)
            need(m.isfile() and not m.issym() and not m.islnk() and m.name==str(p) and len(p.parts)>1 and p.parts[0]=='package' and not any(x in ('.','..') for x in p.parts),'unsafe member: '+m.name)
            relative='/'.join(p.parts[1:])
            need(relative not in result,'duplicate member: '+relative)
            need(m.size<=16*1024*1024,'oversize member')
            f=t.extractfile(m); need(f is not None,'missing member')
            buf=f.read();need(len(buf)==m.size,'member byte length')
            result[relative]=buf
    return result
def pack(files):
    raw=io.BytesIO()
    with tarfile.open(fileobj=raw,mode='w',format=tarfile.USTAR_FORMAT) as t:
        for name,data in sorted(files.items()):
            h=tarfile.TarInfo('package/'+name);h.size=len(data);h.mode=0o644;h.uid=h.gid=0;h.mtime=0;h.uname=h.gname=''
            t.addfile(h,io.BytesIO(data))
    out=io.BytesIO()
    with gzip.GzipFile(filename='',mode='wb',fileobj=out,mtime=0,compresslevel=9) as z:z.write(raw.getvalue())
    return out.getvalue()
def roster(source):
    items={}
    paths=sorted(source.glob('kits/*/*/package.json'))
    need(len(paths)==97,'expected 97 component manifests')
    for p in paths+[source/'package.json']:
        manifest=load(p);name=manifest['name'];version=manifest['version'];root=p.parent==source
        need(name.startswith(SOURCE_SCOPE+('witch-letter-atelier-ui' if root else 'wla-')),'unexpected identity '+name)
        need(name not in items and re.fullmatch(r'\d+\.\d+\.\d+',version),'invalid name/version')
        need(manifest.get('license')=='MIT','license')
        need(not any(manifest.get(k) for k in BLOCKED_FIELDS),'dependency or executable manifest: '+name)
        allowed=set(ROOT_FILES)
        if root:
            need(version=='1.0.0' and len(manifest['exports'])==98,'unexpected umbrella version/exports')
            for child in paths:
                allowed.update((child.parent.relative_to(source)/f).as_posix() for f in ROOT_FILES-{'package.json'})
        items[name]={'version':version,'dir':p.parent,'allowed':allowed,'manifest':manifest}
    return items
def validate_manifest(manifest,expected,scope,registry):
    need(manifest['name']==scope and manifest['version']==expected['version'] and manifest.get('license')=='MIT','manifest identity')
    need(manifest.get('type')=='module' and not manifest.get('private') and not any(manifest.get(k) for k in BLOCKED_FIELDS),'runtime dependencies, scripts, private or module type')
    need(manifest.get('publishConfig',{}).get('registry')==registry,'registry destination mismatch')
    need(manifest['exports']==expected['manifest']['exports'],'export shapes differ from baseline')
    exports={}
    for k,entry in manifest['exports'].items():
        need(isinstance(entry,dict) and set(entry)=={'types','import'},'unexpected conditional export')
        for field,target in entry.items():
            need(target.startswith('./') and target[2:] in expected['allowed'],'export outside exact allowlist')
            exports[(k,field)]=target
    for field in ('main','types'):
        need(manifest[field].startswith('./') and manifest[field][2:] in expected['allowed'],'entry outside allowlist')
    return exports
def historical_inputs(source,archives,audit_path,test_only=False):
    expected=roster(source); audit=load(audit_path)
    need(audit.get('baseline','').startswith(BASELINE),'wrong source baseline')
    release=audit.get('historicalRelease',{})
    need(release.get('tag')=='v1.0.0','wrong release')
    if test_only:
        need(audit.get('testOnly') is True,'fixture mode requires explicit testOnly')
    else:
        need(audit.get('testOnly') is not True and release.get('id')==497346431 and release.get('targetCommit')=='ac3257500299eecbb5e15ed9487f8d1e43119dc7','historical audit release identity')
    approved=audit.get('eligible');held=audit.get('held')
    need(isinstance(approved,list) and isinstance(held,list),'root rights audit roster required')
    decisions={r['name']:r for r in approved+held}
    need(len(decisions)==len(approved)+len(held)==98 and set(decisions)==set(expected),'all identities must have a root eligibility decision')
    approved_names={r['name'] for r in approved}
    need(all(isinstance(r.get('reason'),str) and r['reason'] for r in held),'held identities require reasons')
    published=load(archives/'packages.json')
    need(published.get('format')=='witch-letter-final-registry-archives/1' and published.get('registry')=='https://npm.pkg.github.com' and published.get('components')==97 and published.get('originalCodeOnly') is True,'historical packages.json schema')
    need(test_only or published.get('sourceCommit')==release.get('targetCommit'),'historical manifest commit mismatch')
    records=published.get('packages');need(isinstance(records,list) and len(records)==98,'historical manifest must inventory all 98 packages')
    expected_sums=[]; seen=set(); eligible={}
    for r in records:
        name=r['name'];need(name in expected and name not in seen,'unexpected/duplicate historical package');seen.add(name)
        info=expected[name];need(r['version']==info['version'],'version differs')
        filename=safe_leaf(r['file']);data=read_regular(archives/filename)
        need(sha(data)==r['sha256'] and integrity(data)==r['integrity'] and len(data)==r['size'],'historical digest mismatch '+name)
        expected_sums.append(r['sha256']+'  '+filename)
        if name not in approved_names:continue
        decision=decisions[name]
        need(decision['version']==r['version'] and decision['sha256']==r['sha256'] and decision['archive']==r['file'] and decision['archiveSize']==r['size'],'rights audit and historical manifest mismatch '+name)
        source_dir=info['dir'].relative_to(source).as_posix()
        need(decision.get('sourcePath') in (source_dir,source_dir+'/package.json','package.json' if source_dir=='.' else source_dir+'/index.js'),'audit source path differs '+name)
        files=inspect_tar(data);need(set(files)==info['allowed'],'historic exact allowlist mismatch '+name)
        manifest=json.loads(files['package.json'])
        exports=validate_manifest(manifest,info,name,'https://npm.pkg.github.com')
        for rel in info['allowed']-{'package.json'}:
            # Historical README can differ from the current source; original runtime/types/license must agree.
            if rel.endswith(('.js','.d.ts')) or rel.endswith('LICENSE'):
                need(files[rel]==read_regular(info['dir']/rel),'historical source differs: '+name+' '+rel)
        eligible[name]={'record':r,'expected':info,'files':files,'manifest':manifest,'exports':exports}
    actual_sums=(archives/'SHA256SUMS').read_text().splitlines()
    need(len(actual_sums)==98 and sorted(actual_sums)==sorted(expected_sums),'historical SHA256SUMS mismatch')
    need(seen==set(expected),'archive manifest missing package identity')
    # Umbrella embeds all controls, so no umbrella rebundle if one of its constituents is ineligible.
    if len(eligible)<98:need(SOURCE_SCOPE+'witch-letter-atelier-ui' not in eligible,'umbrella must be held if any constituent rights gate held')
    return eligible,{**audit,'mode':'local-test-only' if test_only else 'root-verified-historical'}
def prepare(source,archives,audit_path,output,test_only=False):
    eligible,audit=historical_inputs(source,archives,audit_path,test_only)
    need(not output.exists() or output.is_dir() and not any(output.iterdir()),'output must be fresh')
    output.mkdir(parents=True,exist_ok=True)
    all_rows=[]
    for scope in SCOPES:
        dir=output/scope; (dir/'archives').mkdir(parents=True);(dir/'evidence').mkdir()
        rows=[]
        for name,entry in sorted(eligible.items()):
            basename=name.removeprefix(SOURCE_SCOPE);newname='@'+scope+'/'+basename
            manifest=json.loads(jbytes(entry['manifest']))
            manifest['name']=newname;manifest['publishConfig']['registry']=REGISTRY
            validate_manifest(manifest,entry['expected'],newname,REGISTRY)
            files=dict(entry['files']);files['package.json']=jbytes(manifest)
            data=pack(files);filename=scope+'-'+basename+'-'+manifest['version']+'.tgz'
            path=dir/'archives'/filename;path.write_bytes(data)
            record={'sourceName':name,'name':newname,'version':manifest['version'],'historicalArchive':entry['record']['file'],'historicalSha256':entry['record']['sha256'],'candidateArchive':'archives/'+filename,'sha256':sha(data),'integrity':integrity(data),'size':len(data),'mode':audit['mode'],'submission':'not-performed','files':[{'path':p,'sha256':sha(v),'bytes':len(v)} for p,v in sorted(files.items())],'originalPayload':[{'path':p,'sha256':sha(v),'bytes':len(v)} for p,v in sorted(entry['files'].items()) if p!='package.json'],'exports':manifest['exports']}
            (dir/'evidence'/filename.replace('.tgz','.json')).write_bytes(jbytes(record));rows.append(record)
        (dir/'SHA256SUMS').write_text(''.join(f"{r['sha256']}  {r['candidateArchive']}\n" for r in rows))
        (dir/'inventory.json').write_bytes(jbytes({'mode':audit['mode'],'scope':'@'+scope,'registry':REGISTRY,'submission':'not-performed','packages':rows}))
        all_rows.extend(rows)
    print(f'Prepared {len(all_rows)} offline candidates for {len(eligible)} historical identities; mode={audit["mode"]}; no registry calls or submissions.')
    return all_rows
def args():
    p=argparse.ArgumentParser()
    for flag in ('source','archives','audit','output'):p.add_argument('--'+flag,required=True,type=Path)
    p.add_argument('--test-only',action='store_true')
    return p.parse_args()
if __name__=='__main__':
    a=args();prepare(a.source.resolve(),a.archives.resolve(),a.audit.resolve(),a.output.resolve(),a.test_only)
