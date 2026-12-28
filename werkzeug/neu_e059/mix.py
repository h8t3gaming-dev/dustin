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
FA=['los','race1','race2','wolle','race3']
ton('e059',{'kalt':'bumm','worte':'tief','nadeln':'klick@.05 klick@.15 klick@.25 klick@.35 klick@.45 klick@.55','schnee':'wusch@.3','weich':'bumm','los':'knall hup@.6','race1':'wusch@.3 wusch@.8','opa':'leicht','opaschrei':'bumm','race2':'wusch@.4 hup@.9','wolle':'falsch@.2','schaf':'plopp','schnapp':'klick@.05 klick@.12 klick@.19 wusch@.1','maeh':'plopp','polizei':'klingel falsch','schal':'plopp','warmpol':'hell','race3':'knall wusch@.7','krach':'knall@0 metall@.1 glas@.2 knall@.3 klopf@.6','arme':'bumm','strick':'klick@.05 klick@.15 klick@.25 klick@.35 klick@.45 klick@.55 klick@.65 klick@.75 klick@.85 klick@.95 plopp@1.15','warm':'tief','still':'grille@.1 grille@.4','warm2':'bumm knall','venti':'tief','puste':'wusch@0 wusch@.2 wusch@.4 wusch@.6'},FA+['kalt','weich','krach','still','warm2','schnapp','puste'],112,[[45,48,52,57],[41,45,48,53],[43,47,50,55],[40,44,47,52]])
y,_=sf.read('e059/mix.wav');v=G['v'];b=techno('e059',FA);e=np.convolve(abs(v)[::100],np.ones(60)/60,'same');e=np.pad(np.repeat(np.clip(e/.05,0,1),100),(0,sr))[:len(v)]
sf.write('e059/mix.wav',np.tanh((y+b[:len(y)]*(1-.62*e[:len(y)]))*.92),sr)
