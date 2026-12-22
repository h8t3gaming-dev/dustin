import sys;sys.path.insert(0,'.')
from ton import *
import re
D,A,E=laden('t069');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('t069/k.js').read();S=eval(re.sub(r"\bE\[","E[",k[k.index('const S=')+8:k.index("'weg']]")+7]))
for t,_ in S[1:]:add(t-.1,wusch(.22),.16)
z=dict((b,a) for a,b in S)
add(z['tv']+.5,falsch(),.3);add(z['nah'],bumm(),.5);add(z['steck'],klick(),.5);add(z['steck']+.4,klick(),.5);add(z['tvok']+.1,ding(),.14);add(z['router'],bumm(60),.45)
for t in('wellen','polster','heiz','heiz2','mikro2','regal2'):
    for j in range(3):add(z[t]+.1+j*.35,(lambda x:np.sin(2*np.pi*(700-500*x)*x)*np.exp(-x*7))(T(.35)),.05)
add(z['lampe'],klick(),.7);add(z['lampe2'],grille(),.06);add(z['heiz2'],bumm(140),.4)
add(z['aqua'],wasser(E[8]-z['aqua'])*huelle(E[8]-z['aqua'],.4),.07);add(z['fisch'],plopp(),.4)
m=z['oma']-z['mikro'];x=T(m);add(z['mikro'],(np.sin(2*np.pi*100*x)+.4*np.sin(2*np.pi*200*x))*np.minimum(1,x/.2),.035);add(z['oma']-.35,ding(2093),.16)
for j in range(6):add(z['oma']+.2+j*.17,falsch()[:int(.05*sr)],.12)
add(z['raus']+.3,wusch(.5),.5);add(z['regal']+.6,bumm(110),.6);add(z['regal2'],ding(1568),.15)
for q in('nein1','nein2','nein3'):add(z[q]+.05,falsch(),.3)
add(z['null']+.35,ding(1760),.16);add(z['null']+.95,plopp(),.45);add(z['ende'],ding(1318),.1);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.14);add(z['weg'],wusch(.35),.5)
M=np.zeros(len(G['o']));bt=60/112;ak=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.10)]+([(hz(c[0]-12),.26)] if i%8 in(0,3,6) else [])):
        y=zupf(f,.45);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.8)
