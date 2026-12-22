import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('w001');n=len(G['o'])/sr;S,z=schnitte('w001')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.09)
def schritte(a,d,ab=.24,g=.25):
    t=z[a]+.05
    while t<z[a]+d:add(t,plopp()*.6,g);t+=ab
add(.05,bumm(55),.7);schritte('klau',1.8);schritte('raus',1.2);schritte('zurueck',1.4);schritte('kontr',1.6)
for a in('karre','weg'):add(z[a],auto(1.6),.28);add(z[a]+.3,hupe(.18),.1)
for j,f in enumerate([1175,1319,1175,988,1319]):add(z['pfeif']+.1+j*.2,(lambda t:np.sin(2*np.pi*(f*t+3*np.sin(2*np.pi*6*t)/6))*np.sin(np.pi*t/.18))(T(.18)),.12)
add(z['oel']+.15,bumm(70),.7);add(z['oel']+.29,bumm(60),.8);add(z['pfann']+.05,k(1976),.14);add(z['hof']+.1,rausch(1.4,200,900)*huelle(1.4),.08)
add(z['saug']+.05,(lambda t:rausch(.9,300,1800)*(.6+.4*np.sin(2*np.pi*13*t))*huelle(.9,1))(T(.9)),.3);add(z['wasser'],wasser(1.0),.09)
add(z['waess']+.3,wasser(.8)*huelle(.8),.12);add(z['paar']+.05,grille(),.09);add(z['putz']+.05,wusch(.3),.25);add(z['putz']+.4,wusch(.3),.25);add(z['putz']+.7,k(2093),.12)
add(z['leer'],bumm(38),1.0);add(z['voll'],plopp(),.7);add(z['voll']+.06,plopp(),.7)
for j in range(20):add(z['zahl']+.4+j*.085,plopp(),.3)
for j in range(4):add(z['geld']+j*.12,k(1568+200*j),.1)
add(z['kipp'],wasser(1.2)*huelle(1.2,1)[:len(wasser(1.2))],.06)
for j in range(4):add(z['klett']+j*.25,bumm(120),.3)
add(z['waage']+.1,bumm(45),1.0);add(z['waage']+.4,piep(1050),.12)
for j in range(6):add(z['wackel']+j*.24,bumm(110+20*(j%2)),.45)
for j in range(3):add(z['drin']+.1+j*.2,bumm(150),.6)
add(z['oje']+.02,falsch(),.22);add(z['befragt'],bumm(48),.7);add(z['such']+.05,plopp(),.4);add(z['sosse']+.05,klick(),.6);add(z['sosse']+.15,klick(),.6)
add(z['haft']+.02,bumm(42),1.1);add(z['haft']+.04,ding(420)[:int(.4*sr)],.2);add(z['strafe']+.1,k(1760),.14);add(z['strafe']+.2,k(2349),.14);add(z['fund']+.1,k(1568),.1);add(z['beweis'],bumm(45),.9);add(z['folge']+.12,plopp(),.6);add(z['voll2'],plopp(),.7);add(z['ende']+.4,grille(),.09)
M=musik(104,[[40,47,52,55],[45,52,57,60],[38,45,50,53],[43,50,55,59]],[0,None,2,1,3,None,2,None],bass=(0,3,4),klang=marimba)
for a,b in((z['paar'],z['zurueck']),(z['voll'],z['zahl']),(z['wackel'],z['befragt']),(z['beweis'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
