import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('c0441b');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('c0441b/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.12)
miau=lambda f=1:(lambda t:np.sin(2*np.pi*np.cumsum(f*(520+260*np.sin(np.pi*np.minimum(1,t/.5))))/sr)*np.sin(np.pi*np.minimum(1,t/.55))**.7*(1+.35*np.sin(2*np.pi*1100*t)))(T(.55))
add(.1,ding(1318),.12);add(.3,ding(1760),.12);add(z['gaehn']+.1,bumm(60),.35);add(z['dreh']+.15,miau(),.16)
add(z['still']-.02,bumm(48),.9)
for j in range(4):add(z['still']+.45+j*.42,grille(),.08)
add(z['kev'],bumm(80),.6);add(z['kev']+.03,plopp(),.5);add(z['kev2'],plopp(),.5);add(z['boese']+.05,bumm(60),.5);add(z['kev3'],plopp(),.4);add(z['stumm']+.3,klick(),.6);add(z['mikro']+.1,bumm(60),.8);add(z['kev'],bumm(80),.6);add(z['kev']+.03,plopp(),.5);add(z['kev2'],plopp(),.5);add(z['boese']+.05,bumm(60),.5);add(z['kev3'],plopp(),.4);add(z['stumm']+.3,klick(),.6);add(z['mikro']+.15,falsch(),.35);add(z['mikro']+.55,falsch(),.3);add(z['wie'],bumm(70),.6);add(z['hoer']+.15,plopp(),.4);add(z['schluck']+.2,plopp(),.5)
add(z['plan']+.1,ding(1976),.13);add(z['frier'],ding(2637),.14);add(z['frier']+.05,rausch(.4,5000,9000)*huelle(.4),.12);add(z['nah1'],bumm(60),.4);add(z['nah2'],bumm(60),.4);add(z['verb']+.2,falsch(),.2)
add(z['klappt'],ding(1568),.14)
for j in range(6):add(z['katz']+.1+j*.17,bumm(170),.2)
add(z['stille']-.03,miau(1.1),.2);add(z['inter'],bumm(60),.4);add(z['inter3']+.1,ding(1760),.15);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13);add(z['karton'],bumm(80),.5);add(z['ende']+.1,miau(.9),.18)
M=np.zeros(len(G['o']));bt=60/112;ak=[[48,55,60,64],[53,57,60,65],[50,57,62,65],[43,50,55,59]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    if not(z['still']<t<z['kev']) and not(z['stille']<t<z['inter']):
        for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.10)] if i%8!=5 else [])+([(hz(c[0]-12),.26)] if i%4==0 else []):
            y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
