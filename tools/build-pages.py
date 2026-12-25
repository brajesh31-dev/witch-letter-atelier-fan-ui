#!/usr/bin/env python3
"""Build only the gallery's original code and standalone demos; derive catalog and SEO from exact live components."""
import argparse
import html
import json
import re
import shutil
from pathlib import Path
from xml.etree.ElementTree import Element, SubElement, tostring

BASE = "https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/"
PATH = re.compile(r"kits/([a-z]+(?:-[a-z]+)*)/([a-z]+(?:-[a-z]+)*)/index\.js")
SLUG = re.compile(r"wla-[a-z]+(?:-[a-z]+)*")

def metadata(source: str, title: str, url: str, description: str) -> str:
    # Original demo content remains unchanged; a one-column gallery grid must use
    # a zero-minimum flexible track so intrinsic controls cannot stretch the viewport.
    source = source.replace("main{display:grid;gap:1rem}",
                            "main{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem}")
    # Insert only missing page-specific metadata.
    additions = []
    if not re.search(r'<meta\s+[^>]*name=["\']viewport["\']', source, re.I):
        additions.append('<meta name="viewport" content="width=device-width,initial-scale=1">')
    if not re.search(r'<link\s+[^>]*rel=["\']canonical["\']', source, re.I):
        additions.append(f'<link rel="canonical" href="{html.escape(url, quote=True)}">')
    if not re.search(r'<meta\s+[^>]*name=["\']description["\']', source, re.I):
        additions.append(f'<meta name="description" content="{html.escape(description, quote=True)}">')
    if not re.search(r'<meta\s+[^>]*name=["\']twitter:card["\']', source, re.I):
        additions.extend([
            '<meta name="twitter:card" content="summary">',
            f'<meta name="twitter:title" content="{html.escape(title, quote=True)}">',
            f'<meta name="twitter:description" content="{html.escape(description, quote=True)}">',
        ])
    if not additions:
        return source
    meta = "\n".join(additions) + "\n"
    if re.search(r'</head\s*>', source, re.I):
        return re.sub(r'</head\s*>', lambda m: meta + m.group(0), source, count=1, flags=re.I)
    # Compact demos omit <head>; insert after title while still in the implied head.
    if re.search(r'</title\s*>', source, re.I):
        return re.sub(r'</title\s*>', lambda m: m.group(0) + "\n" + meta, source, count=1, flags=re.I)
    raise ValueError(f"Demo lacks a title: {url}")

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--root", default=".")
    parser.add_argument("--output", default="_site")
    args=parser.parse_args()
    root=Path(args.root).resolve()
    out=Path(args.output).resolve()
    if out == root or root not in out.parents:
        raise ValueError("Output must be a dedicated child directory of repository root")
    gallery=(root/"index.html").read_text(encoding="utf8")
    expected=int(re.search(r'(\d+) verified components',gallery).group(1))
    paths=[]
    for module in re.findall(r'<script[^>]+src="([^"]+)"', gallery):
        if module.startswith("kits/"):
            if not PATH.fullmatch(module): raise ValueError(f"Unexpected gallery module: {module}")
            paths.append(module.removesuffix("/index.js"))
    if len(paths)!=expected or len(set(paths))!=len(paths): raise ValueError("Gallery module count mismatch")
    if len(set(x.split("/")[-1] for x in paths))!=len(paths): raise ValueError("Duplicate component slug")
    if out.exists(): shutil.rmtree(out)
    out.mkdir()
    for name in ("index.html","gallery.css","robots.txt","gallery-search.js"):
        shutil.copyfile(root/name,out/name)
    catalog=[]
    for path in paths:
        kit,slug=path.split("/")[1:]
        tag="wla-"+slug
        if not SLUG.fullmatch(tag) or f"<{tag}" not in gallery: raise ValueError(f"Missing custom element {tag}")
        if f'href="{path}/demo.html"' not in gallery: raise ValueError(f"Missing standalone demo {path}")
        source=root/path
        manifest=json.loads((source/"package.json").read_text())
        if manifest.get("name")!="@brajesh31-dev/"+tag: raise ValueError(f"Unexpected package: {path}")
        if manifest.get("license")!="MIT" or manifest.get("dependencies"): raise ValueError(f"Unexpected rights/dependency metadata: {path}")
        dest=out/path
        dest.mkdir(parents=True)
        shutil.copyfile(source/"index.js",dest/"index.js")
        demo=(source/"demo.html").read_text(encoding="utf8")
        title=html.unescape(re.search(r'<title>(.*?)</title>',demo,re.S|re.I).group(1)).strip()
        url=BASE+path+"/demo.html"
        result=metadata(demo,title,url,manifest["description"])
        (dest/"demo.html").write_text(result,encoding="utf8")
        catalog.append({"slug":slug,"tag":tag,"kit":kit,"title":title,"description":manifest["description"],"demo":path+"/demo.html","package":manifest["name"],"version":manifest["version"]})
    (out/"catalog.json").write_text(json.dumps({"count":expected,"components":catalog},indent=2)+"\n",encoding="utf8")
    sitemap=Element("urlset",{"xmlns":"http://www.sitemaps.org/schemas/sitemap/0.9"})
    for url in [BASE]+[BASE+x["demo"] for x in catalog]:
        SubElement(SubElement(sitemap,"url"),"loc").text=url
    (out/"sitemap.xml").write_bytes(tostring(sitemap,encoding="utf-8",xml_declaration=True))
    actual={str(p.relative_to(out)) for p in out.rglob("*") if p.is_file()}
    allowed={"index.html","gallery.css","gallery-search.js","robots.txt","sitemap.xml","catalog.json"}
    allowed.update(f"{path}/{name}" for path in paths for name in ("index.js","demo.html"))
    if actual!=allowed: raise ValueError("Unexpected public artifact path")
    print(f"Built {expected} components and {len(actual)} allowlisted public files")
if __name__=="__main__": main()
