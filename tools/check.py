#!/usr/bin/env python3
"""Validate the generated pages, assets, sitemap, structured data and internal links."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json, sys, xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
SITE=ROOT/'site' if (ROOT/'site').is_dir() else ROOT
class Document(HTMLParser):
    def __init__(self,text):
        super().__init__(convert_charrefs=True)
        self.ids=set();self.refs=[];self.h1=0;self.metas={};self.canonical=[];self.schemas=[];self.in_schema=False;self.schema='';self.in_title=False;self.title=''
        self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get('id'):self.ids.add(a['id'])
        if tag=='h1':self.h1+=1
        if tag=='title':self.in_title=True
        if tag=='meta' and 'name' in a:self.metas[a['name']]=a.get('content','')
        if tag=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href'))
        if tag=='script' and a.get('type')=='application/ld+json':self.in_schema=True;self.schema=''
        if tag in ('a','link') and a.get('href'):self.refs.append(a['href'])
        if tag in ('img','script') and a.get('src'):self.refs.append(a['src'])
        if tag=='img' and 'alt' not in a:raise AssertionError('Missing image alt')
        if tag=='img' and a.get('srcset'):
            self.refs.extend(x.strip().split()[0] for x in a['srcset'].split(','))
    def handle_data(self,data):
        if self.in_schema:self.schema+=data
        if self.in_title:self.title+=data
    def handle_endtag(self,tag):
        if tag=='script' and self.in_schema:self.schemas.append(json.loads(self.schema));self.in_schema=False
        if tag=='title':self.in_title=False

def main():
    docs={p.resolve():Document(p.read_text()) for p in SITE.rglob('*.html')}
    errors=[];links=0; titles=[];descriptions=[];indexable=set()
    for file,doc in docs.items():
        rel=file.relative_to(SITE)
        if doc.h1!=1:errors.append(f'{rel}: expected one H1, got {doc.h1}')
        if rel.name!='404.html':
            if len(doc.canonical)!=1:errors.append(f'{rel}: canonical missing or duplicated')
            if not doc.metas.get('description'):errors.append(f'{rel}: description missing')
            if not doc.schemas:errors.append(f'{rel}: JSON-LD missing')
            titles.append(doc.title);descriptions.append(doc.metas.get('description'))
            if not doc.metas.get('robots','').startswith('noindex'):indexable.update(doc.canonical)
        for ref in doc.refs:
            u=urlsplit(ref)
            if u.scheme or u.netloc:continue
            target=(SITE/u.path.lstrip('/')) if u.path.startswith('/') else (file.parent/unquote(u.path))
            if not u.path:target=file
            if target.is_dir():target=target/'index.html'
            target=target.resolve();links+=1
            if not target.is_file():errors.append(f'{rel}: missing target {ref}')
            elif u.fragment and target in docs and unquote(u.fragment) not in docs[target].ids:errors.append(f'{rel}: missing fragment {ref}')
    if len(titles)!=len(set(titles)):errors.append('Duplicate titles')
    if len(descriptions)!=len(set(descriptions)):errors.append('Duplicate descriptions')
    tree=ET.parse(SITE/'sitemap.xml')
    urls={x.text for x in tree.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')}
    if urls!=indexable:errors.append('Sitemap does not match indexable canonical URLs')
    if (SITE/'CNAME').read_text().strip()!='rspainting.uk':errors.append('Incorrect CNAME')
    if not (SITE/'.nojekyll').is_file():errors.append('.nojekyll missing')
    if len(docs)!=27:errors.append(f'Expected 25 main pages + privacy + 404, got {len(docs)}')
    report={'html_pages':len(docs),'main_pages':25,'indexable_urls':len(indexable),'internal_references_checked':links,'unique_titles':len(set(titles)),'unique_descriptions':len(set(descriptions)),'errors':errors}
    (ROOT/'docs').mkdir(exist_ok=True)
    (ROOT/'docs/validation.json').write_text(json.dumps(report,indent=2))
    print(json.dumps(report,indent=2))
    return bool(errors)
if __name__=='__main__':sys.exit(main())
