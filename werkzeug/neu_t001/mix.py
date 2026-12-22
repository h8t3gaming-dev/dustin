import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t001');n=len(G['o'])/sr;at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open('t001/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=dict((b,a) for a,b in S)
for t,_ in S[1:]:add(t-.1,wusch(.2),.13)
poch=lambda:bumm(150)+.4*np.pad(klick(),(0,len(bumm(150))-len(klick())))
KL=dict(klopf=[.3,.55],zwei=[.12,.32],drei=[.1,.28,.46],blitz=[.3,.52],foto=[.22,.42,.62],nix=[.2,.45,.7,.95],tor=[.35,.65,.95],folge2=[.3,.55],sensor=[.55,.85,1.2])
for q,v in KL.items():
    for d in v:add(z[q]+d,poch(),.6)
for d in(.3,.6,.9):add(z['huelle']+d,rausch(.12,80,400)*huelle(.12),.6)
rg=wasser(z['code'])*np.minimum(1,np.arange(int(z['code']*sr))/2000);add(0,rg,.05);rg=wasser(z['geheim']-z['licht']);add(z['licht'],rg,.03)
for j in range(4):add(z['code']+.1+j*.28,klick(),.45)
for j in range(3):add(z['wisch']+j*.22,wusch(.18),.3)
add(z['suchen'],falsch(),.25);add(z['licht']+.02,klick(),.8);add(z['licht']+.08,ding(1568),.2);add(z['geheim']+.15,ding(1175),.16);add(z['geheim']+.35,ding(1760),.14)
add(z['nie'],bumm(60),.5);add(z['innen']+.3,falsch(),.3);add(z['sensor']+.6,plopp(),.4);add(z['acht']+.35,ding(1318),.15)
for q in('m1','m2','m3','m4'):add(z[q]+.25,klick(),.7);add(z[q]+.25,plopp(),.25)
add(z['blitz']+.66,ding(1568),.16);add(z['foto']+.75,klick(),.9);add(z['foto']+.82,klick(),.7)
t=z['meet'];j=0
while t<z['warn']-.1:add(t,ding([1318,1568,1760,1568][j%4])[:int(.14*sr)],.14);t+=.15;j+=1
add(z['meet2'],bumm(60),.5);add(z['fall']+.5,bumm(80),1.0);add(z['fall']+.52,klick(),.8);add(z['fall']+.78,ding(1976),.15);add(z['pein'],falsch(),.35);add(z['sicher']+.1,ding(1568),.18)
add(z['nix']+1.1,grille(),.07);add(z['pixel'],plopp(),.4);add(z['pixel2']+.1,ding(1318),.14);add(z['tor2']+.3,grille(),.07);add(z['tor2']+.8,grille(),.07);add(z['folge']+.12,plopp(),.6);add(z['folge']+.3,ding(1976),.14);add(z['ende'],falsch(),.2)
M=np.zeros(len(G['o']));bt=60/118;ak=[[52,55,59,64],[48,55,60,64],[55,59,62,67],[50,57,62,66]];hz=lambda q:440*2**((q-69)/12);t=0;i=0
while t<n:
    c=ak[(i//8)%4]
    for f,g in([(hz(c[[0,2,3,2,1,3,2,3][i%8]]+12),.10)])+([(hz(c[0]-12),.26)] if i%8 in(0,3,6) else []):
        y=zupf(f,.4);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*g
    t+=bt/2;i+=1
fertig(M*.75)
