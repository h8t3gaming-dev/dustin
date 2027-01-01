import sys,re;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('inf');at=lambda i,q:A[i]+q*(E[i]-A[i])
s=open('inf/k.js').read();a=s.index('\nconst P=[[[')+9;P=eval(s[a:s.index(';\nconst S=',a)])
ne=dict(laden=ding)
for i,l in enumerate(P):
    for z in l:
        t=at(i,z[0]);add(max(0,t-.1),wusch(.2),.07);N=z[1];X=z[2] if len(z)>2 else ''
        if N in('laden','folge') or X in('jub','prof','cool','diplom','gib','nov','kurz'):add(t+.1,ding(1568),.14);add(t+.25,ding(1976),.12)
        if N in('zahl','mio') or X in('schreck','pleite'):add(t+.05,falsch(),.1)
        if N=='vier':[add(at(8,.62)+j*.22+.24,plopp(),.45) for j in range(4)]
        if N=='zwei':[add(at(9,.3)+j*.22+.24,plopp(),.45) for j in range(2)];add(at(9,.5),falsch(),.12)
        if N=='kosten':[add(at(13,.52)+j*(E[13]-at(13,.52))/4+.2,bumm(60),.4) for j in range(4)]
        if N=='zu':[add(t+.15+j*.07,bumm(90),.16) for j in range(7)];add(t+.7,bumm(45),.6)
        if N=='korb':[add(at(16,.5)+j*.3+.25,plopp(),.35) for j in range(4)]
        if N=='druck':[add(at(20,.3)+j*.24,plopp(),.2) for j in range(11)]
        if X in('preis','korb'):add(t+.1,plopp(),.3);add(at(i,.56 if X=='preis' else .72)+.1,bumm(55),.45)
        if N=='bett':add(at(29,.7),falsch(),.14)
M=musik(100,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba,lang=.35,g=.08)
fertig(M*.55)
