import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('z001');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('z001/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S);en={b:(S[i+1][0] if i+1<len(S) else n) for i,(a,b) in enumerate(S)}
for t,_ in S[1:]:add(t-.1,wusch(.2),.11)
for q in('titel','teich','rubbel','amt','tunk','leer','leer2','rein'):
    d=max(.3,en[q]-z[q]);add(z[q],wasser(d)*np.minimum(1,np.arange(int(d*sr))/2000)[:len(wasser(d))],.045)
    t=z[q]
    while t<en[q]-.1:add(t,rausch(.09,600,2600)*huelle(.09),.16);t+=.19
add(z['schild']+.2,bumm(80),.5);add(z['welt2']+.1,falsch(),.2);add(z['amt'],bumm(55),.4);add(z['wurm'],plopp(),.4)
for j in range(5):add(z['iss']+.25+j*.18,rausch(.07,300,1500)*huelle(.07),.3)
add(z['egal'],plopp(),.4);add(z['nein']+.1,falsch(),.3);add(z['augen'],plopp(),.6);add(z['augen']+.15,ding(1568),.13);add(z['hirn'],wusch(.4),.3);add(z['hirn2']+.05,ding(1976),.15)
add(z['krebs'],plopp(),.4);add(z['liest']+.15,ding(1318),.13);add(z['leer2']+.8,grille(),.07)
for j in range(6):add(z['putz']+.1+j*.42,wusch(.3),.16)
add(z['paar']+.2,bumm(70),.5);add(z['viele']+.05,bumm(60),.6);add(z['viele']+.3,ding(1760),.13);add(z['hobby']+.6,grille(),.07);add(z['watte'],ding(2093),.14);add(z['rein']+.5,plopp(),.7);add(z['weg']+.02,wusch(.3),.35);add(z['weg']+.05,falsch(),.2)
add(z['h1'],bumm(55),.3);add(z['h2'],bumm(50),.35);add(z['h3'],bumm(45),.6);add(z['h3']+.8,grille(),.07);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13)
M=np.zeros(len(G['o']));bt=60/104;ak=[[50,57,60,65],[45,52,57,60],[48,55,60,64],[43,50,55,59]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    if not(z['weg']<t<z['folge']):
        for f,g in([(hz(c[[0,2,3,2,1,3,2,1][i%8]]+12),.10)] if i%8!=7 else [])+([(hz(c[0]-12),.26)] if i%4==0 else [(hz(c[2]-12),.18)] if i%4==2 else []):
            y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
