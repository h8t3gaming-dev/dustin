import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e004');n=len(G['o'])/sr;S,z=schnitte('e004')
blech=lambda f=420:(lambda t:sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*q)*g for m,q,g in((1,9,.6),(2.76,14,.4),(5.4,22,.25))))(T(.5))
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.08)
add(.02,wusch(.28),.25);add(.3,blech(380),.6);add(.3,bumm(80),.8);add(.52,blech(430),.25)
add(z['dose']+.02,blech(520),.25);add(z['seit']+.3,k(1568),.1);add(z['opa'],bumm(45),.9)
for j in range(4):add(z['opa']+.08+j*.17,rausch(.1,900,6000)*huelle(.1),.35)
add(z['kaffee']+.15,wasser(.45)*huelle(.45,1)[:len(wasser(.45))],.12)
add(z['deckel'],rausch(.35,300,2500)*huelle(.35),.35);add(z['auf']+.02,blech(600),.4)
for j,f in enumerate((1046,1318,1568,2093)):add(z['lecker']+j*.07,k(f),.1)
add(z['starr']+.1,grille(),.08);add(z['starr']+.22,grille(),.08);add(z['nee'],falsch(),.14);add(z['zu']+.0,blech(300),.7);add(z['zu'],bumm(60),1.0)
for j,f in enumerate((1318,1760)):add(z['blick']+j*.12,k(f),.1)
add(z['zoom'],bumm(48),.7);add(z['naeher'],rausch(.45,200,900)*huelle(.45),.35);add(z['naeher']+.45,bumm(42),1.0);[add(z['schluck']+q,grille(),.09) for q in(.15,.28)]
add(z['folge']+.12,plopp(),.6);add(z['knoepfe']+.1,k(2637),.14);add(z['ende']+.5,k(2637),.14)
M=musik(92,[[43,50,55,59],[40,47,52,55],[45,52,57,60],[38,45,50,54]],[0,2,None,3,1,None,2,None],bass=(0,4))
for a,b in((z['opa'],z['schnell']),(z['starr'],z['blick']),(z['zoom'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
