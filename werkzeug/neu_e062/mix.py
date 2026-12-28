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
FA=['t1','t2','t3','t4','fertig','los','race1','wald','ruehr','back','sahne','race3']
ton('e062',{'handtasche':'plopp','ei':'falsch','luft':'wusch@.15 wusch@.5 wusch@.9','lahm':'klick@.1 klick@.6 klick@1.1','schneck':'plopp@.2','nicht':'bumm','garage':'metall','t1':'metall@.3 klick@.5 klick@.6','t2':'metall@.3 knall@.5','t3':'metall@.3 klick@.5','t4':'metall@.3 klick@.6 klick@.7','fertig':'hell klick@.75','halt':'plopp','knopf':'klick@.24 tief@.28','los':'knall hup@.5','race1':'wusch@.3 wusch@.8','wald':'wusch@.4 wusch@1.0','ruehr':'plopp platsch@.4','forst':'bumm','boom':'knall knall@.15 wusch@.2 wusch@.5','kahl':'grille@.1 grille@.5','back':'tief ding@1.7 hell@1.75','sahne':'wusch@.2 wusch@.6 plopp@1.2 plopp@1.4 plopp@1.6','race3':'knall wusch@.3 bumm@.95','da':'ding hell@.12','alter':'hell','prall':'leicht','puste':'wusch@0 wusch@.12 wusch@.25 wusch@.4','hut':'platsch@.02 bumm','gute':'plopp'},FA+['leise','boom','kahl','puste','knopf'],112,[[45,48,52,57],[41,45,48,53],[43,47,50,55],[40,44,47,52]])
y,_=sf.read('e062/mix.wav');v=G['v'];b=techno('e062',FA);e=np.convolve(abs(v)[::100],np.ones(60)/60,'same');e=np.pad(np.repeat(np.clip(e/.05,0,1),100),(0,sr))[:len(v)]
sf.write('e062/mix.wav',np.tanh((y+b[:len(y)]*(1-.8*e[:len(y)]))*.92),sr)
