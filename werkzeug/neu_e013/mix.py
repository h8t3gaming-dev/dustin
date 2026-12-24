import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e013');S,z=schnitte('e013')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(z['platz']+.02,k(1318),.1);add(z['endlich']+.02,k(1568),.12);add(z['hinten']+.02,falsch(),.1);add(z['still'],bumm(40),.7);add(z['wort']+.02,k(988),.08);add(z['kuend'],plopp(),.3);add(z['verl']+.03,k(1760),.12);add(z['nein'],bumm(50),.6);add(z['zwei']+.02,k(1760),.12);add(z['zwei']+.15,k(2093),.1);add(z['mensch'],bumm(46),.7)
add(z['sabine']+.02,klick(),1.0)
for j in range(6):add(z['suess']+.1+j*.13,rausch(.07,2500,8000)*huelle(.07),.14)
add(z['nicht'],bumm(55),.35);add(z['wer'],plopp(),.3);add(z['kollege'],bumm(55),.3);add(z['leitung']+.02,falsch(),.08);add(z['dann'],bumm(55),.4);add(z['wieder']+.02,k(1318),.1);add(z['blick'],bumm(38),1.0);add(z['folge']+.12,plopp(),.6);add(z['bis']+.02,bumm(46),.6);add(E[-1]+.25,piep(425,.3),.15);add(E[-1]+.75,piep(425,.3),.15)
# Warteschleifen-Musik, eigene Melodie; bricht ab, sobald Menschen drangehen
fl=lambda f,d=.42:(lambda t:(np.sin(2*np.pi*f*t+.25*np.sin(2*np.pi*5*t))+.2*np.sin(4*np.pi*f*t))*np.minimum(1,t/.02)*np.exp(-t*3.5))(T(d))
M=musik(118,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,2,3,2,1,2,3,None],bass=(0,4),klang=fl)
a,b=z['sabine'],z['wieder'];M[int(a*sr):int(b*sr)]=0;M[int(z['blick']*sr):int(z['folge']*sr)]=0
fertig(M*.7)
