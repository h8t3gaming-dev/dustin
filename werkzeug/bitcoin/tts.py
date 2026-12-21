import soundfile as sf,numpy as np,json
d='v/vits-piper-de_DE-thorsten-high/'
from piper import PiperVoice,SynthesisConfig
V=PiperVoice.load(d+'de_DE-thorsten-high.onnx',config_path=d+'de_DE-thorsten-high.onnx.json');C=SynthesisConfig(length_scale=1.0,noise_scale=.6,noise_w_scale=.7)
sr=V.config.sample_rate
def say(x):return np.concatenate([c.audio_float_array for c in V.synthesize(x,syn_config=C)])
# (Szene, Untertitel, Aussprache)
S=[(0,"Du schickst Geld ans andere Ende der Welt."),(0,"Ganz ohne Bank."),(0,"Wie soll das gehen?"),
(1,"Das ist Mia. Sie will Tom Bitcoin schicken.","Das ist Mia. Sie will Tom Bittkeun schicken."),(1,"Dafür unterschreibt sie mit ihrem geheimen Schlüssel."),(1,"Den hat nur sie."),
(2,"Jetzt geht die Zahlung an tausende Computer weltweit."),(2,"Jeder davon führt dasselbe Kassenbuch."),
(3,"Sie prüfen: Hat Mia das Geld wirklich?"),(3,"Oder hat sie es schon ausgegeben?"),
(4,"Passt alles, kommt die Zahlung in einen Block."),
(5,"Jetzt startet ein Rennen."),(5,"Miner suchen eine extrem seltene Zahl.","Mainer suchen eine extrem seltene Zahl."),(5,"Wer sie zuerst findet, hängt den Block an und wird mit Bitcoin belohnt."),(5,"Das dauert im Schnitt zehn Minuten."),
(6,"Jeder Block trägt den Fingerabdruck vom Block davor."),(6,"Das ist die Blockchain.","Das ist die Block-Tschäin."),
(7,"Ändert jemand heimlich eine alte Zahlung, passt der Fingerabdruck nicht mehr."),(7,"Dann müsste er alle Blöcke danach auch neu berechnen."),(7,"Und alle merken es."),
(8,"Bei Tom ist das Geld angekommen."),(8,"Keine Bank, kein Chef."),(8,"Nur ein Kassenbuch, auf das alle gemeinsam aufpassen."),(8,"So läuft das seit 2009.","So läuft das seit zweitausendneun."),
(9,"Würdest du dem vertrauen?")]
o=[];pos=int(.15*sr);o.append(np.zeros(pos));T=[];last=0
for s in S:
    if s[0]!=last:g=int(.42*sr);o.append(np.zeros(g));pos+=g;last=s[0]
    a=say(s[-1]);k=np.where(abs(a)>.012)[0];a=a[max(0,k[0]-300):k[-1]+900]
    T.append(dict(sc=s[0],txt=s[1],a=pos/sr,b=(pos+len(a))/sr));o.append(a);g=int(.2*sr);o.append(np.zeros(g));pos+=len(a)+g
o=np.concatenate(o+[np.zeros(int(1.6*sr))]);sf.write('voice.wav',o,sr);json.dump(T,open('t.json','w'),ensure_ascii=False)
for x in T:print(x)
print(len(o)/sr)
