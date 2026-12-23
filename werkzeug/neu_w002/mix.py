import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('w002');S,z=schnitte('w002')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.08)
def tritt(a,d,ab=.26,g=.3):
    t=z[a]+.03
    while t<z[a]+d:add(t,bumm(95),g);t+=ab
muh=lambda d=.9:(lambda t:(lambda f:sum(np.sin(2*np.pi*np.cumsum(f)/sr*m)*q for m,q in((1,.6),(2,.4),(3,.25),(4,.12))))(105+35*np.sin(np.pi*t/d))*np.sin(np.pi*t/d)**.6)(T(d))
regen=lambda d:rausch(d,1500,7000)*huelle(d,.25)
add(.02,bumm(55),.9);tritt('marsch',1.7,.24,.45);tritt('pennt',1.5,.24,.15);tritt('regen',2.6);tritt('trupp',2.0);tritt('um',1.4)
for a,b in(('marsch','karte'),('pennt','muni'),('kuh','dorf')):add(z[a],regen(z[b]-z[a]),.05)
for j in range(15):add(z['karte']+.1+j*.075,plopp(),.2)
add(z['regen']+.1,rausch(1.4,40,220)*np.exp(-T(1.4)*2.5),1.1)
add(z['dreh']+.05,wusch(.4),.35);add(z['dreh']+.4,klick(),.7);add(z['schild'],bumm(46),.9);add(z['muni']+.7,plopp(),.5);[add(z['muni']+1.0+q,grille(),.1) for q in(0,.14)]
add(z['kuh']-.05,muh(.5),.16);[add(z['starr']+q,grille(),.09) for q in(.1,.24)];add(z['dorf']+.2,ding(330),.22);add(z['dorf']+1.1,ding(330),.18)
[add(z['tel']+.05+q,hz,.3) for q,hz in((0,piep(440,.35)),(.6,piep(440,.35)))];add(z['tor'],(lambda t:np.sin(2*np.pi*(700*t+60*np.sin(9*t)))*np.sin(np.pi*t/.4)*.5)(T(.4)),.18)
add(z['nicht'],bumm(48),.8);add(z['ski']+.1,k(1568),.12)
for j in range(5):add(z['granat']+j*.22,(lambda t:np.sin(2*np.pi*(1700*t-1500*t*t))*np.minimum(1,t/.05))(T(.35)),.06);add(z['granat']+.38+j*.22,bumm(48),.8);add(z['granat']+.38+j*.22,rausch(.4,60,900)*np.exp(-T(.4)*9),.8)
add(z['heil']+.1,k(2093),.16);add(z['stuhl'],falsch(),.15);add(z['jung'],ding(196),.4);add(z['jung']+.5,ding(185),.3)
add(z['wald'],rausch(2.4,400,2600)*huelle(2.4,.4)*(.6+.4*np.random.default_rng(3).random(len(T(2.4)))),.2);add(z['geld']+.1,k(1760),.18);add(z['geld']+.22,k(2349),.18)
for j in range(7):add(z['rekr']+.1+j*.29,bumm(150),.4);add(z['rekr']+.1+j*.29,klick(),.5)
add(z['befehl']+.05,bumm(60),.7);add(z['ort']+.75,falsch(),.18);add(z['ort']+.2,muh(.7),.12);add(z['wunder']+.05,bumm(50),.7)
add(z['folge']+.12,plopp(),.6);add(z['zu']+1.25,bumm(120),1.0);add(z['zu']+1.27,klick(),.9);add(z['ende']+.25,muh(1.0),.2)
M=musik(112,[[45,52,57,60],[45,52,57,60],[41,48,53,57],[40,47,52,56]],[0,None,0,2,1,None,3,None],bass=(0,2,4,6),klang=marimba)
for a,b in((z['starr'],z['um']),(z['muni'],z['kuh']),(z['tor'],z['nicht']),(z['jung'],z['wald'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
