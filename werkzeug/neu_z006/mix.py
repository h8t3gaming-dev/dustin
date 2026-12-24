import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('z006');S,z=schnitte('z006')
k=lambda f:ding(f)[:int(.5*sr)]
def schuettel(d=.5):
    x=np.zeros(int(d*sr))
    for i in range(int(d*70)):
        a=int(r.uniform(0,d-.06)*sr);y=klick();y=y[:len(x)-a];x[a:a+len(y)]+=y*r.uniform(.3,1)
    return x
knusper=lambda:rausch(.11,900,5000)*np.exp(-np.arange(int(.11*sr))/900)
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
for j in range(3):add(.05+j*.285,plopp(),.45)
add(z['vier']+.02,bumm(55),.6)
for q in(0,.16,.4,.56):add(z['uhr']+q,piep(),.1)
add(z['tot']+.03,bumm(44),.6);add(z['napf']+.05,k(1318),.1);add(z['klappe']+.03,bumm(55),.5);add(z['boden']+.35,falsch(),.13);add(z['futter']+.03,bumm(60),.4);add(z['isst']+.05,k(1760),.08)
add(z['schuettel']+.02,schuettel(.75),.55);add(z['neu']+.1,k(1175),.1);add(z['petzt']+.05,falsch(),.08);add(z['endlich']+.03,k(1568),.12)
for q in(.25,.5,.72):add(z['friss']+q,knusper(),.9)
add(z['satt']+.03,bumm(44),.6);add(z['kruemel']+.03,bumm(60),.5)
for j,f in enumerate((784,988,1175)):add(z['nachbar']+.03+j*.08,k(f),.11)
add(z['familie']+.03,bumm(42),.7)
for j,q in enumerate((.05,.23,.4)):add(z['drei']+q,plopp(),.5)
add(z['service']+.03,falsch(),.1);add(z['still']+.05,bumm(40),.8);add(z['folge']+.1,plopp(),.5)
for j in range(3):add(z['weckt']+.05+j*.3,plopp(),.35)
add(z['auf']+.02,klick(),.9);add(z['auf']+.05,wusch(.4),.3);add(z['auf']+.2,rausch(1.5,250,1100)*huelle(1.5,1),.14)
for q in(.7,.9):add(z['auf']+q,grille(),.1)
add(z['test']+.02,bumm(46),.7);add(z['ende']+.3,bumm(120),.6)
M=musik(92,[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],[0,None,2,None,1,None,3,2],bass=(0,4),klang=marimba)
for a,b in((z['tot'],z['napf']),(z['friss'],z['satt']),(z['still'],z['folge']),(z['auf'],len(M)/sr)):M[int(a*sr):int(b*sr)]=0
fertig(M*.7)
