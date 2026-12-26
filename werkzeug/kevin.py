# Kevins feste Stimme (Dustin, 26.12.2026 13:35): kevin("Text") -> 44100 Hz. Kostet nichts. Test: python3 kevin.py "Text" datei.wav
# Modell holen (liegt auf GitHub): curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten_emotional-medium.tar.bz2 | tar xj
import sys,glob,numpy as np,soundfile as sf
from piper import PiperVoice,SynthesisConfig
from scipy.signal import resample_poly
V=PiperVoice.load(glob.glob('**/de_DE-thorsten_emotional-medium.onnx',recursive=True)[0]);H=1.09   # Sprecher 0 = amused, 9 % höher
def kevin(x,tempo=1.0):
    y=np.concatenate([q.audio_float_array for q in V.synthesize(x.replace('Kevin','Kewwin'),syn_config=SynthesisConfig(speaker_id=0,length_scale=tempo*H,noise_scale=.7,noise_w_scale=.8))])
    return resample_poly(y,int(round(44100/V.config.sample_rate*1000/H)),1000)
if __name__=='__main__':sf.write(sys.argv[2],kevin(sys.argv[1]),44100)
