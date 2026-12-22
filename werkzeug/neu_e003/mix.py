import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e003');n=len(G['o'])/sr;S,z=schnitte('e003')
en={b:(S[i+1][0] if i+1<len(S) else n) for i,(a,b) in enumerate(S)}
for t,_ in S[1:]:add(t-.1,wusch(.2),.09)
raum=('foto','sieb2','bund','gal','neu','lappen','platz')
t=0.
while t<n-.5:
    if not any(z.get(r,99)<=t<en.get(r,0) for r in raum):add(t,rausch(.42,150,900)*huelle(.42),.10);add(t+.1,bumm(48),.12)
    t+=.46
k=lambda f:ding(f)[:int(.5*sr)]
add(z['foto']+.05,k(1568),.14);add(z['foto']+.2,k(2093),.14);add(z['kenn'],plopp(),.4);add(z['sieb']+.05,bumm(55),.7);add(z['deko']+.4,k(1976),.1)
add(z['bund'],bumm(45),.9);add(z['war'],bumm(42),1.0);add(z['schock']+.1,falsch(),.15);add(z['gal'],bumm(45),.8)
for j in range(5):add(z['gal']+.1+j*.13,klick(),.3)
add(z['neu']+.15,bumm(80),.7);add(z['neu']+.2,k(1760),.12);add(z['lappen']+.05,bumm(50),.6);add(z['lappen']+.15,plopp(),.5)
for j in range(3):add(z['auftritt']+j*.13,plopp(),.35)
add(z['blick']+.05,grille(),.09);add(z['blick']+.25,grille(),.09);add(z['aua'],k(1568),.14);add(z['aua']+.12,k(1976),.14)
add(z['folge']+.12,plopp(),.6);add(z['platz']+.05,k(2093),.13);add(z['ende']+.75,(lambda t:np.sign(np.sin(2*np.pi*(90-50*t)*t))*np.sin(np.pi*t/.3)*.5)(T(.3)),.4);add(z['ende']+.05,wasser(.7)*huelle(.7,1)[:len(wasser(.7))],.08)
M=musik(96,[[45,52,57,60],[50,53,57,62],[40,47,52,56],[45,52,57,60]],[0,None,2,3,None,2,1,None],bass=(0,4))
for a,b in((z['bund'],z['lange']),(z['gal'],z['merkt']),(z['auftritt'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
