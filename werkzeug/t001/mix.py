import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('t001');N=len(G['o']);n=N/sr;m=np.zeros(N)
# ruhiger Takt, andere Harmonien als beim Bitcoin-Clip
hz=lambda k:440*2**((k-69)/12);ch=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];bt=60/96;t=0;k=0
def ad(t,x,g):
    i=int(t*sr)
    if i<N:x=x[:N-i];m[i:i+len(x)]+=x*g
while t<n:
    c=ch[(k//8)%4]
    if k%8 in(0,3,5,6):ad(t,zupf(hz(c[[0,1,2,3,1,2,3,2][k%8]]+12)),.2)
    if k%8==0:[ad(t,zupf(hz(x),1.6),.09) for x in c]
    if k%8 in(0,4,5):ad(t,zupf(hz(c[0]-12),.7),.36)
    if k%2:ad(t,rausch(.04,6000,12000)*np.exp(-np.arange(int(.04*sr))/300),.05)
    k+=1;t+=bt/2
tap=lambda:bumm(140)*.7+(lambda x:np.pad(x,(0,len(T(.3))-len(x))))(klick())*.6
ps=lambda s:min(x['a'] for x in D if x['sc']==s)-.2
for s in range(1,10):add(ps(s)-.1,wusch(.35),.3)
add(.45,wusch(.4),.3);add(1.2,plopp(),.4);add(A[1]+1,plopp(),.35)
u=ps(1);[add(u+x,tap(),.8) for x in(.45,.85)];add(u+1.55,klick(),1);add(u+1.6,ding(1568),.15)
b=A[3]-.05;[add(b+x,tap(),.8) for x in(.25,.55,.85)];add(b+1.0,rausch(.12,1500,9000)*huelle(.12),.8)
c=A[4]-.05;add(c+.5,klick(),1);add(c+.55,ding(),.12)
add(ps(2)+.7,falsch(),.3);x=A[6]-.05
while x<E[6]:add(x,tap(),.5);x+=.8
for q in(.55,1.9):add(A[7]-.05+q,plopp(),.4);add(A[7]+.35+q,ding(1760),.12)
for q in(ps(3)+1.6,A[9]+.9,A[9]+1.85,A[10]+.7):add(q,klick(),.9);add(q,plopp(),.3)
for q in(.55,1.25,2.05):add(A[13]+q,plopp(),.35)
for q in(.3,.9,1.6):add(ps(5)+q,plopp(),.3)
v=A[15]+1.85;[add(v+x,tap(),.6) for x in(.25,.5)];add(v+.65,wusch(.45),.5);add(v+1.15,ding(1976),.18)
add(ps(6)+1.5,falsch(),.3);b=A[17]-.05;add(b+.86,bumm(),.9);add(b+1.09,bumm(110),.6);[add(b+1.75+i*.5,(lambda t:np.sin(2*np.pi*440*t)*np.minimum(1,(.3-t)/.03))(T(.3)),.1) for i in range(4)]
add(A[18]+.45,falsch(),.2);add(A[18]+.6,ding(1568),.16)
u=ps(7);[add(u+x,bumm(60),.45) for x in(.5,.75,1.3,1.55)];add(u+2.35,wusch(.4),.4);[add(u+x,tap(),.7) for x in(3.0,3.2)];add(u+3.3,ding(1568),.18)
u=ps(8);[add(u+x,tap(),.7) for x in(1.9,2.2)];[add(A[21]-.05+x,plopp(),.35) for x in(2.2,2.9,3.7,4.3)]
[add(ps(9)+.15+i*.12,plopp(),.2) for i in range(6)]
fertig(m*.5)
