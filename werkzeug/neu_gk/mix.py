import sys,re;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('gk');at=lambda i,q:A[i]+q*(E[i]-A[i])
s=open('gk/k.js').read();a=s.index('\nconst P=[[[')+9;P=eval(s[a:s.index(';\nconst S=',a)])
glocke=lambda:[add(t+.05+j*.28,ding(880),.3) for j in range(2)]
for i,l in enumerate(P):
    for z in l:
        t=at(i,z[0]);add(max(0,t-.1),wusch(.2),.07);N=z[1];X=z[2] if len(z)>2 else ''
        if N in('ring','rund','los'):glocke()
        if N in('sieg','folge') or X in('jub','diff'):add(t+.1,ding(1568),.14);add(t+.25,ding(1976),.12)
        if X in('fps','rt','preis'):q={'fps':.66,'rt':.56,'preis':.68}[X];add(t+.45,bumm(70),.35);add(at(i,q)+.45,bumm(70),.35)
        if X=='klein':add(at(i,.68),falsch(),.12)
        if X in('namen','ces','blind','spei'):add(t+.1,plopp(),.3)
        if N=='los':add(t+1.1,bumm(60),.4)
        if N=='licht':add(t+.2,ding(1318),.1)
        if N=='hoch':add(at(11,.56),plopp(),.4);add(at(11,.56)+1,ding(1760),.14)
        if X=='platt':add(t+.1,falsch(),.1)
M=musik(100,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba,lang=.35,g=.08)
fertig(M*.55)
