import sys,re;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('gpul');at=lambda i,q:A[i]+q*(E[i]-A[i])
s=open('gpul/k.js').read();a=s.index('const P=')+8;P=eval(s[a:s.index(';\nconst S=',a)])
for i,l in enumerate(P):
    for z in l:
        t=at(i,z[0]);add(max(0,t-.1),wusch(.2),.07);N=z[1];X=z[2] if len(z)>2 else ''
        if N in('buehne','folge','karte') or X in('frage',):add(t+.1,ding(1568),.14);add(t+.25,ding(1976),.12)
        if X in('neu','ti','preis','chips','rech','leer'):add(t+.05,falsch(),.12)
        if N=='balken':[add(t+q,bumm(60),.4) for q in ([.4] if X==4 else [.4,(E[4]-A[4])*.33+.4,(E[4]-A[4])*.68+.4])]
        if N in('ki','bnah') or X in('gross','rot'):add(t+.1,bumm(50),.45)
        if N=='ki2' or X=='gross':[add(t+.5+j*.22,plopp(),.25) for j in range(7)]
M=musik(100,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba,lang=.35,g=.08)
fertig(M*.55)
