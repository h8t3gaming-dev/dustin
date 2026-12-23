import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('z003');n=len(G['o'])/sr;S,z=schnitte('z003')
qu=lambda f=1500:(lambda t:np.sin(2*np.pi*(f*t+900*t*t))*np.sin(np.pi*t/.11)**2*(1+.3*np.sin(2*np.pi*70*t)))(T(.11))
for t,_ in S[1:]:add(t-.1,wusch(.2),.08)
halt=[(z['loop'],z['raus']),(z['hof'],z['weiter'])];t=.02;i=0
while t<z['ende']+.5:
    if not any(a<=t<b for a,b in halt):
        g=.2 if t<A[1] else .09;add(t,qu(1450 if i%2 else 1750),g);add(t+.05,klick(),.10)
    t+=.15 if t>z['lauf2'] else .19;i+=1
k=lambda f:ding(f)[:int(.5*sr)]
add(z['autsch']+.1,grille(),.09);add(z['autsch']+.22,grille(),.07);add(z['total']+.1,falsch(),.12)
add(z['loop']+.22,wusch(.6),.4);add(z['loop']+.86,bumm(60),.9);add(z['wer'],bumm(50),.6);add(z['tafel']+.02,bumm(45),.8)
for j,f in enumerate((1046,1318,1568)):add(z['hof']+j*.09,k(f),.12);add(z['gewollt']+j*.09,k(f*1.5),.09)
add(z['box']+.03,bumm(42),1.0);add(z['koffer']+.17,bumm(80),.7);add(z['koffer']+.22,k(1760),.12)
add(z['apfel']+.05,bumm(40),1.0);[add(z['stille']+q,grille(),.09) for q in(.15,.28,.6,.73)]
add(z['weiter']+.1,plopp(),.4);add(z['folge']+.12,plopp(),.6);add(z['ende']+.5,falsch(),.12)
M=musik(84,[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],[0,None,2,None,3,None,1,None],bass=(0,4),klang=marimba)
for a,b in((z['loop'],z['alles']),(z['box'],z['reist']),(z['apfel'],z['weiter'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.8)
