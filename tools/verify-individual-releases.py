#!/usr/bin/env python3
"""Audit immutable existing v1.0.0 archive bytes and optionally attach exact
same individual archives to separate release tags after explicit hosted approval.

No npm commands, repacking, registry writes, artifact execution, source changes,
historical release edits, clobbering or deletion. Default operation is offline
and read-only. A manual hosted workflow provides the only write-mode caller.
"""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import tarfile

REPO = 'brajesh31-dev/witch-letter-atelier-fan-ui'
BASELINE = '9728abd9a071c46577060b163795ca6bdcf57a88'
HISTORICAL = 'ac3257500299eecbb5e15ed9487f8d1e43119dc7'
HISTORY_ID = 497346431
TAG = 'v1.0.0'
SCOPE = '@brajesh31-dev/'
REGISTRY = 'https://npm.pkg.github.com'
META_SHA = '0305087157bf285693917301d7c82ed00d8c00c3b43bef2ef4618abf3a953486'
SUMS_SHA = 'e4eff37aae6dad24c7aa872fc2e8bd9239740014502e12c7d87c2ae6d3e3544b'
FILENAMES = {'LICENSE', 'README.md', 'index.js', 'index.d.ts', 'package.json'}
SAFE = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')
SHA = re.compile(r'^[0-9a-f]{40}$')
HEX = re.compile(r'^[0-9a-f]{64}$')

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def read_json(path):
    return json.loads(path.read_bytes())

def sha256(value):
    return hashlib.sha256(value).hexdigest()

def digests(value):
    return {'sha256': sha256(value), 'integrity': 'sha512-' + base64.b64encode(hashlib.sha512(value).digest()).decode(), 'size': len(value)}

def run(*args, cwd=None):
    return subprocess.check_output(args, cwd=cwd)

def git(source, *args):
    return run('git', *args, cwd=source)

def gh_api(path, optional=False):
    result = subprocess.run(['gh', 'api', path], capture_output=True)
    if result.returncode:
        if optional and b'HTTP 404' in result.stderr:
            return None
        raise RuntimeError('GitHub API failed for ' + path + ': ' + result.stderr.decode(errors='replace'))
    return json.loads(result.stdout)

def manifests(source):
    result = {}
    for file in sorted(source.glob('kits/*/*/package.json')):
        data = read_json(file)
        slug = file.parent.name
        require(SAFE.fullmatch(slug) and data['name'] == SCOPE+'wla-'+slug, 'Unexpected component manifest: '+str(file))
        require(data['name'] not in result and data['license']=='MIT' and data['publishConfig']['registry']==REGISTRY, 'Invalid manifest '+slug)
        require(set(data['files'])==FILENAMES-{'package.json'},'Unexpected manifest files '+slug)
        require(re.fullmatch(r'\d+\.\d+\.\d+',data['version']),'Version must be a concrete historical version')
        result[data['name']] = (file.parent.relative_to(source).as_posix(), data)
    require(len(result)==97,'Expected 97 existing controls')
    return result

