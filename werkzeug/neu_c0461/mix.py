import sys;sys.path.insert(0,'.')
from ton import *
import re
D,A,E=laden('c0461');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('c0461/k.js').read();S=eval(k[k.index('const S=')+8:k.index("'ende']]")+8]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.13)
piep=lambda f=1050:(lambda t:np.sin(2*np.pi*f*t)*np.minimum(1,t/.003)*np.minimum(1,(.13-t)/.01))(T(.13))
add(z['piep']+.2,piep(),.3);add(z['cool'],ding(1568),.12);add(z['leg']+.35,bumm(120),.6);add(z['leg2']+.35,bumm(120),.6);add(z['weg1']+.1,wusch(.4),.35)
for q in('k2','k5'):add(z[q],falsch(),.35);add(z[q]+.25,falsch(),.3)
add(z['was'],bumm(60),.6);add(z['k4'],falsch(),.25)
t=z['rot']
while t<z['schlange']:add(t,piep(880),.13);add(t+.2,piep(660),.13);t+=.45
add(z['schlange'],bumm(55),.6);add(z['augen']+.2,grille(),.06);add(z['augen']+.6,grille(),.06);add(z['dieb'],bumm(70),.6)
for j in range(5):add(z['uschi']+.1+j*.2,bumm(100+20*(j%2)),.2)
add(z['uschi3'],bumm(60),.4);add(z['tipp']+.2,klick(),.8);add(z['tipp']+.28,ding(1976),.2);add(z['fass']+.7,falsch(),.15)
add(z['leer']+.3,grille(),.07);add(z['leer']+.9,grille(),.07);add(z['leer2'],plopp(),.4);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13);add(z['ablage']+.3,bumm(75),.7);add(z['ende'],falsch(),.35);add(z['ende']+.25,falsch(),.3)
M=np.zeros(len(G['o']));bt=60/126;ak=[[48,55,60,64],[45,52,57,60],[50,57,62,65],[43,50,55,59]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.10)] if i%8!=4 else [])+([(hz(c[0]-12),.26)] if i%4==0 else []):
        y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
