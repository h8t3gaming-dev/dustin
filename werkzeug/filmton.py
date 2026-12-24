# from filmton import *; ton('e021',{'szene':'bumm klirr …'},stille=['szene'],bpm=..)
from ton import *
k=lambda f:ding(f)[:int(.5*sr)]
def glas():return sum((np.sin(2*np.pi*f*T(.7))*np.exp(-T(.7)*(9+i*3)) for i,f in enumerate((2217,3140,4186,5274))))*.35+rausch(.7,3000,9000)*np.exp(-T(.7)*14)*1.2
def platsch():
    w=wasser(.8);return w*np.minimum(1,np.arange(len(w))/500)*np.exp(-T(.8)*4)*1.4
def bohr(d=.9):
    t=T(d);f=95+20*np.sin(2*np.pi*3*t);p=2*np.pi*np.cumsum(f)/sr
    return (np.sign(np.sin(p))*.5+np.sign(np.sin(p*2.01))*.25+.5*rausch(d,600,3500))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)
def klingel():
    g=lambda f:(np.sin(2*np.pi*f*T(1.0))+.4*np.sin(4*np.pi*f*T(1.0)))*np.exp(-T(1.0)*3.4)
    y=np.zeros(int(1.5*sr));a=g(659);y[:len(a)]+=a;b=g(523);i=int(.4*sr);y[i:i+len(b)]+=b;return y
def handy():
    y=np.zeros(int(1.0*sr))
    for j,f in enumerate((1318,1568,1318,1568,1760,1568)):
        a=piep(f,.12);i=int(j*.14*sr);y[i:i+len(a)]+=a
    return y
def schritte(n=6,d=.1):
    y=np.zeros(int((n*d+.4)*sr))
    for j in range(n):a=bumm(160);i=int(j*d*sr);y[i:i+len(a)]+=a
    return y
P=dict(bumm=(lambda:bumm(50),.7),tief=(lambda:bumm(38),1.0),leicht=(lambda:bumm(62),.35),plopp=(plopp,.4),ding=(lambda:k(1318),.1),hell=(lambda:k(1760),.13),falsch=(falsch,.09),klick=(klick,1.0),wusch=(lambda:wusch(.4),.8),glas=(glas,.8),platsch=(platsch,.7),bohr=(bohr,.32),klingel=(klingel,.28),handy=(handy,.25),lauf=(schritte,.35),klopf=(lambda:schritte(3,.17),.9),grille=(grille,.09),kasse=(lambda:np.concatenate([klick()*8,k(1760)]),.13),hup=(lambda:hupe(.25),.3),metall=(lambda:(np.sin(2*np.pi*410*T(.8))+np.sin(2*np.pi*1130*T(.8))*.6+np.sin(2*np.pi*2210*T(.8))*.4)*np.exp(-T(.8)*7),.35),knall=(lambda:bumm(42),1.4))
def ton(o,W,stille=(),bpm=112,ak=None,mu=None,gain=.68):
    D,A,E=laden(o);S,z=schnitte(o);L=[t for t,_ in S]+[len(G['o'])/sr]
    for t,_ in S[1:]:add(t-.1,wusch(.2),.06)
    for n,x in W.items():
        for w in x.split():
            w,_,d=w.partition('@');f,g=P[w];add(z[n]+(float(d) if d else .02),f(),g)
    if 'folge' in z:add(z['folge']+.12,plopp(),.5)
    M=musik(bpm,ak or [[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],mu or [0,2,None,1,None,3,2,None],bass=(0,3,6),klang=marimba)
    N=[n for _,n in S]
    for n in stille:i=N.index(n);M[int(L[i]*sr):int(L[i+1]*sr)]=0
    fertig(M*gain)
