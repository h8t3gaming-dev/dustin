import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t102');n=len(G['o'])/sr;S,z=schnitte('t102')
k=lambda f:ding(f)[:int(.5*sr)]
for t,_ in S[1:]:add(t-.1,wusch(.2),.07)
add(.0,ding(880),.3);add(.28,ding(698),.3);add(z['hallo']+.05,k(1318),.1)
for q in(.1,.35,.6):add(z['fragen']+q,plopp(),.5)
add(z['router']+.05,plopp(),.35)
for j in range(14):add(z['zeichen']+j*.08,klick(),.35)
add(z['hass'],bumm(48),.9);add(z['hass']+.05,falsch(),.12);add(z['xl'],bumm(80),.5);add(z['xl']+.62,bumm(100),.5);add(z['elefant']+.05,plopp(),.4);add(E[2]+.05,falsch(),.14);[add(E[2]+q,grille(),.08) for q in(.12,.25)]
t=z['uhr']
while t<z['reden']:add(t,klick(),.4);t+=.25
add(z['reden']+.02,wusch(.4),.35);add(z['panik'],bumm(45),1.0);add(z['fuenf']+.05,k(1318),.13);add(z['fuenf']+.16,k(1976),.13);add(z['ohne']+.3,wusch(.25),.4);add(z['ohne']+.55,bumm(70),.6)
for q,d in(('i1',1.0),('i2',.3),('i3',.3),('i4',.7),('tipp',.72),('a2',.28),('a3',.28),('a4',.35),('a5',.3),('s1',.28),('s2',.28),('s3',.35),('s4',.3),('an',.55),('aus',.32)):add(z[q]+d,klick(),.6);add(z[q]+d,plopp(),.25)
for j,f in enumerate((1046,1318,1568)):add(z['qr']+j*.08,k(f),.11);add(z['drin']+j*.08,k(f*1.12),.13)
add(z['hacker'],bumm(42),1.0)
for j in range(12):add(z['hacker']+.35+j*.07,piep(500+(j*317)%900,.05),.08)
add(z['a0']+.05,plopp(),.35);add(z['s0']+.05,plopp(),.35)
for j in range(8):add(z['druck']+j*.15,rausch(.11,500,2500)*huelle(.11),.35)
add(z['kueche']+.05,bumm(85),.6);[add(z['stumm']+q,klick(),.3) for q in np.arange(.05,1.2,.13)];add(z['allein']+.05,k(1568),.12);add(z['allein']+.2,k(2093),.12)
for j in range(3):add(z['vorsicht']+j*.18,piep(880,.12),.12)
add(z['steckt']+.5,falsch(),.14);add(z['fenster']+.4,klick(),.7);add(z['fenster']+.46,klick(),.6);add(z['posten']+.15,wusch(.2),.35);add(z['posten']+.35,bumm(60),.7)
add(z['gast']+.05,k(1318),.12);add(z['netz']+.05,plopp(),.3);add(z['geraete']+.08,bumm(55),.9);add(z['geraete']+.1,klick(),.7)
add(z['bleibt']+.4,rausch(.9,80,420)*huelle(.9),.45);add(z['aus']+.32,bumm(40),1.1)
for j,f in enumerate((660,520,392)):add(z['aus']+.4+j*.12,piep(f,.11),.12)
add(z['auto']+.1,rausch(.12,200,900)*huelle(.12),.6);add(z['auto']+.35,hupe(.18),.18);add(z['auto']+1.2,auto(1.5),.6)
add(z['folge']+.12,plopp(),.5);add(z['vogel']+.05,k(2093),.11);add(z['ende']+.05,wusch(.25),.35);add(z['ende']+.35,falsch(),.13)
M=musik(108,[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],[0,None,2,3,None,1,2,None],bass=(0,3,6),klang=marimba)
for a,b in((E[2],z['uhr']),(z['panik']+.4,z['fuenf']),(z['aus'],z['auto'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.75)
