# ElevenLabs-Clip bauen: python3 el_neu.py STATUS.json texte_el e031 ...   STATUS = gespeichertes Ergebnis von creative_get_flow_run_status
import sys,json,os,re,subprocess,importlib,numpy as np,soundfile as sf
st,mod,*K=sys.argv[1:];C=importlib.import_module(mod).C;d=json.load(open(st));os.makedirs('el/s',exist_ok=True);sr=44100
nz=lambda s:re.sub(r'[^a-zäöüß0-9]','',s.lower());B={}
for m in d['media']:
    g=m['generation_id'];p=f'el/s/{g}.mp3'
    if not os.path.exists(p):subprocess.run(['curl','-sSf','-m','60','-o',p,m['url']],check=True)
    w=[];tag=False
    for x in m['words']:
        t=x['text']
        if t.startswith('['):tag=True
        if not tag and nz(t):w.append((nz(t),x['start'],x['end']))
        if t.endswith(']'):tag=False
    i=0
    for z in re.split(r'\n\n+',m['prompt']):
        n=[nz(q) for q in re.sub(r'\[[^\]]*\]','',z).split() if nz(q)];s=w[i:i+len(n)];assert [q[0] for q in s]==n,(n,s)
        nx=w[i+len(n)][1] if i+len(n)<len(w) else 1e9;pv=w[i-1][2] if i else 0;i+=len(n)
        B.setdefault(''.join(n),[]).append((p,s[0][1],s[-1][2],pv,nx))
def hol(x,tempo):
    p,a,b,pv,nx=x;w=p[:-4]+'.wav'
    if not os.path.exists(w):subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ar',str(sr),'-ac','1',w],check=True)
    y=sf.read(w)[0];a=max(0,a-.14,(a+pv)/2 if a-pv<.28 else 0);b=min(len(y)/sr,b+.25,(b+nx)/2 if nx-b<.5 else 1e9);y=y[int(a*sr):int(b*sr)]
    sf.write('el/x.wav',y,sr);subprocess.run(f'ffmpeg -y -loglevel error -i el/x.wav -af atempo={tempo} -ar {sr} el/y.wav',shell=True,check=True);y=sf.read('el/y.wav')[0]
    q=np.where(abs(y)>.012)[0];y=y[max(0,q[0]-400):q[-1]+1100];f=250;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);return y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
for k in K:
    Z,ende,tempo=C[k];os.makedirs(k,exist_ok=True);out=[np.zeros(int(.08*sr))];p=len(out[0]);T=[]
    for sp,t,sag,g in Z:
        y=hol(B[nz(sag or t)][0],tempo);T.append(dict(sp=sp,sc=0,txt=t,a=p/sr,b=(p+len(y))/sr));z=np.zeros(int(g*sr));out+=[y,z];p+=len(y)+len(z)
    v=np.concatenate(out+[np.zeros(int(ende*sr))]);sf.write(k+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(k+'/t.json','w'),ensure_ascii=False)
    subprocess.run(['python3','../lip.py'],cwd=k,check=True)
    if not os.path.exists(k+'/k.html'):subprocess.run(['cp','e028/k.html',k+'/k.html'])
    print(k,round(len(v)/sr,1),[(i,round(x['b']-x['a'],2)) for i,x in enumerate(T)])
