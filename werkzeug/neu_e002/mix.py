import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e002');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('e002/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.1)
add(.1,ding(1200)[:int(.25*sr)],.14);add(.4,ding(1200)[:int(.25*sr)],.14)
add(z['unfall'],bumm(60),.4);add(z['bruder']+.05,bumm(48),.8);add(z['bruder2']+.15,plopp(),.5)
add(z['eis'],ding(2093),.14);add(z['kohle'],bumm(50),.7);add(z['kleber']+.8,wusch(.4),.25);add(z['platt']+.05,falsch(),.22)
add(z['maerz'],bumm(45),.8);add(z['mikro'],bumm(42),.9);add(z['eier'],ding(988),.12);add(z['spaet'],bumm(60),.5)
add(z['runter']+.12,bumm(95),.8);add(z['runter']+.16,plopp(),.6)
for j in range(5):add(z['glut']+j*.2,ding(700)[:int(.03*sr)],.12)
add(z['pling'],ding(2093),.35);add(z['blick'],bumm(48),.8);add(z['folge']+.12,plopp(),.6);add(z['ohne'],bumm(50),.6);add(z['ende'],falsch(),.15)
M=np.zeros(len(G['o']));bt=60/112;ak=[[48,52,55,60],[45,52,57,60],[50,53,57,62],[43,50,55,59]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
aus=[(z['bruder'],z['frage']),(z['maerz'],z['chef']),(z['mikro'],z['brot']),(z['runter'],z['pling']),(z['blick'],z['folge'])]
while t<n:
    c=ak[(i//8)%4]
    if not any(a<=t<b for a,b in aus):
        for f,g in([(hz(c[[0,2,1,2,3,2,1,2][i%8]]+12),.10)])+([(hz(c[0]-12),.26)] if i%4==0 else []):
            y=zupf(f,.3);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
