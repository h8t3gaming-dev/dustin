import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('w009');S,z=schnitte('w009')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
for q in(.02,.2):add(q,hupe(.13),.22)
add(z['geld']+.05,k(1760),.12)
for j,f in enumerate((784,988,1175,1568)):add(z['zukunft']+j*.07,k(f),.09)
add(z['frag'],plopp(),.4);add(z['nicht']+.03,falsch(),.09);add(z['sonder'],bumm(55),.4);add(z['karte']+.05,k(1175),.09);add(z['karte']+.6,auto(1.2),.35);add(z['nur']+.03,bumm(50),.5)
# Lieblingslied: kleine eigene Melodie
for j,f in enumerate((523,659,784,659,880,784,659,523,587,784)):add(z['fahrt']+.05+j*.27,marimba(f,.4),.16)
add(z['fahrt']+.1,hupe(.12),.15);add(z['aber'],bumm(60),.4);add(z['busse']+.03,k(1568),.12);add(z['still'],bumm(40),.7)
for q in(.18,.34):add(z['still']+q,grille(),.08)
add(z['jahre'],bumm(60),.35)
for q in(.3,.55,.8):add(z['zu']+q,bumm(140),.8)
for j,f in enumerate((440,392,330)):add(z['stempel']+.05+j*.2,k(f),.13)
add(z['jetzt'],plopp(),.3)
for j,f in enumerate((1046,1318,1568)):add(z['gut']+.05+j*.08,k(f),.09)
add(z['gleich'],bumm(55),.35);add(z['abst']+.03,falsch(),.08);add(z['zwei']+.02,bumm(46),.7);add(z['deutsch']+.03,klick(),1.0);add(z['folge']+.12,plopp(),.6);add(z['leider']+.03,bumm(44),.8)
for q in(.15,.33):add(E[-1]+q,hupe(.13),.2)
M=musik(106,[[43,50,55,59],[48,52,55,60],[45,52,57,60],[38,45,50,54]],[0,None,2,None,3,2,None,1],bass=(0,3,6),klang=marimba)
for a,b in((z['fahrt'],z['aber']),(z['still'],z['jahre']),(z['zu'],z['jetzt'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
