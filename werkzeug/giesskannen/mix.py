import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('giesskannen');n=len(G['o'])/sr
G['o']+=rausch(n+.1,70,240)[:len(G['o'])]*.03
hK=A[1]+.53*(E[1]-A[1]);hV=A[3]+.42*(E[3]-A[3]);hP=A[5]+.38*(E[5]-A[5]);slab=hP+.55*(E[5]-hP)
blech=lambda f=900:(lambda t:sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(9+4*i))/(i+1) for i,k in enumerate((1,2.76,5.4))))(T(.5))
for i in range(14):add(.03+i*.055,blech(700+60*(i%5)),.06)
for t in[A[0]+1.5,A[1]+.05,hV+.3,A[3]+4.6]:add(t,bumm(),.45)
add(1.75,ding(1568),.14);add(1.85,ding(2093),.12)
for c in[A[1]-.15,hK,A[2]-.12,hV,A[4]-.12,A[5]-.12,hP,A[7]-.15,A[8]-.2,E[8]+.12,E[9]+.15]:add(c-.12,wusch(),.22)
d=E[1]-hK
for j in range(5):add(hK+.02+j*d*.13,rausch(.16,1500,9000)*huelle(.16),.45)
add(hK+.02+5*d*.13,bumm(110),.4)
add(A[2]+1.0,ding(),.14);add(A[3]+.1,bumm(60),.3)
for i in range(16):add(A[3]+.25+i*.1,rausch(.12,2000,7000)*huelle(.12),.16);add(A[3]+.25+i*.11,klick(),.12)
add(A[3]+2.15,falsch(),.3)
for k in range(5):add(hP+.1+k*.09,(lambda t:np.sin(2*np.pi*(3200*t+500*np.sin(40*t)/40))*np.exp(-t*22))(T(.15)),.05)
add(slab-.45,(lambda t:np.sin(2*np.pi*(900*t-700*t*t)))(T(.42)),.1);add(slab,bumm(48),1.3);add(slab,rausch(.5,100,1500)*np.exp(-T(.5)[:int(.5*sr)]*8),.5)
add(A[6]-.3,auto(1.7),.45);add(A[6]+1.4,hupe(.18),.1);add(A[6]+1.7,hupe(.22),.1)
for k in range(6):add(A[7]+k*.5,ding(2093+(k%3)*350),.06)
for k in range(4):add(E[8]+.2+k*.18,grille(),.06)
e=E[9]+.15;add(e+1.05,(lambda t:np.sin(2*np.pi*(1000*t-250*t*t)))(T(1.0))*huelle(1.0,1),.07);add(e+2.1,klick(),.6);add(e+1.95,plopp(),.35)
fertig()
