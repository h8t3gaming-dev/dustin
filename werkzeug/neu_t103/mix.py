import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t103');S,z=schnitte('t103')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(.05,plopp(),.5);add(0,k(1568),.1)
add(z['wer'],falsch(),.09);add(z['oben']+.15,wusch(.5),.12);add(z['oben']+.6,k(2093),.12);add(z['pixel']+1.4,bumm(50),.4)
add(z['petze']+.1,k(1046),.12);add(z['petze']+1.0,bumm(55),.5)
for q,f in(('orange',1318),('gruen',1568),('android',1568)):add(z[q]+.05,plopp(),.4);add(z[q]+.08,k(f),.12)
add(z['wisch']+.2,rausch(.35,800,6000)*huelle(.35),.4);add(z['lampe'],bumm(48),.8)
add(z['einsam'],bumm(42),.6);add(z['einsam']+.1,rausch(1.2,2500,8000)*huelle(1.2),.12)
add(z['telef']-.55,klick(),.7);add(z['telef']-.5,k(1318),.13)
add(z['wer2']+.05,bumm(45),.8);add(z['ich2']+.2,bumm(38),1.1);add(z['folge']+.1,plopp(),.6);add(z['ges']+.1,k(2093),.1);add(z['ende']+.5,klick(),.4)
M=musik(104,[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],[0,2,None,1,None,3,2,None],bass=(0,3,6),klang=marimba)
for a,b in((z['einsam'],z['recht']),(z['wer2'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