def historical_metadata(archives, source):
    mb = (archives/'packages.json').read_bytes()
    sb = (archives/'SHA256SUMS').read_bytes()
    require(sha256(mb)==META_SHA and sha256(sb)==SUMS_SHA,'Immutable aggregate metadata differs')
    meta = json.loads(mb)
    require(meta['format']=='witch-letter-final-registry-archives/1' and meta['registry']==REGISTRY and meta['sourceCommit']==HISTORICAL and meta['components']==97 and meta['originalCodeOnly'] is True,'Historical metadata identity')
    records = meta['packages']
    require(len(records)==98 and len({r['name'] for r in records})==98 and len({r['file'] for r in records})==98,'Historical count/duplicates')
    table = {r['name']:r for r in records}
    lines = []
    for r in records:
        require(set(r)=={'name','version','file','integrity','sha256','size'},'Unknown historical metadata fields')
        require(re.fullmatch(r'\d+\.\d+\.\d+',r['version']) and HEX.fullmatch(r['sha256']) and isinstance(r['size'],int) and 0<r['size']<=5_000_000,'Invalid archive proof')
        require(r['file']==r['name'].removeprefix('@').replace('/','-')+'-'+r['version']+'.tgz' and re.fullmatch(r'[a-z0-9.-]+\.tgz',r['file']),'Unsafe archive path')
        require(r['integrity'].startswith('sha512-') and len(base64.b64decode(r['integrity'][7:],validate=True))==64,'Invalid SHA512')
        lines.append(f"{r['sha256']}  {r['file']}\n")
    require(sb.decode()==''.join(lines),'Historical SHA256SUMS order/content differs')
    current = manifests(source)
    umbrella = SCOPE+'witch-letter-atelier-ui'
    require(set(table)==set(current)|{umbrella} and table[umbrella]['version']=='1.0.0','Historical names differ from current source')
    return current, table

def validate_inventory(path, current, table):
    inv = read_json(path)
    require(inv['baseline']==BASELINE and inv['historicalRelease']=={'id':HISTORY_ID,'tag':TAG,'targetCommit':HISTORICAL},'Eligibility audit target mismatch')
    all_eligible, all_held = inv['eligible'],inv['held']
    umbrella=SCOPE+'witch-letter-atelier-ui'
    names = [e['name'] for e in all_eligible]+[e['name'] for e in all_held]
    require(len(names)==len(set(names))==98 and set(names)==set(current)|{umbrella},'Eligibility audit must account exactly for 97 controls and umbrella')
    eligible=[e for e in all_eligible if e['name']!=umbrella]
    held=[e for e in all_held if e['name']!=umbrella]
    require(bool(eligible),'No eligible control authorized')
    for e in all_held:
        require(isinstance(e['reason'],str) and e['reason'].strip(),'Held control needs explicit reason')
    for e in all_eligible:
        name=e['name'];r=table[name]
        require(e['version']==r['version'] and e['sha256']==r['sha256'] and e['archive']==r['file'] and e['archiveSize']==r['size'],'Historical version/archive proof mismatch '+name)
        require(SHA.fullmatch(e['sourceCommit']),'Exact historical source commit required '+name)
        if name==umbrella:
            require(e['slug']=='umbrella' and e['sourcePath']=='.' and e['sourceCommit']==HISTORICAL,'Umbrella audited identity mismatch')
            continue
        path, manifest=current[name]
        require(e['slug']==name.removeprefix(SCOPE+'wla-')==Path(path).name and e['sourcePath']==path,'Audit source path/name mismatch')
        require(e['version']==manifest['version'],'Current individual version mismatch '+name)
    return eligible, held

def inspect_tar(path, record, allowed):
    require(path.is_file() and not path.is_symlink(),'Archive absent/not regular: '+str(path))
    require(path.stat().st_size==record['size'],'Archive size mismatch '+record['name'])
    value=path.read_bytes()
    require(digests(value)=={k:record[k] for k in ('sha256','integrity','size')},'Archive exact digest mismatch '+record['name'])
    result={}
    with tarfile.open(path,'r:gz') as tar:
        members=tar.getmembers()
        require(len(members)==len(allowed),'Tar file count differs '+record['name'])
        total=0
        for m in members:
            p=PurePosixPath(m.name)
            require(m.isfile() and not p.is_absolute() and '..' not in p.parts and m.name.startswith('package/') and m.name not in result,'Nonregular/unsafe archive member')
            name=m.name.removeprefix('package/')
            require(name in allowed and name not in result and 0<=m.size<=2_000_000,'Unexpected archive content '+name)
            total+=m.size
            require(total<=10_000_000,'Expanded tar exceeds bounded review')
            # No extraction to disk; only original file bytes are read.
            result[name]=tar.extractfile(m).read()
        require(set(result)==allowed,'Tar allowlist mismatch '+record['name'])
    p=json.loads(result['package.json'])
    require(p['name']==record['name'] and p['version']==record['version'] and p['license']=='MIT','Archive manifest identity mismatch')
    require(p.get('publishConfig',{}).get('registry')==REGISTRY,'Archive manifest registry mismatch')
    require(not p.get('scripts') and not p.get('dependencies') and not p.get('optionalDependencies'),'Unexpected package executable hooks or dependencies')
    return result

