import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t104');S,z=schnitte('t104')
k=lambda f:ding(f)[:int(.5*sr)]
platsch=lambda d=.45:rausch(d,400,3500)*np.exp(-T(d)*9)
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(0,falsch(),.1);add(z['klo']+.42,platsch(),.9);add(z['klo']+.42,bumm(60),.7);add(z['klo']+.75,plopp(),.5);add(z['klo']+.95,plopp(),.35)
add(z['inmir']+.05,plopp(),.4);add(z['netz']+.1,k(1568),.1);add(z['beil'],bumm(50),.5);add(z['arzt']+.05,falsch(),.1);add(z['apple']+.1,k(1318),.12)
for j in range(10):add(z['korn']+.55+j*.07,klick(),.35)
add(z['essen']+.05,bumm(48),.5);add(z['foen']+.05,rausch(.4,300,2500)*huelle(.4),.25);add(z['foen']+.5,falsch(),.16);add(z['foen']+.5,bumm(60),.6);add(z['stab']+.6,falsch(),.16);add(z['stab']+.6,bumm(60),.6)
add(z['kabel']+.2,klick(),1.1);add(z['kabel']+.25,plopp(),.5)
t=z['klopf']+.05
while t<z['ihh']-.1:add(t,bumm(110),.35);t+=.449
add(z['ihh']+.02,platsch(.25),.5);add(z['nicht'],bumm(46),.6);add(z['luft']+.05,wusch(.5),.2);add(z['dreissig']+.6,klick(),.9);add(z['dreissig']+.75,k(1760),.12);add(z['tag']+.05,bumm(55),.5)
add(z['ganz']+.03,falsch(),.1);add(z['viell']+.05,plopp(),.4);add(z['nmich']+.03,bumm(50),.6);add(z['blick'],bumm(42),.8);add(z['folge']+.12,plopp(),.6);add(z['weg']+.1,k(1318),.1)
M=musik(110,[[48,52,55,60],[41,48,53,57],[45,52,57,60],[43,50,55,59]],[0,2,None,1,None,3,2,None],bass=(0,3,6),klang=marimba)
for a,b in((z['nicht'],z['luft']),(z['nmich'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
