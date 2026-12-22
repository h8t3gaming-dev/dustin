import sys;sys.path.insert(0,'.')
from ton import *
D,A,E=laden('brunnen');n=len(G['o'])/sr
G['o']+=wasser(n+.1)[:len(G['o'])]*.022
h4=A[4]+.47*(E[4]-A[4]);pas=E[4]+.3
for t in[A[0]+.05,A[0]+1.25,A[2]+.85,A[3]+.25]:add(t,bumm(),.5)
add(.3,ding(1568),.12)
for c in[A[1]-.1,A[2]-.12,A[3]-.08,A[4]-.12,h4,A[5]-.15,A[6]-.15,A[7]-.12,A[8]-.1,A[9]-.12,A[11]-.1]:add(c-.12,wusch(),.22)
d=E[1]-A[1]
for f in(.12,.45,.72):add(A[1]+f*d,falsch(),.22)
add(h4,rausch(pas-h4+.1,60,260),.12);add(pas-.35,auto(1.0),1.0);add(pas,wusch(.4),.8);add(pas+.42,ding(1976),.25)
for t in(A[4]-.2,A[6]+.2,A[9]+.1,6.0):add(t,auto(1.3),.22)
add(A[9]+.75,hupe(.22),.1);add(A[7]+1.3,wasser(4.4)*huelle(4.4,.4),.13)
for k in range(6):add(A[8]+k*.42,wasser(.35)*huelle(.35),.22)
add(E[8]+.25,(lambda t:np.sin(2*np.pi*(900*t+260*np.sin(2*np.pi*3*t)/9))*np.exp(-t*9))(T(.3)),.18)
for k in range(5):add(E[9]+.3+k*.19,grille(),.06)
add(E[11]+.5,plopp(),.3);add(E[11]+.9,auto(1.5),.3);add(E[11]+1.5,hupe(.18),.1);add(E[11]+1.75,hupe(.3),.1)
fertig()
