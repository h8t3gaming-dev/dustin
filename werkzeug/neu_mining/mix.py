import sys,re;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('mining');at=lambda i,q:A[i]+q*(E[i]-A[i])
s=open('mining/k.js').read();a=s.index('const P=')+8;P=eval(s[a:s.index(';\nconst S_',a)])
for i,l in enumerate(P):
    for z in l:
        t=at(i,z[0]);add(max(0,t-.1),wusch(.2),.08);N=z[1]
        if len(z)>3:add(t+.15,plopp(),.4)
        if N in('jubel','folge'):add(t+.1,ding(1568),.15);add(t+.25,ding(1976),.15)
        if N in('hacke',):[add(t+.3+j*.9,ding(700)[:int(.08*sr)],.12) for j in range(2)]
        if N in('kaputt1','kaputt2','diebnah'):add(t,bumm(55),.45)
        if N in('wuerfel','vielwuerfel'):[add(t+.2+j*.13,klick(),.25) for j in range(5)]
        if N in('schatz','geld','schatz2'):add(t+.1,ding(2093),.12)
        if len(z)>2 and z[2] in('nein','rueck','regel','warn'):add(t+.05,falsch(),.2)
        if len(z)>2 and z[2]=='treffer':add(t+.05,ding(1760),.2)
M=musik(100,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba,lang=.35,g=.08)
fertig(M*.55)
