import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t101');n=len(G['o'])/sr;S,z=schnitte('t101')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.07)
for q,d in(('wisch',.35),('katze',.68),('aus',.72),('geht',.4)):add(z[q]+d,rausch(.3,900,5000)*huelle(.3),.4)
add(z['eins']+.05,k(1568),.12);add(z['katze'],plopp(),.3);add(z['aus'],falsch(),.13);add(z['chef'],bumm(55),.8);add(z['horn']+.1,falsch(),.15)
for q in(.15,.28,.7,.83):add(z['guckt']+q,grille(),.08)
add(z['immer'],bumm(42),.9);add(z['gratis']+.05,k(1318),.12);add(z['gratis']+.15,k(1976),.12)
add(z['fest'],bumm(60),.6);add(z['zelle']+.16,bumm(45),1.0);add(z['zelle']+.17,k(420),.3)
for q in('m1','m2','m3','m4','e1'):add(z[q]+.22,klick(),.4);add(z[q]+.22,plopp(),.25)
for j in range(6):add(z['m5']+j*.13,piep(1050,.06),.1);add(z['code']+j*.12,piep(1050,.06),.1)
for q in('taste','raus'):
    for j in range(3):add(z[q]+.35+j*.3,klick(),.7);add(z[q]+.35+j*.3,bumm(120),.4)
add(z['ber']+.45,klick(),.5);add(z['ber']+.45,k(660),.12);add(z['los']+.1,k(1760),.14)
t=z['wild']
while t<z['qualm']:add(t,rausch(.13,900,5000)*huelle(.13),.25);t+=.145
add(z['qualm']+.05,rausch(.9,2500,9000)*huelle(.9),.2);add(z['fertig'],falsch(),.1)
for j,f in enumerate((1046,1318,1568)):add(z['rahmen']+j*.08,k(f),.1)
add(z['preis']+.05,k(2093),.14);add(z['preis']+.15,k(2637),.14);add(z['vergiss'],bumm(50),.8);add(z['bleibt'],bumm(45),.7)
add(z['andro']+.05,plopp(),.4)
for j in range(8):add(z['suche']+j*.1,klick(),.3)
for q in('e3','e5'):add(z[q]+.1,plopp(),.35)
add(z['e4']+.1,klick(),.5);add(z['e4']+.7,plopp(),.35);add(z['gefangen'],bumm(55),.7);add(z['chats']+.05,k(1568),.1);add(z['aus2'],bumm(42),.9);add(z['aus2']+.1,falsch(),.12)
for j in range(4):add(z['sos']+j*.2,piep(880 if j%2 else 660,.16),.1)
add(z['warn'],bumm(48),.8);add(z['folge']+.12,plopp(),.6);add(z['nicht']+.05,k(2093),.12);add(z['ende']+.15,grille(),.09);add(z['ende']+.28,grille(),.09)
M=musik(104,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,3,None,1,2,None],bass=(0,3,6),klang=marimba)
for a,b in((z['guckt'],z['stopp']),(z['aus2'],z['danach'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
