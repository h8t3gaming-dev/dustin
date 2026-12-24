import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('e014');S,z=schnitte('e014')
k=lambda f:ding(f)[:int(.5*sr)]
zisch=lambda d=.35:rausch(d,2500,9000)*np.exp(-T(d)*9)*np.minimum(1,T(d)/.01)
for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
add(.02,hupe(.15),.12)
for j in range(8):add(z['warte']+j*.13,bumm(165),.25)
add(z['arme'],bumm(60),.35);add(z['jaja'],k(988),.08);add(z['hand']+.02,bumm(45),.6)
for j,f in enumerate((784,988,1318)):add(z['geschafft']+.02+j*.07,k(f),.1)
add(z['tschuess']+.02,k(1568),.09);add(z['zu']-.02,zisch(),.7);add(z['zu']+.12,bumm(48),1.2)
for j in range(3):add(z['direkt']+.1+j*.2,bumm(120),.6)
add(z['acht'],plopp(),.3);add(z['halb'],bumm(55),.4);add(z['spaet'],k(1046),.08);add(z['faehrt']-.02,auto(1.0),.8);add(z['ampel']+.02,k(1318),.12);add(z['mist'],bumm(44),.8)
for j in range(4):add(z['da']+j*.1,bumm(165),.25)
for j in range(5):add(z['auf']+.05+j*.19,bumm(120),.5)
add(z['nicht']+.02,falsch(),.09);add(z['gemein'],bumm(60),.3);add(z['still'],bumm(38),.8);add(z['folge']+.12,plopp(),.6);add(z['auch']+.02,k(1175),.1);add(E[-1]+.25,hupe(.12),.2);add(E[-1]+.42,hupe(.2),.2)
M=musik(120,[[45,48,52,57],[43,47,50,55],[41,45,48,53],[40,44,47,52]],[0,2,1,2,3,2,1,None],bass=(0,3,6),klang=marimba)
for a,b in((z['zu'],z['direkt']),(z['faehrt'],z['mist']),(z['sonst'],z['folge'])):M[int(a*sr):int(b*sr)]=0
fertig(M*.7)