def verify_historical_commit(history, source_path, data, commit):
    require(SHA.fullmatch(commit),'Invalid audited source commit')
    git(history,'merge-base','--is-ancestor',commit,HISTORICAL)
    for name,value in sorted(data.items()):
        require(git(history,'show',commit+':'+source_path+'/'+name)==value,
                'Audited historical source blob differs: '+commit+':'+source_path+'/'+name)
    return commit

def verify_source(source, archives, inventory, history=None):
    current, table=historical_metadata(archives,source)
    eligible, held=validate_inventory(inventory,current,table)
    umbrella_name=SCOPE+'witch-letter-atelier-ui'
    umbrella_allowed=set(FILENAMES)
    for path,_ in current.values():
        umbrella_allowed.update(path+'/'+name for name in FILENAMES-{'package.json'})
    umbrella=inspect_tar(archives/table[umbrella_name]['file'],table[umbrella_name],umbrella_allowed)
    require(len(json.loads(umbrella['package.json'])['exports'])==98,'Umbrella historical export count')
    if history:
        for n,v in sorted(umbrella.items()):
            require(git(history,'show',HISTORICAL+':'+n)==v,'Historical umbrella member mismatch: '+n)
    results=[]; failures=[]
    for e in eligible:
        r=table[e['name']]
        try:
            data=inspect_tar(archives/r['file'],r,set(FILENAMES))
            manifest=json.loads(data['package.json'])
            require(set(manifest['files'])==FILENAMES-{'package.json'} and manifest.get('main')=='./index.js' and manifest.get('types')=='./index.d.ts','Individual archive manifest allowlist/entrypoints')
            path=e['sourcePath']
            for name in ('index.js','index.d.ts','LICENSE','package.json'):
                present=(source/path/name).read_bytes()
                require(data[name]==present,'Current source differs from historical archive: '+path+'/'+name)
                if history:
                    require(git(history,'show',BASELINE+':'+path+'/'+name)==present,'Current source changed from approved baseline: '+path+'/'+name)
                if name!='package.json':
                    require(umbrella[path+'/'+name]==present,'Aggregate runtime/types/license differs: '+path+'/'+name)
            readme_same=data['README.md']==(source/path/'README.md').read_bytes()
            historical_commit=verify_historical_commit(history,path,data,e['sourceCommit']) if history else None
            results.append(dict(**e, integrity=r['integrity'], historicalCommit=historical_commit, latestReadmeMatches=readme_same, memberSha256={n:sha256(v) for n,v in sorted(data.items())}))
        except (RuntimeError,OSError,ValueError,KeyError,tarfile.TarError,subprocess.CalledProcessError) as exc:
            failures.append(f"{e['name']}: {exc}")
    if failures:
        raise RuntimeError('Historical package mismatches; stop before any release write:\n'+'\n'.join(failures))
    print(f"Verified {len(results)} eligible archives, {len(held)} held, 98 immutable historical metadata records; {sum(not r['latestReadmeMatches'] for r in results)} historical README differences.")
    print("Historical Git proof: "+("exact 5-member ancestors verified" if history else "not run (offline inspection only; release prohibited)"))
    return results, held

