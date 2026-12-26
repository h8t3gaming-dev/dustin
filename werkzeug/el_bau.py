# python3 el_bau.py -> e006e/voice.wav + t.json aus el/batterien_stimmen.mp3 (Blöcke zu 20 s: a Erzähler, b Fernbedienung, c Uhr, d Roboter)
import json,glob,numpy as np,soundfile as sf,subprocess,shutil,os,re
def worte(muster,gid):
    for f in glob.glob(muster):
        for m in json.load(open(f)).get('media',[]):
            if m['generation_id']==gid:return m['words']
R='/tmp/claude-tool-results/*/toolu_'
W=dict(a=worte(R+'01XYH6wmFhTcJmCuQavDcJdH*','kkqC1oJeF16RKFmQftqm'),b=worte(R+'01BJg82zamkCNNc8V7PsL7cB*','a2Tzyn99Gwz0Oq2Avck7'),c=worte('el/batterien.json','kpJUX3QUGyHfU6ITVEfC'),d=worte('el/batterien.json','1L4gEAh3sE0AIhaDmG36'))
def zeilen(w):
    Z=[];z=[];tag=False
    for x in w:
        t=x['text']
        if t.startswith('['):
            tag=True
            if z:Z.append(z);z=[]
        if not tag:z.append(x)
        if t.endswith(']'):tag=False
    if z:Z.append(z)
    return Z
L={k:zeilen(v) for k,v in W.items()}
for k in L:print(k,[(round(z[0]['start'],2),round(z[-1]['end'],2),' '.join(x['text'] for x in z)) for z in L[k]])
json.dump({k:[(z[0]['start'],z[-1]['end']) for z in v] for k,v in L.items()},open('el/zeilen.json','w'))
# Zusammensetzen, sobald el/batterien_stimmen.mp3 da ist
if os.path.exists('el/batterien_stimmen.mp3'):
    subprocess.run('ffmpeg -y -loglevel error -i el/batterien_stimmen.mp3 -ar 44100 -ac 1 el/x.wav',shell=True,check=True)
    A,sr=sf.read('el/x.wav');off=dict(a=0,b=20,c=40,d=60);N={k:0 for k in off}
    alt=json.load(open('e006/t.json'))
    O=[('a','m',.2),('b','f',.15),('c','k',.35),('b','f',.3),('c','k',.2),('b','f',.15),('c','k',.35),('b','f',.15),('c','k',.5),('a','m',.7),('d','k',.35),('a','m',.3),('c','k',.45),('b','f',.2),('c','k',.5),('a','m',0)]
    out=[np.zeros(int(.08*sr))];p=len(out[0]);T=[]
    for i,(k,sp,g) in enumerate(O):
        z=L[k][N[k]];N[k]+=1;a=max(0,z[0]['start']-.12);b=z[-1]['end']+.2
        y=A[int((off[k]+a)*sr):int((off[k]+b)*sr)].copy();q=np.where(abs(y)>.012)[0];y=y[max(0,q[0]-400):q[-1]+1200]
        f=300;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        T.append(dict(sp=sp,sc=0,txt=alt[i]['txt'],a=p/sr,b=(p+len(y))/sr));out+=[y,np.zeros(int(g*sr))];p+=len(y)+int(g*sr)
    v=np.concatenate(out+[np.zeros(int(1.5*sr))]);sf.write('e006e/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open('e006e/t.json','w'),ensure_ascii=False);print('Länge',round(len(v)/sr,1))
