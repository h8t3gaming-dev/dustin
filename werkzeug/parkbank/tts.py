import numpy as np,soundfile as sf,json
from frau import say,sr
S=[("Hört mal zu, Leute!",),("45.000 Euro für eine Parkbank klingen erstmal viel.","Fünfundvierzigtausend Euro für eine Parkbank klingen erstmal viel."),("Aber die ist aerodynamisch gegen den Ostwind gedreht!",),("Wir haben drei Gutachter, zwei Umweltprüfungen und einen Stuhlkreis gebraucht,",),("um den perfekten Neigungswinkel zu berechnen.",),("Klar kann man da nicht drauf sitzen.",),("Die steht ja schräg.",),("Aber hey!",),("Das Fördergeld musste bis Freitag weg!",)]
gap=[.4,.5,.6,.2,.6,.5,.7,.25,0];o=[np.zeros(int(.35*sr))];p=len(o[0]);T=[]
for s,g in zip(S,gap):
    a=say(s[-1],sp=.94);k=np.where(abs(a)>.012)[0];a=a[max(0,k[0]-600):k[-1]+2400];a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.13
    T.append(dict(txt=s[0],a=p/sr,b=(p+len(a))/sr));z=np.zeros(int(g*sr));o+=[a,z];p+=len(a)+len(z)
sf.write('voice.wav',np.clip(np.concatenate(o+[np.zeros(int(3.4*sr))]),-1,1),sr);json.dump(T,open('t.json','w'),ensure_ascii=False)
for x in T:print(round(x['a'],2),round(x['b'],2),x['txt'])
