#!/usr/bin/env python3
"""Build a precise release from immutable registry archives, not repacked historical editions.
Run only in authorized final GitHub Actions job, after the 97-control preview gate.
"""
from pathlib import Path, PurePosixPath
import base64
import hashlib
import json
import os
import subprocess
import tarfile

REGISTRY = 'https://npm.pkg.github.com'
SCOPE = '@brajesh31-dev/'
OUT = Path('release-dist')
ROOT_FILES = {'LICENSE','README.md','index.js','index.d.ts','package.json'}
INDIVIDUAL_FILES = ROOT_FILES
TARGET = 97
def require(ok, message):
    if not ok:
        raise RuntimeError(message)

def npm(*args):
    return subprocess.run(['npm', *args], check=True, text=True, stdout=subprocess.PIPE).stdout

def digest(path):
    data = path.read_bytes()
    return {'integrity':'sha512-'+base64.b64encode(hashlib.sha512(data).digest()).decode(),
            'sha256':hashlib.sha256(data).hexdigest(),'size':len(data)}

def inspect_archive(path, expected, name, version):
    with tarfile.open(path, 'r:gz') as tar:
        all_members=tar.getmembers()
        require(all(m.isfile() and m.name.startswith('package/') and '..' not in PurePosixPath(m.name).parts for m in all_members), 'unexpected tar member '+name)
        files=[m.name.removeprefix('package/') for m in all_members]
        require(len(files)==len(set(files)) and set(files)==expected, 'unexpected tar inventory '+name)
        package=tar.extractfile('package/package.json')
        manifest=json.load(package)
        require(manifest.get('name')==name and manifest.get('version')==version and manifest.get('license')=='MIT', 'unexpected package identity '+name)
    return dict(name=name,version=version,file=path.name,**digest(path))

def registry_integrity(name, version):
    raw=npm('view',name+'@'+version,'dist.integrity','--registry='+REGISTRY,'--json')
    value=json.loads(raw)
    require(isinstance(value,str) and value.startswith('sha512-'),'missing registry integrity '+name)
    return value

def pack_registry(name, version, allowed):
    expected=registry_integrity(name,version)
    packed=json.loads(npm('pack',name+'@'+version,'--registry='+REGISTRY,'--ignore-scripts','--json','--pack-destination',str(OUT)))[0]
    file=OUT/packed['filename']
    require(file.parent.resolve()==OUT.resolve() and file.is_file(),'unexpected archive path')
    info=inspect_archive(file,allowed,name,version)
    require(info['integrity']==expected,'archive integrity mismatch '+name)
    return info

def run():
    require(os.getenv('GITHUB_REF')=='refs/heads/main','main only')
    require(os.getenv('NODE_AUTH_TOKEN'),'authorized registry credentials required')
    require(not OUT.exists(),'fresh output directory required')
    manifests=sorted(Path('kits').glob('*/*/package.json'))
    require(len(manifests)==TARGET,'expected exactly 97 standalone packages')
    root=json.loads(Path('package.json').read_text())
    name,version=root['name'],root['version']
    require(name==SCOPE+'witch-letter-atelier-ui' and version=='1.0.0','final umbrella version not enabled')
    allowed=set(ROOT_FILES)
    records=[]
    names=set()
    OUT.mkdir()
    for manifest in manifests:
        p=json.loads(manifest.read_text())
        require(p['name'].startswith(SCOPE+'wla-') and p['name'] not in names and p['license']=='MIT','invalid individual identity')
        require(p['publishConfig']['registry']==REGISTRY,'registry mismatch')
        names.add(p['name'])
        allowed.update(str(manifest.parent/x) for x in ROOT_FILES-{'package.json'})
        records.append(pack_registry(p['name'],p['version'],INDIVIDUAL_FILES))
    require(len(root['exports'])==TARGET+1,'umbrella export count')
    packed=json.loads(npm('pack','--offline','--ignore-scripts','--json','--pack-destination',str(OUT)))[0]
    archive=OUT/packed['filename']
    require(archive.parent.resolve()==OUT.resolve() and archive.is_file() and archive.suffix=='.tgz','unexpected final umbrella archive path')
    archive=archive.resolve(strict=True)
    final=inspect_archive(archive,allowed,name,version)
    # A previous successful publication can be resumed only with the exact same bytes.
    query=subprocess.run(['npm','view',name+'@'+version,'dist.integrity','--registry='+REGISTRY,'--json'],text=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
    if query.returncode:
        require('E404' in query.stderr,'cannot verify absence of final registry version')
        npm('publish',str(archive),'--registry='+REGISTRY,'--access','public','--ignore-scripts')
    else:
        require(json.loads(query.stdout)==final['integrity'],'immutable umbrella already exists with different bytes')
    require(registry_integrity(name,version)==final['integrity'],'final registry integrity mismatch')
    # Re-download into a separate temporary directory so comparison cannot overwrite the local tar.
    from tempfile import TemporaryDirectory
    with TemporaryDirectory() as tmp:
        fetched=json.loads(npm('pack',name+'@'+version,'--registry='+REGISTRY,'--ignore-scripts','--json','--pack-destination',tmp))[0]
        require(digest(Path(tmp)/fetched['filename'])==digest(archive),'final registry tar differs from packed archive')
    records.append(final)
    require(len(records)==98,'registry archive count')
    (OUT/'packages.json').write_text(json.dumps({'format':'witch-letter-final-registry-archives/1','registry':REGISTRY,'sourceCommit':os.environ['GITHUB_SHA'],'components':TARGET,'originalCodeOnly':True,'packages':records},indent=2)+'\n')
    (OUT/'SHA256SUMS').write_text(''.join(f"{x['sha256']}  {x['file']}\n" for x in records))
    require(len(list(OUT.iterdir()))==100,'unexpected release asset count')
    print('Verified 98 exact original-code registry archives and two integrity manifest assets.')

if __name__=='__main__':
    run()
