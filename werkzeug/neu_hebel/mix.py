import sys,re;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('hebel');at=lambda i,q:A[i]+q*(E[i]-A[i])
s=open('hebel/k.js').read();a=s.index('const P=')+8;P=eval(s[a:s.index(';\nconst S_',a)])
for i,l in enumerate(P):
    for z in l:
        t=at(i,z[0]);add(max(0,t-.1),wusch(.2),.07);N=z[1];X=z[2] if len(z)>2 else ''
        if len(z)>3:add(t+.15,plopp(),.35)
        if N in('regen','guru') or X in('zwanzig','mit'):add(t+.12,ding(1760),.14);add(t+.27,ding(2093),.12)
        if N=='folge':add(t+.1,ding(1568),.15);add(t+.25,ding(1976),.15)
        if X in('minus','fuenf','zwei5','vergl','quote'):add(t+.05,falsch(),.13)
        if X in('stein','geld','geld2'):add(t+.75,bumm(60),.4)
        if N=='stopp':add(t+.1,bumm(50),.6);add(t+.55,wusch(.5),.35)
        if N=='zehn':[add(t+.6+j*.24,plopp(),.35) for j in range(8)]
        if N=='pfand':add(t+1.0,ding(1318),.14)
        if N=='kurs':[add(t+.35+j*.25,klick(),.3) for j in range(5)]
M=musik(100,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba,lang=.35,g=.08)
fertig(M*.55)
