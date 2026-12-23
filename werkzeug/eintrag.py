# eintrag.py: hängt YouTube-Einträge an und aktualisiert status.csv
import json,sys
z=json.load(open(sys.argv[1]))
P='youtube_nacht.json';q=json.load(open(P));F='\n\nFolge mir für mehr! 💛\nFollow me on TikTok 👉 @nullplantv.1\nhttps://www.tiktok.com/@nullplantv.1\n\n'
if not any(x['kurzname']==z['kurzname'] for x in q):
    q.append(dict(zeit=z['zeit'],kurzname=z['kurzname'],video='https://raw.githubusercontent.com/h8t3gaming-dev/dustin/clips/%s_%s.mp4'%(z['zeit'][:10] if 'tag' not in z else z['tag'],z['kurzname']),titel=z['titel'],beschreibung=z['text']+F+z['tagsyt'],tags=z['tags'],kategorie=z['kat'],status='offen'))
    json.dump(q,open(P,'w'),ensure_ascii=False,indent=1)
L=open('status.csv').read().split('\n');L=[f"{z['nr']},{z['kurzname']},{z['status']}" if l.startswith(z['nr']+',') else l for l in L];open('status.csv','w').write('\n'.join(L))
