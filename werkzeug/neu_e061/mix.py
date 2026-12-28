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
FA=['los','race1','ernte','rein','schael','koch','ruehr','race2']
ton('e061',{'fast':'plopp','acker':'tief grille@.5','eile':'bumm','fest':'klick@.3','los':'knall hup@.5','race1':'wusch@.3 wusch@.8','ernte':'metall wusch@.5 plopp@.4 plopp@.8 plopp@1.2 plopp@1.5','rein':'plopp@.02 plopp@.2 plopp@.38 plopp@.56','schael':'wusch@.1 wusch@.5 wusch@.95 wusch@1.4','koch':'plopp@.3 plopp@.6 ding@.7 plopp@1.0','polizei':'klingel','probier':'plopp@.3','kau':'klick@.1 klick@.3 klick@.5','salz':'falsch','weg':'platsch@.4','ups':'bumm','wuerz':'hell','race2':'knall wusch@.5','wart':'klick@.02 klick@.25','rumms':'knall@.14 metall@.16','puenkt':'ding hell@.12','knoedel':'tief','muetze':'plopp','auf':'platsch@.02'},FA+['kau','weg','wart','rumms','auf'],112,[[45,48,52,57],[41,45,48,53],[43,47,50,55],[40,44,47,52]])
y,_=sf.read('e061/mix.wav');v=G['v'];b=techno('e061',FA);e=np.convolve(abs(v)[::100],np.ones(60)/60,'same');e=np.pad(np.repeat(np.clip(e/.05,0,1),100),(0,sr))[:len(v)]
sf.write('e061/mix.wav',np.tanh((y+b[:len(y)]*(1-.75*e[:len(y)]))*.92),sr)
