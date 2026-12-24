import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e012');S,z=schnitte('e012')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
def alarm(t,n=3,g=.22):
    for j in range(n):add(t+j*.26,piep(880,.12),g);add(t+.13+j*.26,piep(660,.12),g)
for j,f in enumerate((1046,1318,1568)):add(j*.08,k(f),.09)
add(z['nur']+.9,piep(1250,.12),.3);alarm(z['unerw']-.02);add(z['das'],bumm(55),.5);add(z['alle']+.02,falsch(),.08);add(z['jetzt'],plopp(),.3);add(z['person']+.02,k(988),.09)
for q in(.15,.33):add(z['kein']+q,grille(),.08)
add(z['doch']+.02,bumm(55),.4);add(z['pause']+.02,bumm(46),.5);add(z['dienstag']+.02,bumm(44),.6);add(z['still'],bumm(38),.9);alarm(z['alter']-.02,2);add(z['fuer'],bumm(55),.5);add(z['fertig']+.02,falsch(),.08)
add(z['karte'],k(1175),.08);add(z['eine'],k(1318),.08);add(z['nein'],bumm(50),.6);add(z['geld']+.02,k(1760),.12);add(z['geld']+.15,k(2093),.1);add(z['wofuer'],bumm(55),.5);add(z['merkt']+.02,falsch(),.08)
add(z['folge']+.12,plopp(),.6);add(z['isst']+.5,rausch(.12,800,5000)*huelle(.12),.35);alarm(z['dieb']-.02,3,.2);add(z['kevin']+.02,bumm(42),.9)
M=musik(110,[[48,52,55,59],[45,48,52,57],[50,53,57,60],[43,47,50,55]],[0,2,3,None,1,None,2,None],bass=(0,4),klang=marimba)
for a,b in((z['pause'],z['alter']),(z['kevin'],len(M)/sr)):M[int(a*sr):int(b*sr)]=0
fertig(M*.7)
