# Mamas Stimme seit 2.1.2027 (Dustin: kein Akzent): CSS10 Deutsch, Muttersprachlerin, gratis. Modell: vits-coqui-de-css10
import os,numpy as np,sherpa_onnx as so
from math import gcd
from scipy.signal import resample_poly
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'vits-coqui-de-css10/') if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vits-coqui-de-css10')) else 'vits-coqui-de-css10/'
_t=None
def say(x,sp=1.0):
    global _t;x=x.replace('Schnulli!','Schnulli,')
    if _t is None:_t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=d+'model.onnx',tokens=d+'tokens.txt'),num_threads=2)))
    a=_t.generate(x,sid=0,speed=sp);r=a.sample_rate;g=gcd(44100,r);return resample_poly(np.array(a.samples),44100//g,r//g)