def remote_preflight(source, archives, expected_sha, inventory):
    require(os.environ.get('GITHUB_REPOSITORY')==REPO and os.environ.get('GITHUB_REF')=='refs/heads/main','Wrong hosted repo/ref')
    require(os.environ.get('GITHUB_SHA')==expected_sha and SHA.fullmatch(expected_sha),'Exact manual SHA required')
    require(git(source,'rev-parse','HEAD').decode().strip()==expected_sha,'Checkout differs')
    require(gh_api('repos/'+REPO+'/git/ref/heads/main')['object']['sha']==expected_sha,'main advanced; stop')
    git(source,'merge-base','--is-ancestor',BASELINE,expected_sha)
    git(source,'merge-base','--is-ancestor',HISTORICAL,BASELINE)
    release=gh_api('repos/'+REPO+'/releases/tags/'+TAG)
    require(release['id']==HISTORY_ID and release['tag_name']==TAG and not release['draft'] and not release['prerelease'],'Historical release identity differs')
    require(git(source,'rev-parse',TAG+'^{commit}').decode().strip()==HISTORICAL,'Historical tag target differs')
    assets=release['assets']
    require(len(assets)==100 and len({a['name'] for a in assets})==100,'Aggregate release assets changed')
    online={a['name']:a for a in assets}
    for name, digest in [('packages.json',META_SHA),('SHA256SUMS',SUMS_SHA)]:
        require(online[name].get('digest')=='sha256:'+digest,'Hosted metadata asset identity changed')
    for name in ('packages.json','SHA256SUMS'):
        run('gh','release','download',TAG,'--repo',REPO,'--pattern',name,'--dir',str(archives))
        require((archives/name).stat().st_size==online[name]['size'],'Metadata asset size mismatch')
    current,table=historical_metadata(archives,source)
    require(set(online)=={r['file'] for r in table.values()}|{'packages.json','SHA256SUMS'},'Remote aggregate asset roster mismatch')
    eligible,_=validate_inventory(inventory,current,table)
    for r in table.values():
        a=online[r['file']]
        require(a['size']==r['size'] and a.get('digest')=='sha256:'+r['sha256'],'Remote asset proof differs '+r['file'])
    # Inspect aggregate read-only; do not download held individual archives.
    names=[table[SCOPE+'witch-letter-atelier-ui']['file']]+[e['archive'] for e in eligible]
    for name in names:
        run('gh','release','download',TAG,'--repo',REPO,'--pattern',name,'--dir',str(archives))
    return verify_source(source,archives,inventory,history=source)

def release_tag(record):
    return record['slug']+'-v'+record['version']

def release_title(record):
    return 'Witch Letter Atelier — '+record['slug'].replace('-',' ').title()+' v'+record['version']

def evidence(record):
    # Stable immutable evidence, independent of workflow run/time.
    return {'format':'wla-individual-historical-archive/1','aggregateReleaseId':HISTORY_ID,'aggregateTag':TAG,'aggregateCommit':HISTORICAL,'package':record['name'],'version':record['version'],'archive':record['archive'],'sha256':record['sha256'],'integrity':record['integrity'],'size':record['archiveSize'],'exactHistoricalSourceCommit':record['historicalCommit'],'memberSha256':record['memberSha256'],'originalCodeOnly':True,'registryPublication':False}

def evidence_bytes(record):
    return (json.dumps(evidence(record),indent=2,sort_keys=True)+'\n').encode()

def checksums_bytes(record):
    return (record['sha256']+'  '+record['archive']+'\n').encode()

