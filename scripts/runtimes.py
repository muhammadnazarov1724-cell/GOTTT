import urllib.request,urllib.parse,re,json,pathlib,html,concurrent.futures
headers={'User-Agent':'WesterosFanAtlas/1.0 (local educational catalog verification)'}
def get(url):return urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=20).read().decode()
clean=lambda s:html.unescape(re.sub('<[^>]+>',' ',s)).strip()
episodes=json.loads(pathlib.Path('src/data/episodes.json').read_text())
index=get('https://en.wikipedia.org/wiki/List_of_Game_of_Thrones_episodes')
pathlib.Path('/tmp/got-en-episodes.html').write_text(index)
rows=re.findall(r'<tr[^>]*class="vevent[^"]*"[^>]*>(.*?)</tr>',index,re.S)
links=[]
for row in rows:
 summary=re.search(r'<td[^>]*class="summary"[^>]*>(.*?)</td>',row,re.S)
 if not summary:continue
 link=re.search(r'<a[^>]*href="([^"]+)"',summary[1])
 if link:links.append(urllib.parse.urljoin('https://en.wikipedia.org/wiki/List_of_Game_of_Thrones_episodes',html.unescape(link[1])))
links=links[:73]
if len(links)!=73:
 print('ROW SAMPLE',rows[:1],flush=True)
 raise Exception('Expected 73 episode links, got '+str(len(links)))
def check(pair):
 e,url=pair;e['runtime']=None
 try:
  data=get(url)
  field=re.search(r'<th[^>]*>Running time</th>\s*<td[^>]*>(.*?)</td>',data,re.S)
  if field:
   text=clean(field[1]);m=re.match(r'^(\d{2})\s*minutes?',text)
   if m:e['runtime']=int(m[1]);e['runtimeSource']=url
  print(e['id'],e['runtime'],flush=True)
 except Exception as err:print(e['id'],'unconfirmed',str(err),flush=True)
 return e
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:data=list(ex.map(check,zip(episodes,links)))
pathlib.Path('src/data/episodes.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print('Verified runtimes',sum(e['runtime']is not None for e in data),'of',len(data),flush=True)
