#!/usr/bin/env python3
"""Deterministic aggregate declaration export collision check; not a TypeScript compiler."""
from pathlib import Path
import json
import re

DECLARE = re.compile(r'\bexport\s+(?:declare\s+)?(?:interface|type|class|enum|const|function)\s+(\w+)')
LINE = re.compile(r"^export\s+(\*|\{[^}]+\})\s+from\s+['\"](\./kits/[a-z-]+/[a-z-]+/index\.js)['\"];?$")
def require(condition,message):
    if not condition:
        raise RuntimeError(message)

def main():
    package=json.loads(Path('package.json').read_text())
    expected_paths={v['types'] for k,v in package['exports'].items() if k!='.'}
    found_paths=set();names={};classes=set()
    for raw in Path('index.d.ts').read_text().splitlines():
        line=raw.strip()
        if not line or line.startswith('//'): continue
        m=LINE.fullmatch(line)
        require(m,f'unrecognized explicit declaration export: {line}')
        what,target=m.groups()
        target=target.removesuffix('.js')+'.d.ts'
        require(target in expected_paths,f'unexpected declaration source {target}')
        require(target not in found_paths,f'duplicate declaration source {target}')
        found_paths.add(target)
        source=Path(target).read_text()
        exported=set(DECLARE.findall(source))
        class_names=set(re.findall(r'\bexport\s+(?:declare\s+)?class\s+(Wla\w+)',source))
        require(len(class_names)==1,f'expected one public component class in {target}')
        picked=[]
        if what=='*':
            picked=[(x,x) for x in exported]
        else:
            for part in what.strip('{}').split(','):
                item=part.strip().removeprefix('type ').split(' as ')
                require(len(item) in (1,2),f'invalid explicit alias {part}')
                picked.append((item[0].strip(),item[-1].strip()))
        for original,alias in picked:
            require(original in exported,f'unknown source declaration {original} in {target}')
            require(alias not in names,f'aggregate declaration name {alias} collides: {names.get(alias)} / {target}')
            names[alias]=target
            if original in class_names:
                require(alias==original,f'component class renamed unexpectedly {target}')
                classes.add(alias)
        require(class_names<=set(x[0] for x in picked),f'component class omitted {target}')
    require(found_paths==expected_paths,'aggregate declaration paths do not match package export paths')
    require(len(classes)==len(expected_paths),'aggregate component class count mismatch')
    print(f'PASS: {len(classes)} component classes and {len(names)} unique declaration export names; explicit aliases verified. This is not compilation.')

if __name__=='__main__':
    main()
