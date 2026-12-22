import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e001');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('e001/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.12)
qu=lambda:(lambda t:np.sin(2*np.pi*np.cumsum(1300+700*np.sin(np.pi*t/.16))/sr)*np.sin(np.pi*t/.16))(T(.16))
gu=lambda:(lambda t:np.sin(2*np.pi*np.cumsum(420+60*np.sin(2*np.pi*26*t))/sr)*np.sin(np.pi*t/.45))(T(.45))
add(z['chat']+.1,ding(1760),.16);add(z['bad'],plopp(),.6)
for j in range(5):add(z['bad']+.2+j*.4,plopp(),.18)
add(z['ruf']+.1,ding(880)[:int(.2*sr)],.12);add(z['ruf']+.45,ding(880)[:int(.2*sr)],.12);add(z['ente']+.1,qu(),.25);add(z['ente']+.5,qu(),.25)
add(z['film'],bumm(60),.4);add(z['taube']+.1,plopp(),.5);add(z['taube']+.45,gu(),.14);add(z['stau']+.2,hupe(.3),.12);add(z['stau']+.7,qu(),.2);add(z['auto'],bumm(70),.4);add(z['schein']+.2,falsch(),.3)
add(z['zehn'],bumm(55),.5);add(z['kinder']+.2,ding(1568),.14);add(z['kinder']+.5,gu(),.13)
for j in range(4):add(z['kommt']+.1+j*.24,bumm(110),.3)
add(z['mantel']+.2,ding(1976),.14);add(z['blick'],bumm(48),.8);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13);add(z['ende'],gu(),.18)
M=np.zeros(len(G['o']));bt=60/108;ak=[[45,52,57,60],[50,57,60,65],[43,50,55,59],[48,55,60,64]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    if not(z['blick']<t<z['folge']):
        for f,g in([(hz(c[[0,2,1,2,3,2,1,2][i%8]]+12),.10)])+([(hz(c[0]-12),.26)] if i%4==0 else []):
            y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
