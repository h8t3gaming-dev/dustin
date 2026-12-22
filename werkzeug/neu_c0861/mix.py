import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('c0861');S,z=schnitte('c0861')
for t,_ in S[1:]:add(t-.1,wusch(.2),.12)
def tritte(a,b,d,g=.3):
    while a<b:add(a,bumm(120+20*(int(a*7)%2)),g);a+=d
hechel=lambda d=.28:rausch(d,700,3500)*huelle(d)
tritte(0,z['uhr1'],.35);tritte(z['renn'],z['dreissig'],.28,.35);tritte(z['dreissig'],z['lunge'],.5,.3)
add(z['uhr1']+.1,piep(1400),.15);add(z['band']+.1,plopp(),.4);add(z['profi']+.1,ding(1568),.25)
for q in('dreissig','japs'):
    for j in range(3):add(z[q]+.05+j*.42,hechel(),.3)
add(z['lunge'],falsch(),.2);add(z['brief']+.05,bumm(80),.6);add(z['oma1'],wusch(.8),.5)
y=T(1.2);add(z['rolla'],(rausch(1.2,200,1800)*.6)*huelle(1.2),.3);add(z['rolla']+.1,hupe(.18),.25);add(z['rolla']+.35,hupe(.22),.25)
add(z['oma2'],ding(1318),.12);y=T(1.0);add(z['pfeif']+.15,np.sin(2*np.pi*(1900-500*y+40*np.sin(2*np.pi*9*y))*y)*huelle(1.0),.08)
add(z['wiese'],bumm(55),.9);quak=lambda:(lambda t:np.sign(np.sin(2*np.pi*(260-60*t/.2)*t))*huelle(.2,1)*(.6+.4*np.sin(2*np.pi*45*t)))(T(.2))
add(z['ente']+.15,flt(quak(),400,2500),.35);add(z['ente']+.5,flt(quak(),400,2500),.35)
add(z['uhr2']+.1,piep(1200),.2);add(z['uhr2']+.27,piep(1600),.2);add(z['entsetzt'],bumm(60),.6);add(z['frage']+.05,piep(1000),.15)
for j in range(3):add(E[8]+.05+j*.12,grille(),.06)
add(z['verkauf']+.5,plopp(),.45);add(z['oma3'],wusch(.9),.6);add(z['oma3']+.15,ding(1976),.2);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.13);add(z['ende']+.2,flt(quak(),400,2500),.4)
fertig(musik(140,[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]],[0,2,3,2,1,2,3,1],bass=(0,2,4,6),klang=marimba,g=.14)*.72)