def check_existing(record):
    tag=release_tag(record)
    require(SAFE.fullmatch(record['slug']) and re.fullmatch(r'[a-z0-9.-]+',tag),'Unsafe individual tag')
    release=gh_api('repos/'+REPO+'/releases/tags/'+tag,optional=True)
    ref=gh_api('repos/'+REPO+'/git/ref/tags/'+tag,optional=True)
    if release is None:
        require(ref is None,'Standalone tag without release exists; do not overwrite '+tag)
        return False
    require(ref is not None and ref['object']['type']=='commit' and ref['object']['sha']==record['historicalCommit'],'Existing individual tag differs '+tag)
    require(not release['draft'] and not release['prerelease'] and release['tag_name']==tag and release['name']==release_title(record),'Existing named release differs '+tag)
    expected={record['archive']:(record['sha256'],record['archiveSize']),'SHA256SUMS':(sha256(checksums_bytes(record)),len(checksums_bytes(record))),'release-evidence.json':(sha256(evidence_bytes(record)),len(evidence_bytes(record)))}
    assets=release['assets']
    require(len(assets)==3 and {a['name'] for a in assets}==set(expected),'Existing release asset roster differs '+tag)
    for a in assets:
        digest,size=expected[a['name']]
        require(a.get('digest')=='sha256:'+digest and a['size']==size,'Existing immutable asset differs '+tag+'/'+a['name'])
    return True

def publish_individual(source,archives,expected_sha,records):
    require(os.environ.get('GITHUB_EVENT_NAME')=='workflow_dispatch' and os.environ.get('WLA_APPROVE_INDIVIDUAL_RELEASES')=='yes','Explicit manual release gate required')
    require(all(r['historicalCommit'] and SHA.fullmatch(r['historicalCommit']) for r in records),'Historical source proof required')
    state={release_tag(r):check_existing(r) for r in records} # global preflight before any write
    for r in records:
        tag=release_tag(r)
        require(gh_api('repos/'+REPO+'/git/ref/heads/main')['object']['sha']==expected_sha,'main advanced; stop before additional writes')
        if state[tag]:
            print('Verified existing immutable individual release '+tag);continue
        require(not check_existing(r),'Release appeared concurrently; stop rather than overwrite')
        folder=archives/'individual-evidence'/tag
        folder.mkdir(parents=True,exist_ok=False)
        (folder/'SHA256SUMS').write_bytes(checksums_bytes(r))
        (folder/'release-evidence.json').write_bytes(evidence_bytes(r))
        title=release_title(r)
        note='Original historical package archive copied byte-for-byte from the existing v1.0.0 aggregate release. SHA256SUMS and release-evidence.json provide exact provenance. No npm or registry publication, version mutation or repack.'
        # gh release create fails if tag/release concurrently exists; never clobber.
        run('gh','release','create',tag,str(archives/r['archive']),str(folder/'SHA256SUMS'),str(folder/'release-evidence.json'),'--repo',REPO,'--target',r['historicalCommit'],'--title',title,'--notes',note,'--latest=false')
        require(check_existing(r),'New individual release not verified '+tag)
        print('Verified newly attached immutable individual release '+tag)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source',type=Path,default=Path('.'))
    ap.add_argument('--archives',type=Path,required=True)
    ap.add_argument('--inventory',type=Path,required=True)
    ap.add_argument('--hosted',action='store_true')
    ap.add_argument('--history',type=Path,help='Authorized read-only exact Git history clone (offline verification only)')
    ap.add_argument('--expected-sha')
    ap.add_argument('--publish',action='store_true')
    args=ap.parse_args()
    require(not args.publish or args.hosted,'Offline publication prohibited')
    if args.hosted:
        require(args.history is None,'Hosted proof uses exact checked-out history only')
        require(args.expected_sha and SHA.fullmatch(args.expected_sha),'Exact expected main SHA required')
        args.archives.mkdir(parents=True,exist_ok=False)
        records,held=remote_preflight(args.source.resolve(),args.archives.resolve(),args.expected_sha,args.inventory.resolve())
        # Verify existing individual releases and conflicts in read-only job too.
        status=[check_existing(r) for r in records]
        print(f'Existing exact individual releases: {sum(status)}; missing: {len(status)-sum(status)}; held: {len(held)}')
        if args.publish:
            publish_individual(args.source.resolve(),args.archives.resolve(),args.expected_sha,records)
    else:
        verify_source(args.source.resolve(),args.archives.resolve(),args.inventory.resolve(),history=args.history.resolve() if args.history else None)

if __name__=='__main__':
    main()
