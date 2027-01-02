# Einen einzelnen Satz neu sprechen, ohne den Rest anzufassen: python3 satz.py ORDNER NUMMER (Text aus text.py)
import sys,json,subprocess,numpy as np,soundfile as sf
import text,fam
from stimmen import fluessig
o,i=sys.argv[1],int(sys.argv[2]);s,u,a,_=text.C[o][i];sr=44100
y=fam.beste(s,a or u,[u,a or u]);k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900]);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
v,_=sf.read(o+'/voice.wav');T=json.load(open(o+'/t.json'));p,q=int(round(T[i]['a']*sr)),int(round(T[i]['b']*sr))
v=np.r_[v[:p],y,v[q:]];d=(len(y)-(q-p))/sr;T[i]['txt']=u;T[i]['b']+=d
for x in T[i+1:]:x['a']+=d;x['b']+=d
sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(o+'/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd=o,check=True);print(round(d,2),T[-1]['b'])
