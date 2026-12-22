import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('c0041');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('c0041/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.13)
for j in range(5):add(.1+j*.35,bumm(90+15*(j%2)),.3)
add(.22,klick(),.7);add(z['gold']+.05,ding(1568),.14);add(z['gold']+.25,ding(1976),.12);add(z['nahk'],bumm(60),.5);add(z['preis']+.2,ding(2093),.18);add(z['edel'],ding(1760),.1)
add(z['frag2'],grille(),.06);add(z['wahl'],bumm(60),.5);add(z['kal']+.05,bumm(100),.8);add(z['kal']+.05,klick(),.6)
for j in range(5):add(z['topf']+.1+j*.12,ding(2300+150*(j%3))[:int(.2*sr)],.07)
for j in range(9):add(z['schauf']+.1+j*.2,ding(2100+170*(j%4))[:int(.2*sr)],.08)
add(z['weniger']+.1,wusch(.5),.4);add(z['weniger']+.7,plopp(),.6);add(z['hoff'],plopp(),.4);add(z['beton'],bumm(50),.9);add(z['wagen'],auto(1.3),.3);add(z['wagen']+.85,hupe(.25),.12)
add(z['ecke'],bumm(60),.4);add(z['ecke2']+.05,plopp(),.4);add(z['neben']+.7,grille(),.08);add(z['neben']+1.1,grille(),.08)
for j in range(3):add(z['kipp']+.2+j*.25,klick(),.4)
add(z['kipp']+.9,plopp(),.5);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.14);add(z['ende'],falsch(),.25)
M=np.zeros(len(G['o']));bt=60/104;ak=[[45,52,57,60],[50,57,60,65],[52,56,59,64],[45,52,57,60]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.10)] if i%2 or i%8==0 else [])+([(hz(c[0]-12),.27)] if i%4==0 else [(hz(c[2]-12),.2)] if i%4==2 else []):
        y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
