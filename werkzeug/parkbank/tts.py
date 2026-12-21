import glob,json,numpy as np,soundfile as sf
from piper import PiperVoice,SynthesisConfig
f=glob.glob('vits*/*.onnx')[0];V=PiperVoice.load(f,config_path=f+'.json');M=V.config.speaker_id_map;sr=V.config.sample_rate
S=[("Hört mal zu, Leute!","angry",.95),("45.000 Euro für eine Parkbank klingen erstmal viel.","angry",.98,"Fünfundvierzigtausend Euro für eine Parkbank, klingen erstmal viel."),("Aber die ist aerodynamisch gegen den Ostwind gedreht!","angry",1.0,"Aber die ist aero-dynamisch, gegen den Ostwind gedreht!"),
("Wir haben drei Gutachter, zwei Umweltprüfungen und einen Stuhlkreis gebraucht,","angry",.98),("um den perfekten Neigungswinkel zu berechnen.","angry",1.0),
("Klar kann man da nicht drauf sitzen.","neutral",1.0),("Die steht ja schräg.","neutral",1.05),("Aber hey!","angry",1.0),("Das Fördergeld musste bis Freitag weg!","angry",1.0)]
gap=[.35,.45,.55,.12,.5,.35,.6,.15,0]
o=[np.zeros(int(.35*sr))];p=len(o[0]);T=[]
for s,g in zip(S,gap):
    a=np.concatenate([c.audio_float_array for c in V.synthesize(s[3] if len(s)>3 else s[0],syn_config=SynthesisConfig(speaker_id=M[s[1]],length_scale=s[2],noise_scale=.7,noise_w_scale=.8))]);k=np.where(abs(a)>.012)[0];a=a[max(0,k[0]-300):k[-1]+1200];a=a/abs(a).max()*.85
    T.append(dict(txt=s[0],a=p/sr,b=(p+len(a))/sr));z=np.zeros(int(g*sr));o+=[a,z];p+=len(a)+len(z)
o=np.concatenate(o+[np.zeros(int(3.2*sr))]);sf.write('voice.wav',o,sr);json.dump(T,open('t.json','w'),ensure_ascii=False)
for x in T:print(x)
print(len(o)/sr,sr)
