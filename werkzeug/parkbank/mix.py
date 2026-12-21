import numpy as np,soundfile as sf,json,subprocess
from scipy.signal import butter,sosfilt
subprocess.run('ffmpeg -y -loglevel error -i voice.wav -af "rubberband=pitch=1.1" -ar 44100 -ac 1 v2.wav || ffmpeg -y -loglevel error -i voice.wav -ar 44100 -ac 1 v2.wav',shell=True)
v,sr=sf.read('v2.wav');N=int(30.35*sr);v=np.pad(v,(0,max(0,N-len(v))))[:N];D=json.load(open('t.json'));Q=[x['a'] for x in D];E=[x['b'] for x in D];r=np.random.default_rng(1);o=np.zeros(N)
flt=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x);T=lambda d:np.arange(int(d*sr))/sr
def add(t,x,g):
    i=int(t*sr)
    if 0<=i<N:x=x[:N-i];o[i:i+len(x)]+=x*g
thud=lambda:(lambda t:np.sin(2*np.pi*(85*t+4*(1-np.exp(-t*40))))*np.exp(-t*16)+.3*r.standard_normal(len(t))*np.exp(-t*60))(T(.3))
pop=lambda:(lambda t:np.sin(2*np.pi*(500*t+1800*t*t))*np.exp(-t*30))(T(.12));wh=lambda d=.3:flt(r.standard_normal(int(d*sr)),600,4000)*np.sin(np.pi*np.arange(int(d*sr))/int(d*sr))**2
wind=lambda d:flt(r.standard_normal(int(d*sr)),250,1100)*np.sin(np.pi*np.arange(int(d*sr))/int(d*sr))**.7
ding=lambda f=1318:(lambda t:(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.exp(-t*6))(T(.8));click=lambda:flt(r.standard_normal(int(.05*sr)),2000,8000)*np.exp(-np.arange(int(.05*sr))/400)
room=flt(r.standard_normal(N),120,500);o+=room*.012
for t in[Q[0]+.05,Q[2]+.12,Q[2]+.9,Q[7]+.1,Q[8]+.25,Q[8]+1.35]:add(t,thud(),.6)
cuts=[Q[1]+1.45,Q[2]-.1,Q[2]+1.55,Q[3]-.15,Q[4]-.05,Q[5]-.25,Q[6]-.12]
for t in cuts:add(t-.12,wh(),.3)
add(Q[1]+2.2,ding(1568),.12);add(Q[1]+2.3,ding(2093),.12);add(Q[2]+1.6,wind(2.4),.7)
for a in(.75,2,3.75):add(Q[3]+a,pop(),.4);add(Q[3]+a+.05,thud(),.25)
add(Q[4]+.3,(lambda t:np.sin(2*np.pi*(300*t+350*t*t)))(T(.9)),.07);add(Q[4]+1.2,ding(),.12)
s=Q[5]-.25;add(s+.5,pop(),.5);t=T(1.1);add(s+1.0,np.sin(2*np.pi*(1100*t-380*t*t))*np.minimum(1,t/.05)*np.exp(-t*.6),.13);add(s+2.15,thud(),.7)
for i in range(16):add(r.uniform(0,Q[1]+1.2) if i<6 else E[8]+.2+r.uniform(0,2),click(),.25)
for k in range(5):add(E[8]+.55+k*.2,(lambda t:np.sin(2*np.pi*4200*t)*np.exp(-t*70)*(1+np.sin(2*np.pi*60*t)))(T(.1)),.05)
add(E[8]+1.3,pop(),.4)
sf.write('mix.wav',np.tanh(v/abs(v).max()*.9+o*.8),sr)
