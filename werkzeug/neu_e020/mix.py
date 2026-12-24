import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e020');S,z=schnitte('e020')
k=lambda f:ding(f)[:int(.5*sr)]
def wuff(f=190):
    t=T(.24);ph=2*np.pi*np.cumsum(f*(1+.7*np.exp(-t*20))*np.exp(-t*2.2))/sr
    return (np.tanh(4*np.sin(ph))+.35*rausch(.24,350,2200)[:len(t)])*np.exp(-t*12)*np.minimum(1,t/.005)
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
for j in range(6):add(.08+j*.36,bumm(170),.16)
add(z['hi']+.02,k(1318),.12);add(z['garnicht'],bumm(55),.4);add(z['liste']+.25,rausch(.7,900,5000)*huelle(.7),.3);add(z['liste']+1.0,bumm(60),.8);add(z['park'],plopp(),.3);add(z['boah']+.02,falsch(),.1);add(z['ruhe'],bumm(38),.9)
add(z['wuff']-.02,wuff(),1.0);add(z['wuff'],bumm(42),1.4);add(z['schreck']+.02,plopp(),.6);add(z['schreck']+.42,bumm(60),.7)
add(z['wuff2']-.02,wuff(),1.0);add(z['wuff2']+.32,wuff(205),1.0);add(z['wuff2'],bumm(42),1.1);add(z['hat'],plopp(),.3);add(z['spielen']+.02,k(1568),.12);add(z['alt'],bumm(48),.7);add(z['wuff3'],wuff(230),.45);add(z['hol']+.02,k(1175),.1)
add(z['wurf']-.05,wusch(.4),.9)
for j in range(7):add(z['wurf']+.28+j*.09,bumm(160),.35)
add(z['hinter'],bumm(50),.5);add(z['still'],bumm(38),1.0);add(z['folge']+.12,plopp(),.6)
for j in range(4):add(z['zurueck']+j*.06,bumm(165),.35)
add(z['zurueck']+.12,wuff(230),.4)
n=len(M:=musik(132,[[45,52,57,64],[41,48,57,60],[48,55,60,64],[43,50,59,62]],[0,2,3,2,1,3,2,3],bass=(0,2,4,6),klang=marimba));b=60/132;x=z['bass']
while x<n/sr:
    y=bumm(56);i=int(x*sr);y=y[:n-i];M[i:i+len(y)]+=y*.7;x+=b
M[:int(z['bass']*sr)]=0;M[int(z['bass']*sr):int(z['los']*sr)]*=.6
for a,c in((z['garnicht'],z['liste']),(z['ruhe'],z['schreck']),(z['hat'],z['spielen']),(z['wuff3'],z['nagut']),(z['still'],z['folge'])):M[int(a*sr):int(c*sr)]=0
fertig(M*.6)
