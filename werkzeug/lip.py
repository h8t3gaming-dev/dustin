# voice.wav -> lip.json (Mundöffnung o und Breite w pro Bild, 30 fps)
import soundfile as sf,numpy as np,json
from scipy.signal import butter,sosfiltfilt
a,sr=sf.read('voice.wav');n=int(len(a)/sr*30)+1;h=sr//30
hi=sosfiltfilt(butter(2,1800,'high',fs=sr,output='sos'),a);lo=sosfiltfilt(butter(2,900,'low',fs=sr,output='sos'),a)
f=lambda x:np.array([np.sqrt(np.mean(x[max(0,i*h-h//2):i*h+h]**2)+1e-12) for i in range(n)])
e=f(a);e=np.clip(e/np.percentile(e,93),0,1.15);b=f(hi)/(f(lo)+f(hi));e=np.where(e<.06,0,e)
sm=lambda x:np.convolve(x,[.2,.6,.2],'same');json.dump(dict(o=sm(e).round(3).tolist(),w=sm(b).round(3).tolist()),open('lip.json','w'))
