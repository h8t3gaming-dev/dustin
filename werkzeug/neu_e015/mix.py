import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e015');S,z=schnitte('e015')
k=lambda f:ding(f)[:int(.5*sr)]
tropf=lambda f=1:(lambda t:np.sin(2*np.pi*(700*f*t+2600*t*t))*np.exp(-t*34))(T(.13))
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
x=.3
while x<z['halte']:add(x,tropf(1+.2*np.sin(x)),.16);x+=1.05
add(z['sie']+.02,bumm(55),.5);add(z['still'],bumm(40),.9);add(z['sauber']+.02,k(1318),.09);add(z['muss']+.02,k(1046),.09);add(z['fern'],bumm(55),.4);add(z['fern']+.05,rausch(.18,1500,8000)*huelle(.18),.25);add(z['warm']+.02,k(1175),.08)
for j in range(6):add(z['halte']+.05+j*.16,tropf(1.1+.1*j),.3)
add(z['teil'],plopp(),.3);add(z['auto'],bumm(60),.3);add(z['kaffee']+.02,k(1568),.09);add(z['donner']+.02,falsch(),.08);add(z['ja']+.02,bumm(46),.6);add(z['still2'],bumm(38),.9);add(z['band']+.05,rausch(.3,1200,6000)*huelle(.3),.35);add(z['nein']+.02,bumm(48),.6)
w=wasser(1.0);w*=np.minimum(1,np.arange(len(w))/800)*np.exp(-T(1.0)*2.6);add(z['platz']-.02,bumm(42),1.2);add(z['platz'],w,.7)
add(z['macht']+.03,k(1760),.13);add(z['macht']+.13,klick(),.9);add(z['neben'],bumm(52),.5);add(z['aussen']+.02,falsch(),.08);add(z['folge']+.12,plopp(),.6);add(z['bis']+.02,k(1318),.1)
for j in range(4):add(E[-1]+.15+j*.2,tropf(.8+.1*j),.3)
M=musik(102,[[48,52,55,60],[41,48,53,57],[43,50,55,59],[48,52,55,60]],[0,None,2,1,3,None,2,None],bass=(0,4),klang=marimba)
for a,b in((z['ja'],z['band']),(z['nein'],z['macht'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.7)
