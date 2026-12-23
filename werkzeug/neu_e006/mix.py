import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e006');S,z=schnitte('e006')
k=lambda f:ding(f)[:int(.5*sr)]
tick=lambda:rausch(.03,2500,7000)*np.exp(-T(.03)*150)[:int(.03*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
for j,f in enumerate((1568,1318,1760)):add(.05+j*.14,k(f),.11)
add(z['tot']+.1,falsch(),.09);add(z['keine']+.02,bumm(50),.5)
for q in(.05,.3):add(z['stille']+q,klick(),.5)
add(z['gucken']+.05,bumm(55),.4);add(z['alle']+.05,bumm(42),.8);add(z['doppel']+.1,k(1760),.1);add(z['spend']+.1,wusch(.3),.25);add(z['spend']+.4,bumm(60),.5)
add(z['ausweis']+.05,falsch(),.09);add(z['ostern']+.05,klick(),.7);add(z['umsch']+.05,bumm(55),.4)
for q in(.05,.2,.33):add(z['druck']+q,klick(),1.0)
add(z['klack']+.05,klick(),1.3);add(z['klack']+.07,bumm(80),.6);add(z['raus']+.05,plopp(),.6);add(z['raus']+.2,plopp(),.6)
for j,f in enumerate((523,659,784,1047)):add(z['robo']-.1+j*.09,piep(f,.09),.14)
mel=[784,784,880,784,1047,988,784,784,880,784,1175,1047]
t=z['robo']+.55
for j,f in enumerate(mel):add(t+j*.17,piep(f,.13),.05)
t=z['spaeter']
for j in range(int((z['gesungen']-t)/.15)):add(t+j*.15,piep(mel[j%12],.12),.12)
add(z['gesungen'],bumm(45),.7);add(z['zurueck']+.05,plopp(),.4);add(z['leer']+.9,falsch(),.1);add(z['blick'],bumm(42),.7);add(z['folge']+.12,plopp(),.6);add(z['kauft']+.05,k(1760),.12)
M=musik(112,[[48,52,55,60],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,2,None,1,None,3,2,None],bass=(0,3,6),klang=marimba)
for a,b in((z['stille'],z['gucken']),(z['klack'],z['gesungen']),(z['blick'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
