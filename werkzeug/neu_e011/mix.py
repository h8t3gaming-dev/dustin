import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e011');S,z=schnitte('e011')
k=lambda f:ding(f)[:int(.5*sr)]
glas=lambda:sum((np.sin(2*np.pi*f*T(.7))*np.exp(-T(.7)*(9+i*3)) for i,f in enumerate((2217,3140,4186,5274)))) *.35+rausch(.7,3000,9000)*np.exp(-T(.7)*14)*1.2
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(0,plopp(),.4);add(z['bock']+.02,bumm(48),.6);add(z['vorsicht']+.02,k(1318),.1);add(z['wurf']+.1,wusch(.45),.6);add(z['wurf']+.54,bumm(42),1.3);add(z['wurf']+.56,glas(),.8);add(z['vase']+.05,falsch(),.08)
add(z['post']+.02,falsch()*0+np.sign(np.sin(2*np.pi*180*T(.35)))*.3*np.minimum(1,T(.35)/.01),.35)
add(z['stock']+.02,k(1175),.08);add(z['nein'],bumm(55),.4);add(z['schade'],plopp(),.3);add(z['aber'],bumm(60),.35);add(z['berg']+.03,k(988),.08);add(z['wichtig'],bumm(55),.4)
add(z['aufgang']+.33,wusch(.4),.6);add(z['aufgang']+.75,bumm(45),1.2);add(z['aufgang']+.77,glas(),.5)
for j in range(8):add(z['tschuess']+.05+j*.16,bumm(160),.2)
add(z['hallo'],bumm(44),.6)
for j in range(8):add(z['regen']+.1+j*.19,plopp(),.22)
add(z['zustell']+.05,k(1568),.12);add(z['zustell']+.2,k(2093),.12);add(z['folge']+.12,plopp(),.6);add(z['glueck']+.03,k(1760),.12);add(E[-1]+.2,glas(),.3)
M=musik(104,[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],[0,2,None,1,None,3,2,None],bass=(0,3,6),klang=marimba)
for a,b in((z['wurf'],z['post']),(z['hallo'],z['zustell'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
