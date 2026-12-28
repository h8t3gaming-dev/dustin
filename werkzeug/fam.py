# Familie, alles gratis (Dustin 26.12.: keine Credits mehr). baue(Z,ordner,ende)  Z=[(figur,untertitel,aussprache|None,pause)]
# figur: m Schnulli, k Kevin, f Mama, o Oma, j Opa, d Ding (tief)
import os,json,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
import stimmen,frau
from stimmen import mann,C,fluessig
from kevin import kevin
sr=44100
def hoch(y,h):return resample_poly(y,1000,int(1000*h))
def sag(s,x,tm=.93):
    C.length_scale=tm;x=x.replace('Kevin','Kewwin') if s not in 'fo' else x
    if s=='m':return mann(x)
    if s=='k':return frau.say(x,5,1.08)  # neue Kevin-Stimme 28.12.
    if s=='f':return frau.say(x,0,1.08)
    if s=='o':return frau.say(x,4,1.0)
    if s=='j':return frau.say(x,8,.95)
    if s=='d':C.length_scale=tm*.93;return resample_poly(mann(x),110,100)
def baue(Z,o,ende,start=.08):
    os.makedirs(o,exist_ok=True);A=[np.zeros(int(start*sr))];p=len(A[0]);T=[]
    for s,u,a,g in Z:
        y=sag(s,a or u);k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900]);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
        T.append(dict(sp=s,sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));z=np.zeros(int(g*sr));A+=[y,z];p+=len(y)+len(z)
    v=np.concatenate(A+[np.zeros(int(ende*sr))]);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(T,open(o+'/t.json','w'),ensure_ascii=False)
    subprocess.run(['python3','../lip.py'],cwd=o,check=True);subprocess.run(['cp','e028/k.html',o+'/k.html']);print(o,round(len(v)/sr,1),[(i,round(x['b']-x['a'],2)) for i,x in enumerate(T)])
