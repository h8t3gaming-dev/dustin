import sys;sys.path.insert(0,'.')
from filmton import *
import ton as TN
# eigener Techno, 150 bpm, nur in den Fahrszenen
def techno(o,szenen,bpm=150,g=.5):
    S,z=schnitte(o);n=len(G['o']);X=np.zeros(n);st=60/bpm;rng=np.random.default_rng(3)
    def kick():
        t=T(.28);return np.tanh(2.2*np.sin(2*np.pi*(48*t+7*(1-np.exp(-t*34))))*np.exp(-t*9))
    def hat():return rausch(.05,7000,14000)*np.exp(-T(.05)*70)
    def clap():return rausch(.14,1200,5000)*np.exp(-T(.14)*28)
    def saw(f,d):
        t=T(d);p=(f*t)%1;y=2*p-1+.6*(2*((f*1.007*t)%1)-1);c=700+2600*np.exp(-t*16);return sosfilt(butter(2,min(c[0],9000),'low',fs=sr,output='sos'),y)*np.exp(-t*7)
    mel=[45,45,57,45,48,45,60,52, 45,45,57,45,43,45,55,57];K,H,Cl=kick(),hat(),clap()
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
FA=['los','race1','sechs','race2','blitz','race3']
ton('e055',{'anruf':'','hunger':'bumm handy@.0','worte':'tief','brille':'ding@.33','packt':'metall@.1','turm':'metall@.05 klopf@.15 ding@.4','navi':'plopp','vier':'bumm','los':'knall hup@.6','race1':'wusch@.3 wusch@.8','opa':'leicht','opaschrei':'bumm','race2':'wusch@.4 hup@.9','blitz':'klick@.37 hell@.4','foto':'plopp','polizei':'klingel falsch','duenn':'plopp','rouladen':'kasse','race3':'knall wusch@.7','krach':'knall@0 metall@.1 glas@.2 knall@.3 klopf@.6','iss':'bumm','essen':'plopp@.1 plopp@.35 plopp@.6 plopp@.85 plopp@1.1 plopp@1.3','satt':'tief','still':'grille@.1 grille@.4','satt2':'bumm knall','duerfen':'tief','folge':'hup@.1'},[n for n in FA]+['hunger','vier','krach','still','satt2'],112,[[45,48,52,57],[41,45,48,53],[43,47,50,55],[40,44,47,52]])
y,_=sf.read('e055/mix.wav');v=G['v'];b=techno('e055',FA);e=np.convolve(abs(v)[::100],np.ones(60)/60,'same');e=np.pad(np.repeat(np.clip(e/.05,0,1),100),(0,sr))[:len(v)]
sf.write('e055/mix.wav',np.tanh((y+b[:len(y)]*(1-.62*e[:len(y)]))*.92),sr)
