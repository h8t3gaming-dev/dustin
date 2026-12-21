# Frauenstimme: python3 frau.py "Text" datei.wav   (Supertonic 3, 44100 Hz)
import sys,sherpa_onnx as so,numpy as np,soundfile as sf
d='sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
STIMME=0   # von Dustin gewählt: Frau Nummer 1 der Hörprobe, nicht ändern
c=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin')
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=c,num_threads=2)));sr=t.sample_rate
def say(s,k=STIMME,sp=1.2):
    g=so.GenerationConfig();g.sid=k;g.speed=sp;g.num_steps=16;g.extra={"lang":"de"};return np.array(t.generate(s,g).samples)
if __name__=='__main__':sf.write(sys.argv[2],say(sys.argv[1]),sr)
