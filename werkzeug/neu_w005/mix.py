import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('w005');S,z=schnitte('w005')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
for j,f in enumerate((784,988,1318)):add(j*.09,k(f),.1)
add(z['klo']+.05,bumm(55),.6);add(z['klo']+.1,k(1760),.12);add(z['resp']+.05,k(1175),.08);add(z['sechs']+.05,plopp(),.4);add(z['monat']+.05,k(1046),.08)
add(z['jahr']+.02,bumm(45),.8);add(z['still'],bumm(40),.7)
for j,f in enumerate((523,659,784,1046,784,659)):add(z['kirmes']+.05+j*.14,k(f),.09)
add(z['fertig'],falsch(),.09);add(z['tag'],bumm(55),.6);add(z['frei']+.1,k(1568),.1);add(z['dick']+.05,plopp(),.6);add(z['dick']+.3,bumm(70),.5);add(z['foerder'],bumm(60),.4);add(z['weg'],k(988),.08);add(z['fach'],bumm(48),.6)
# Spülung: kurz, klingt aus
w=wasser(1.0);w*=np.minimum(1,np.arange(len(w))/2000)*np.exp(-T(1.0)*2.2);add(z['spuel']-.05,klick(),.9);add(z['spuel'],w,.55)
for j in range(4):add(z['spuel']+.55+j*.09,plopp(),.35)
for j in range(5):add(z['dring']+.1+j*.22,bumm(150),.16)
add(z['sept']+.05,falsch(),.09);add(z['folge']+.12,plopp(),.6)
for j in range(5):add(z['busch']+j*.13,bumm(150),.25)
add(z['besetzt']+.02,bumm(48),.8);add(z['besetzt']+.05,rausch(.18,1500,7000)*huelle(.18),.3)
M=musik(108,[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],[0,None,2,1,None,3,None,2],bass=(0,3,6),klang=marimba)
for a,b in((z['jahr'],z['kirmes']),(z['spuel'],z['dring']),(z['besetzt'],len(M)/sr)):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
