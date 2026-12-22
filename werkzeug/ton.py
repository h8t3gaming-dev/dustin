# Geräusche-Baukasten: from ton import *; laden('ordner'); add(zeit,klang,lautstärke); fertig()
import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt
sr=44100;r=np.random.default_rng(1);G={}
def laden(o):
    v,s=sf.read(o+'/voice.wav');assert s==sr;G.update(v=v,o=np.zeros(len(v)),d=o);D=json.load(open(o+'/t.json'));return D,[x['a'] for x in D],[x['b'] for x in D]
def add(t,x,g):
    i=int(t*sr);o=G['o']
    if 0<=i<len(o):x=x[:len(o)-i];o[i:i+len(x)]+=x*g
def fertig(musik=None):
    v,o=G['v'],G['o'];x=v/abs(v).max()*.9+o*.8
    if musik is not None:
        e=np.convolve(abs(v)[::100],np.ones(90)/90,'same');e=np.repeat(np.clip(e/.05,0,1),100)[:len(v)];e=np.pad(e,(0,len(v)-len(e)));m=musik[:len(v)]*(1-.5*e);k=int(1.2*sr);m[-k:]*=np.linspace(1,0,k);x+=m
    sf.write(G['d']+'/mix.wav',np.tanh(x),sr)
T=lambda d:np.arange(int(d*sr))/sr
flt=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
rausch=lambda d,a,b:flt(r.standard_normal(int(d*sr)),a,b)
huelle=lambda d,p=2:np.sin(np.pi*np.arange(int(d*sr))/int(d*sr))**p
bumm=lambda f=85:(lambda t:np.sin(2*np.pi*(f*t+4*(1-np.exp(-t*40))))*np.exp(-t*16)+.3*r.standard_normal(len(t))*np.exp(-t*60))(T(.3))
plopp=lambda:(lambda t:np.sin(2*np.pi*(500*t+1800*t*t))*np.exp(-t*30))(T(.12))
wusch=lambda d=.3:rausch(d,600,4000)*huelle(d)
ding=lambda f=1318:(lambda t:(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.exp(-t*6))(T(.8))
klick=lambda:rausch(.05,2000,8000)*np.exp(-np.arange(int(.05*sr))/400)
falsch=lambda:(lambda t:np.sign(np.sin(2*np.pi*130*t))*.4*np.exp(-t*8))(T(.35))
wasser=lambda d:(rausch(d,700,5000)*(.7+.3*np.sin(2*np.pi*.7*T(d)))+.6*rausch(d,250,900))
auto=lambda d=1.2:(rausch(d,90,700)+.35*rausch(d,900,3000))*huelle(d,3)
hupe=lambda d=.35:(lambda t:(np.sign(np.sin(2*np.pi*392*t))+np.sign(np.sin(2*np.pi*494*t)))*.25*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.03))(T(d))
grille=lambda:(lambda t:np.sin(2*np.pi*4200*t)*np.exp(-t*70)*(1+np.sin(2*np.pi*60*t)))(T(.1))
zupf=lambda f,d=.5:(lambda t:(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*6.5)*np.minimum(1,t/.004))(T(d))

def schnitte(o):
    # Liste S aus k.js: gibt [(Zeit, Name)] und {Name: Zeit}
    D=json.load(open(o+'/t.json'));A=[x['a'] for x in D];E=[x['b'] for x in D];at=lambda i,q:A[i]+q*(E[i]-A[i])
    k=open(o+'/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);return S,dict((b,a) for a,b in S)
def musik(bpm,ak,muster,bass=(0,3,6),klang=None,lang=.4,okt=12,g=.10):
    # ak = Liste von 4-Ton-Akkorden (MIDI), muster = 8 Schritte mit Akkordton-Index oder None
    n=len(G['o'])/sr;M=np.zeros(len(G['o']));hz=lambda q:440*2**((q-69)/12);t=0;i=0;kl=klang or zupf
    while t<n:
        c=ak[(i//8)%len(ak)];q=muster[i%8]
        for f,l in([(hz(c[q]+okt),g)] if q is not None else [])+([(hz(c[0]-12),.26)] if i%8 in bass else []):
            y=kl(f,lang) if l==g else zupf(f,.45);a=int(t*sr);y=y[:len(M)-a];M[a:a+len(y)]+=y*l
        t+=30/bpm;i+=1
    return M
marimba=lambda f,d=.35:(lambda t:(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*30))*np.exp(-t*11)*np.minimum(1,t/.002))(T(d))
piep=lambda f=1050,d=.13:(lambda t:np.sin(2*np.pi*f*t)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.01))(T(d))
