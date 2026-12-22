import sys,json,numpy as np,soundfile as sf;sys.path.insert(0,'.')
from lang import sprich
sr=44100;R=json.load(open('lang/mining/z.json'));A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
def z(y,t,g):
    global p
    D.append(dict(sp='m',sc=0,txt=t,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A.extend([y,b]);p+=len(y)+len(b)
for r in R:z(sf.read(f'lang/mining/{r["i"]:03d}.wav')[0],r['txt'],.28)
t='Lasst gerne ein Like und ein Follow da. Das kostet auch keinen Strom.';z(sprich(t),t,1.5)
v=np.concatenate(A);sf.write('mining/voice.wav',v,sr);json.dump(D,open('mining/t.json','w'),ensure_ascii=False);print('Länge',len(v)/sr)
