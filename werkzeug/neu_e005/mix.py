import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e005');S,z=schnitte('e005')
P=lambda t,g=.4,d=.12:add(t,piep(3100,d),g)
for t,n in S[1:]:
    if n not in('piep2','fuenf'):add(t-.1,wusch(.2),.07)
P(.0,.5);add(.05,bumm(70),.7);P(z['nein']+.75,.25);add(z['gepiepe']+.1,rausch(.25,300,2000)*huelle(.25),.2)
add(z['batt']+.3,falsch(),.13);add(z['uhr'],bumm(48),.8);[add(z['uhr']+q,klick(),.5) for q in(.15,.5,.85)];P(z['tag']+1.2,.22)
add(z['pizza'],rausch(1.3,400,3000)*huelle(1.3,1),.22);add(z['pizza']+.05,falsch(),.2);add(z['nix'],bumm(45),.7);[add(z['nix']+.6+q,grille(),.09) for q in(0,.13)]
add(z['platt']+.1,grille(),.08);add(z['platt']+.24,grille(),.08);[add(z['leiter']+q,bumm(130),.3) for q in(0,.18,.36)];add(z['leiter']+.75,klick(),1.0);add(z['leiter']+.8,klick(),.8)
q=z['alarm'];ende=z['geht']
while q<ende-.06:add(q,piep(3000,.13)+.35*piep(1500,.13),.5);q+=.17
add(z['alarm'],bumm(42),1.0);[add(z['haus']+.07*j,klick(),.7) for j in range(10)];[add(z['haus']+.1+j*.24,rausch(.12,500,1500)*huelle(.12),.5) for j in range(3)]
add(z['geht']+.1,ding(1568)[:int(.5*sr)],.14);add(z['ruhe']+.1,ding(784)[:int(.6*sr)],.12);P(z['piep']+.12,.5);add(z['piep']+.2,bumm(50),.8)
P(z['ichn']+.6,.2);[add(z['fuenf']+j*.11,plopp(),.5) for j in range(5)];add(z['welcher'],bumm(50),.6);P(z['piep2'],.5);add(z['kissen']+.15,rausch(.4,200,1500)*huelle(.4),.4)
add(z['folge']+.12,plopp(),.6)
for j in range(5):P(z['folge2']+.1+j*.45,.09)
P(z['ende']+.3,.45,.14)
M=musik(84,[[45,52,57,60],[41,48,53,57],[38,45,50,53],[40,47,52,56]],[0,None,2,None,3,None,1,None],bass=(0,),klang=marimba)
for a,b in((z['nix'],z['leiter']),(z['alarm'],z['geht']),(z['ruhe'],z['noch']),(z['raten'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
