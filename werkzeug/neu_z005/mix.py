import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('z005');n=len(G['o'])/sr;S,z=schnitte('z005')
k=lambda f:ding(f)[:int(.5*sr)]
qu=lambda f=1900,d=.1:(lambda t:np.sin(2*np.pi*(f*t+1500*t*t))*np.sin(np.pi*t/d)**2)(T(d))
glock=lambda:sum((ding(f)[:int(.35*sr)] for f in(3136,4186,5274)))/3
for t,_ in S[1:]:add(t-.1,wusch(.2),.07)
fe=rausch(n,300,2500)*(r.random(len(G['o']))>.9992)  # Kaminknistern
add(0,np.convolve(fe,np.exp(-np.arange(400)/70),'same')[:len(G['o'])],.5)
add(.02,wusch(.3),.35);add(.05,qu(),.2);add(z['geschenk']+.02,plopp(),.4);add(z['geschenk']+.1,qu(1700),.15)
for j in range(5):add(z['weil']+.1+j*.14,glock(),.09)
add(z['jagen']+.1,wusch(.3),.3);add(z['jagen']+.65,bumm(90),.6);add(z['jagen']+.72,klick(),.5);add(z['jagen']+.75,falsch(),.12)
for j in range(4):add(z['tafel']+.2+j*.28,klick(),.6);add(z['tafel']+.2+j*.28,bumm(110-8*j),.5)
add(z['pizza']+.05,k(1568),.13);add(z['pizza']+.17,k(2093),.13);add(z['wuerde'],falsch(),.12);add(z['letzte'],bumm(50),.6)
for j,f in enumerate((262,247,233)):add(z['garten']+.1+j*.4,ding(f),.22)
add(z['beerdigt']+.05,qu(1500,.14),.15);add(z['nein'],bumm(48),.6);add(z['vorrat']+.1,k(1760),.13);add(z['vorrat']+.55,plopp(),.5)
add(z['baum']+.05,bumm(60),.8);add(z['preis']+.05,k(2093),.14);add(z['preis']+.15,k(2637),.14)
add(z['karton'],rausch(.4,300,2500)*huelle(.4),.35);add(z['karton']+.4,(lambda t:np.sin(2*np.pi*55*t)*(1+np.sin(2*np.pi*24*t))*np.sin(np.pi*t/.9)**2)(T(.9)),.22)
for j in range(4):add(z['oh']+.1+j*.16,glock(),.08)
add(z['auf']+.02,wusch(.35),.4);add(z['auf']+.3,plopp(),.5);[add(z['hallo']+.05+q,qu(2000),.22) for q in(0,.16)]
add(z['schrei'],bumm(45),1.1);add(z['schrei'],falsch(),.2);add(z['sprung']+.02,wusch(.35),.5);add(z['sprung']+.36,bumm(55),1.0);add(z['sprung']+.36,rausch(.2,200,900)*huelle(.2),.4)
t=z['sessel']
while t<z['siehst']:add(t,klick(),.16);t+=.07
add(z['wird']+.05,qu(1500,.14),.15);add(z['zu']+.1,wusch(.35),.4);add(z['zu']+.48,bumm(60),1.0);add(z['zu']+.55,qu(1400,.14),.12)
for j in range(6):add(z['freut']+j*.15,rausch(.06,300,1500)*huelle(.06),.35)
add(z['folge']+.12,plopp(),.5);add(z['ende']+.05,rausch(.2,300,1500)*huelle(.2),.3);[add(z['ende']+.55+q,grille(),.09) for q in(0,.13)]
M=musik(112,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,3,None,1,2,None],bass=(0,4),klang=marimba)
for a,b in((z['garten'],z['nein']),(z['schrei'],z['angst'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
