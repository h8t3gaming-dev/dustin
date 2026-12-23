import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('z004');S,z=schnitte('z004')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.08)
add(.02,ding(784),.3);add(.18,ding(1046),.3)
for j in range(4):add(.1+j*.35,plopp(),.3)
def blub(t,n=5):
    for j in range(n):add(t+j*.09,plopp(),.18)
blub(z['auch']);add(z['bad'],wasser(1.2)*huelle(1.2,1)[:len(wasser(1.2))],.16);add(z['karte'],k(1568),.14);add(z['karte2'],k(1175),.14);blub(z['nett'],3)
add(z['ofen'],rausch(1.5,60,500)*huelle(1.5,1),.35);add(z['ofen']+.05,klick(),.7);add(z['grad']+.1,k(2093),.2);add(z['sauna']+.05,rausch(1.0,2000,9000)*huelle(1.0),.16)
add(z['drink']+.45,k(2637),.2);add(z['drink']+.6,k(2349),.2);add(z['foto']+.02,klick(),.8);add(z['foto'],bumm(60),.4);add(z['nie']+.1,k(1318),.12)
add(z['teil'],bumm(46),.8);[add(z['teil2']+q,grille(),.1) for q in(.55,.7)]
add(z['opa'],bumm(44),1.0);add(z['opa']+.12,ding(300)[:int(.5*sr)],.35)
for j,f in enumerate((784,988,1175,1568)):add(z['ehre']+j*.08,k(f),.14)
add(z['platte'],bumm(42),1.0);add(z['platte']+.03,ding(520),.3);add(z['folge']+.12,plopp(),.6);add(z['folge2']+.1,k(2637),.14);add(z['ende']+.4,grille(),.1)
M=musik(108,[[43,50,55,59],[45,52,57,60],[38,45,50,54],[43,50,55,59]],[0,2,1,2,3,2,1,None],bass=(0,4))
for a,b in((z['teil'],z['endlich']),(z['platte'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
