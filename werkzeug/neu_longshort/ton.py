import sys,json,subprocess,numpy as np,soundfile as sf;sys.path.insert(0,'.')
import lang
from lang import sprich,C
C.length_scale=1.02;sr=44100
M='[[mˈaːdʒɪn]]'
Z=[('An der Börse kannst du auch Geld verdienen, wenn der Kurs fällt. Das nennt man Short.','An der Börse kannst du auch Geld verdienen, wenn der Kurs fällt. Das nennt man Schort.'),
('Das Gegenteil heißt Long. Hier kommt der Unterschied.',0),
('Long ist einfach. Du kaufst etwas und hoffst, dass der Preis steigt.',0),
('Mia kauft eine Aktie für 100 Euro. Später steht sie bei 120. Mia verkauft und hat 20 Euro verdient.','Mia kauft eine Aktie für hundert Euro. Später steht sie bei hundertzwanzig. Mia verkauft und hat zwanzig Euro verdient.'),
('Fällt die Aktie auf 80 Euro, macht sie 20 Euro Verlust.','Fällt die Aktie auf achtzig Euro, macht sie zwanzig Euro Verlust.'),
('Short ist genau andersrum. Erst verkaufen, dann zurückkaufen.','Schort ist genau andersrum. Erst verkaufen, dann zurückkaufen.'),
('Aber wie verkauft man etwas, das einem gar nicht gehört? Man leiht es sich.',0),
('Tom leiht sich meine Konsole. Und verkauft sie sofort für 100 Euro.','Tom leiht sich meine Konsole. Und verkauft sie sofort für hundert Euro.'),
('Eine Woche später kostet die gleiche Konsole nur noch 80. Tom kauft sie und gibt sie mir zurück.','Eine Woche später kostet die gleiche Konsole nur noch achtzig. Tom kauft sie und gibt sie mir zurück.'),
('20 Euro bleiben bei ihm. So funktioniert Short auch mit Aktien.','Zwanzig Euro bleiben bei ihm. So funktioniert Schort auch mit Aktien.'),
('Steigt der Preis aber auf 150, muss Tom sie teurer zurückkaufen. Dann verliert er 50 Euro.','Steigt der Preis aber auf hundertfünfzig, muss Tom sie teurer zurückkaufen. Dann verliert er fünfzig Euro.'),
('Und jetzt der wichtigste Unterschied. Eine Aktie kann höchstens auf null fallen.',0),
('Bei Long sind also im schlimmsten Fall deine 100 Euro weg. Mehr nicht.','Bei Long sind also im schlimmsten Fall deine hundert Euro weg. Mehr nicht.'),
('Nach oben gibt es aber keine Grenze. Steigt die Aktie auf 500, verliert Tom mit Short 400 Euro.','Nach oben gibt es aber keine Grenze. Steigt die Aktie auf fünfhundert, verliert Tom mit Schort vierhundert Euro.'),
('Müssen dann viele auf einmal zurückkaufen, steigt der Kurs noch schneller. Das nennt man Short Squeeze.','Müssen dann viele auf einmal zurückkaufen, steigt der Kurs noch schneller. Das nennt man Schort Skwies.'),
('Außerdem kostet das Leihen Gebühren, solange die Wette läuft.',0),
('Kurz gesagt: Mit Long setzt du auf steigende Kurse. Mit Short setzt du auf fallende.','Kurz gesagt: Mit Long setzt du auf steigende Kurse. Mit Schort setzt du auf fallende.'),
('Bist du Long oder Short? Schreib es in die Kommentare.','Bist du Long oder Schort? Schreib es in die Kommentare.'),
('Lasst gerne ein Like und ein Follow da.',0)]
A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
for i,(u,a) in enumerate(Z):
    y=sprich(a or u);g=1.5 if i==len(Z)-1 else .24
    D.append(dict(sp='m',sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write('ls1/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open('ls1/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd='ls1',check=True);print('Länge',len(v)/sr,len(Z))
