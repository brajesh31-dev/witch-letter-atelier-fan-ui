#!/usr/bin/env python3
"""Validate the source-only guide catalog before final release; no external requests."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import hashlib
import json
import re

GUIDES={'API-STATE.md','ACCESSIBILITY.md','INSTALLATION.md','TROUBLESHOOTING.md','WORKED-EXAMPLE.md'}
ROOT=Path.cwd().resolve()
def require(condition,message):
    if not condition:
        raise RuntimeError(message)

def check_links(path,text):
    # Remove fenced examples and match inline Markdown links, including optional
    # fragments. External URLs are not fetched by this offline source check.
    prose=re.sub(r'```.*?```','',text,flags=re.S)
    count=0
    for link in re.findall(r'!?\[[^\]]*\]\(([^\s)]+)(?:\s+["\'][^"\']*["\'])?\)',prose):
        if link.startswith('#'): continue
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        local=(path.parent/unquote(u.path)).resolve()
        require(local==ROOT or ROOT in local.parents,f'link escapes repository: {path}: {link}')
        require(local.exists(),f'broken relative guide link: {path}: {link}')
        count+=1
    return count

def main():
    packages=sorted(Path('kits').glob('*/*/package.json'))
    require(len(packages)==97,'expected exactly 97 component folders')
    catalog=json.loads(Path('docs/GUIDE-CATALOG.json').read_text())
    require(catalog['format']=='wla-source-only-guide-catalog/1' and catalog['guideCount']==485 and catalog['components']==97,'invalid reviewed guide catalog')
    expected={row['path']:row for row in catalog['guides']}
    require(len(expected)==485 and len(catalog['guides'])==485,'duplicate or missing catalog paths')
    hashes=set();actual_paths=set();total_bytes=0;total_words=0;links=0
    for manifest in packages:
        package=json.loads(manifest.read_text())
        require(set(package['files'])=={'index.js','index.d.ts','README.md','LICENSE'},f'code-only package allowlist changed: {manifest}')
        for name in sorted(GUIDES):
            path=manifest.parent/name
            require(path.is_file(),f'missing source-only guide {path}')
            raw=path.read_bytes();text=raw.decode('utf8')
            digest=hashlib.sha256(raw).hexdigest()
            actual_paths.add(path.as_posix())
            entry=expected.get(path.as_posix())
            require(entry is not None,f'path missing from exact reviewed catalog {path}')
            git_blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
            require(entry['sha256']==digest and entry['gitBlob']==git_blob and entry['bytes']==len(raw),f'guide differs from reviewed exact bytes {path}')
            require(digest not in hashes,f'duplicate guide bytes {path}')
            hashes.add(digest)
            words=len(text.split())
            require(words>=100,f'guide lacks meaningful explanatory prose {path}')
            slug=manifest.parent.name
            require(str(package['name']) in text or 'wla-'+slug in text or slug.replace('-',' ').casefold() in text.splitlines()[0].casefold(),f'guide is not component-specific {path}')
            total_bytes+=len(raw);total_words+=words;links+=check_links(path,text)
    require(actual_paths==set(expected),'actual guide paths differ from exact reviewed catalog')
    require(len(hashes)==485,'expected exactly five substantive source-only guides for all 97 components')
    print(f'PASS: {len(hashes)} distinct source-only guides; {total_words} words, {total_bytes} UTF-8 bytes, {links} relative links; code-only allowlists unchanged.')

if __name__=='__main__':
    main()
