import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('c0321');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('c0321/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.12)
def brumm(a,b,g):
    x=T(b-a);add(a,(np.sin(2*np.pi*50*x)+.5*np.sin(2*np.pi*100*x))*np.minimum(1,x/.3)*np.minimum(1,(b-a-x)/.2),g)
brumm(0,z['dunkel'],.022);brumm(z['folge'],z['aus'],.022)
for j in range(3):add(.15+j*.4,klick(),.3)
add(z['tom'],plopp(),.6);add(z['lampe']+.2,ding(1568),.12);add(z['riech']+.6,falsch(),.18);add(z['senf'],bumm(70),.35)
for j in range(2):add(z['horch']+.1+j*.3,bumm(60),.7)
for j in range(4):add(z['schritt']+.05+j*.24,bumm(75),.55)
add(z['auf']+.05,plopp(),.5);add(z['auf']+.25,ding(1318),.12);add(z['starr'],bumm(55),.5);add(z['nix']+.3,grille(),.07);add(z['blick2'],grille(),.06);add(z['blick2']+.5,grille(),.06)
add(z['zu']+.2,wusch(.8),.35);add(z['gleich'],bumm(60),.4)
d=(E[8]-A[8])/3
for j in range(3):add(z['zahl']+j*d+.03,bumm(90+20*j),.8);add(z['zahl']+j*d+.03,ding(880+j*220),.1)
add(z['dunkel']-.05,bumm(45),1.0);add(z['dunkel']-.05,klick(),.8);add(z['recht2']+.2,ding(1760),.15);add(z['panik'],falsch(),.2)
for j in range(5):add(z['panik2']+j*.17,bumm(120),.2)
for j in range(4):add(z['zehn']+.05+j*.25,bumm(75),.4)
add(z['neu'],plopp(),.4);add(z['neu']+.1,ding(1318),.12);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13);add(z['aus'],klick(),.9);add(z['aus'],bumm(45),.8)
M=np.zeros(len(G['o']));bt=60/100;ak=[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    if not(z['zahl']<t<z['recht']):
        for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.09)] if i%8 not in(3,7) else [])+([(hz(c[0]-12),.26)] if i%4==0 else []):
            y=zupf(f,.35);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
