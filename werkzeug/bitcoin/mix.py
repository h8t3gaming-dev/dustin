import numpy as np,soundfile as sf,json
from scipy.signal import resample_poly,butter,sosfilt
v,s0=sf.read('voice.wav');sr=44100;v=resample_poly(v,2,1);N=len(v);T=json.load(open('t.json'));r=np.random.default_rng(2);m=np.zeros(N);fx=np.zeros(N)
def add(b,t,x,g):
    i=int(t*sr)
    if 0<=i<N:x=x[:N-i];b[i:i+len(x)]+=x*g
def pl(f,d=.5):t=np.arange(int(d*sr))/sr;return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*16))*np.exp(-t*6.5)*np.minimum(1,t/.004)
bt=60/104;ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]];hz=lambda n:440*2**((n-69)/12);k=0;t=0
while t<N/sr:
    c=ch[(k//8)%4]
    add(m,t,pl(hz(c[[0,2,1,3,2,1,3,2][k%8]]+12)),.22)
    if k%8 in(0,3,6):add(m,t,pl(hz(c[0]-12),.8),.4)
    if k%2:x=r.standard_normal(1500)*np.exp(-np.arange(1500)/250);add(m,t,sosfilt(butter(2,6000,'high',fs=sr,output='sos'),x),.03)
    k+=1;t+=bt/2
def whoosh():n=int(.35*sr);return sosfilt(butter(2,[500,3500],'band',fs=sr,output='sos'),r.standard_normal(n))*np.sin(np.pi*np.arange(n)/n)**2
def pop():t=np.arange(int(.12*sr))/sr;return np.sin(2*np.pi*(420*t+1500*t*t))*np.exp(-t*30)
def ding():return pl(1318,.9)+.6*pl(1976,.9)
def bad():t=np.arange(int(.35*sr))/sr;return np.sign(np.sin(2*np.pi*130*t))*.4*np.exp(-t*8)
S=[[x for x in T if x['sc']==i] for i in range(10)]
for q in S[1:]:add(fx,q[0]['a']-.3,whoosh(),.45)
for q in S:
    for x in q[1:]:add(fx,x['a']-.03,pop(),.28)
add(fx,S[0][1]['a']+.4,bad(),.35);add(fx,S[3][0]['a']+1.6,ding(),.14);add(fx,S[3][1]['a']+1.0,ding(),.14);add(fx,S[4][0]['a']+1.35,pop(),.7);add(fx,S[5][2]['a']+.9,ding(),.22);add(fx,S[7][0]['a']+1.4,bad(),.4);add(fx,S[7][2]['a'],bad(),.35);add(fx,S[8][0]['a']+.6,ding(),.2)
env=np.convolve(abs(v)[::100],np.ones(90)/90,'same');env=np.clip(np.repeat(env,100)[:N]/.05,0,1);env=np.pad(env,(0,N-len(env)))
m*=.55*(1-.5*env);m[-int(1.2*sr):]*=np.linspace(1,0,int(1.2*sr))
o=v/abs(v).max()*.85+m*.5+fx*.6;sf.write('mix.wav',np.tanh(o),sr)
