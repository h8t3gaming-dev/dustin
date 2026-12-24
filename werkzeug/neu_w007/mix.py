import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('w007');S,z=schnitte('w007')
k=lambda f:ding(f)[:int(.5*sr)]
def wuff(f=300):
    t=T(.16);ph=2*np.pi*np.cumsum(f*(1+.6*np.exp(-t*22))*np.exp(-t*2.5))/sr
    return (np.tanh(3*np.sin(ph))+.25*rausch(.16,500,2500)[:len(t)])*np.exp(-t*16)*np.minimum(1,t/.006)
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(0,k(784),.1);add(.12,k(988),.1);add(z['kauf']+.05,plopp(),.5);add(z['was']+.03,bumm(50),.6)
for j in range(5):add(z['fuenf']+.05+j*.08,plopp(),.4)
add(z['fuenf']+.6,k(1760),.1);add(z['edel']+.05,k(1318),.1);add(z['horn']+.1,plopp(),.5);add(z['grube']+.05,bumm(42),.8);add(z['keller']+.05,k(1175),.09)
add(z['bund']+.05,k(1568),.1);add(z['bund']+.2,k(1760),.08);add(z['alle']+.03,bumm(46),.7);add(z['danke']+.03,k(1046),.08)
q=wasser(.9);q*=np.minimum(1,np.arange(len(q))/3000)*np.exp(-T(.9)*2.5);add(z['wasser']+.02,q,.35)
add(z['trink']+.03,plopp(),.5);add(z['zeit']+.03,bumm(60),.4);add(z['frech']+.03,falsch(),.09)
for j in range(5):add(z['hund']+.02+j*.1,bumm(170),.2)
add(z['nein']-.18,wuff(),.4);add(z['nein']+.03,bumm(45),.5)
for j in range(9):add(z['pipi']+.08+j*.085,plopp(),.16)
add(z['willk']+.03,k(1568),.11);add(z['folge']+.12,plopp(),.6);add(E[-1]+.2,wuff(320),.45);add(E[-1]+.42,wuff(300),.45)
M=musik(96,[[43,50,55,59],[40,47,52,55],[45,48,52,57],[38,45,50,54]],[0,None,1,2,None,3,None,1],bass=(0,4),klang=marimba)
for a,b in((z['hund'],z['willk']),):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
