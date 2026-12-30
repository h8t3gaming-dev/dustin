import sys;sys.path.insert(0,'.')
from filmton import *
import ton as TN
# eigener Techno, 150 bpm, nur in den Fahrszenen
def techno(o,szenen,bpm=155,g=.5):
    S,z=schnitte(o);n=len(G['o']);X=np.zeros(n);st=60/bpm;rng=np.random.default_rng(3)
    def kick():
        t=T(.28);return np.tanh(2.2*np.sin(2*np.pi*(48*t+7*(1-np.exp(-t*34))))*np.exp(-t*9))
    def hat():return rausch(.05,7000,14000)*np.exp(-T(.05)*70)
    def clap():return rausch(.14,1200,5000)*np.exp(-T(.14)*28)
    def saw(f,d):
        t=T(d);p=(f*t)%1;y=2*p-1+.6*(2*((f*1.007*t)%1)-1);c=700+2600*np.exp(-t*16);return sosfilt(butter(2,min(c[0],9000),'low',fs=sr,output='sos'),y)*np.exp(-t*7)
    mel=[43,55,43,58,43,55,62,58, 41,53,41,57,48,60,58,55];K,H,Cl=kick(),hat(),clap()
    L=[t for t,_ in S]+[n/sr];N=[b for _,b in S];B=np.zeros(n)
    i=0;t0=z[szenen[0]]
    while t0+i*st/4<n/sr:
        t=t0+i*st/4;a=int(t*sr)
        def ein(y,v):
            e=min(n,a+len(y));B[a:e]+=y[:e-a]*v
        if i%4==0:ein(K,.95)
        if i%4==2:ein(H,.5)
        if i%2==1:ein(H,.18)
        if i%8==4:ein(Cl,.35)
        if i%4!=0:ein(saw(440*2**((33-69)/12)*1.0,st/4*.95),.30)
        ein(saw(440*2**((mel[i%16]+12-69)/12),.22),.17);i+=1
    M=np.zeros(n)
    for q in szenen:
        k=N.index(q);a,b=int(L[k]*sr),int(L[k+1]*sr);M[a:b]=1
    w=int(.02*sr);M=np.convolve(M,np.ones(w)/w,'same')
    return B*M*g
FA=['drop1','drop1b','drop2','drop2b','polizei','kind','knick','drop3','drop3b','drei','drop4','folge','ende']
LEISE=['polizei','kind','knick','drei','folge','ende']
ton('e066',{'muede':'leicht','was':'bumm','silv':'plopp','haette':'tief','musik':'klopf@.05 klopf@.6','zimmer':'klick@.9','drop1':'knall','opa':'leicht','laechelt':'hell','nachbar':'klopf@.05 klopf@.6 klopf@1.1','takt':'klopf@.05 klopf@.55','drop2':'knall','polizei':'klingel','knick':'plopp@.1 plopp@.3','drop3':'knall','drei':'klick@.05 klick@.45 klick@.8','feuer':'knall@0 wusch@.1 knall@.25 klick@.3 knall@.5 klick@.6 knall@.7 knall@.9','sechs':'tief','fast':'grille@.05 grille@.3','baecker':'plopp','feiertag':'leicht','feier':'bumm knall','drop4':'knall'},FA+['was','feuer','sechs','fast','feier'],112,[[45,48,52,57],[41,45,48,53],[43,47,50,55],[40,44,47,52]])
y,_=sf.read('e066/mix.wav');v=G['v'];b=techno('e066',FA);S,z=schnitte('e066');N=[q for _,q in S];L=[t for t,_ in S]+[len(b)/sr]
for q in LEISE:i=N.index(q);b[int(L[i]*sr):int(L[i+1]*sr)]*=.55
e=np.convolve(abs(v)[::100],np.ones(60)/60,'same');e=np.pad(np.repeat(np.clip(e/.05,0,1),100),(0,sr))[:len(v)]
sf.write('e066/mix.wav',np.tanh((y+b[:len(y)]*(1-.62*e[:len(y)]))*.92),sr)
