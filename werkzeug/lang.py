import re,json,sys,os,numpy as np,soundfile as sf
import stimmen
from stimmen import mann,fluessig,C,sr
C.length_scale=1.13
from aussprache import aus
def lies(p):
    Z=[]
    for l in open(p,encoding='utf-8'):
        m=re.match(r'\s*\[(\d+):(\d+)\]\s*(.+)',l)
        if m:Z.append((int(m[1])*60+int(m[2]),m[3].strip()))
    return Z
def sprich(t):
    y=mann(aus(t));k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900],.16);return y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
if __name__=='__main__':
    n,p=sys.argv[1:3];os.makedirs('lang/'+n,exist_ok=True);Z=lies(p);R=[]
    for i,(s,t) in enumerate(Z):
        y=sprich(t);sf.write(f'lang/{n}/{i:03d}.wav',y,sr);R.append(dict(i=i,start=s,ende=Z[i+1][0] if i+1<len(Z) else 600,txt=t,dauer=len(y)/sr))
    json.dump(R,open(f'lang/{n}/z.json','w'),ensure_ascii=False,indent=0);print(n,len(Z),'Sprechzeit',round(sum(r['dauer'] for r in R)/60,2),'min; zu lang:',[(r['i'],round(r['dauer'],1),r['ende']-r['start']) for r in R if r['dauer']>r['ende']-r['start']])
