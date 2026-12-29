import sys,json,subprocess,numpy as np,soundfile as sf;sys.path.insert(0,'.')
import lang
from lang import sprich,C
C.length_scale=1.02;sr=44100
M='[[mˈaːdʒɪn]]'
Z=[('Mit 100 Euro kannst du an der Börse 2.000 Euro bewegen. Das nennt man Hebel.','Mit hundert Euro kannst du an der Börse zweitausend Euro bewegen. Das nennt man Hebel.'),
('In diesem Video erfährst du, wie das geht, was es kostet und warum dabei so viele ihr Geld verlieren.',0),
('Stell dir eine Wippe vor. Mit einer langen Stange hebst du einen Stein, den du sonst nie bewegen könntest.',0),
('An der Börse ist es genauso. Nur hebst du dort keinen Stein, sondern Geld.',0),
('Mia hat 100 Euro. Sie glaubt, dass der DAX steigt.','Mia hat hundert Euro. Sie glaubt, dass der Dax steigt.'),
('Ohne Hebel legt sie 100 Euro an. Steigt der DAX um 1 Prozent, verdient sie 1 Euro.','Ohne Hebel legt sie hundert Euro an. Steigt der Dax um ein Prozent, verdient sie einen Euro.'),
('Mit Hebel 20 zählen ihre 100 Euro wie 2.000. Aus 1 Prozent werden jetzt 20 Euro.','Mit Hebel zwanzig zählen ihre hundert Euro wie zweitausend. Aus einem Prozent werden jetzt zwanzig Euro.'),
('Das sind 20 Prozent Gewinn auf ihr eigenes Geld.','Das sind zwanzig Prozent Gewinn auf ihr eigenes Geld.'),
('Und wo kommen die anderen 1.900 Euro her? Dafür springt rechnerisch der Broker ein.','Und wo kommen die anderen eintausendneunhundert Euro her? Dafür springt rechnerisch der Brohker ein.'),
('Mias 100 Euro sind dabei nur das Pfand. Das nennt man Margin.','Mias hundert Euro sind dabei nur das Pfand. Das nennt man Mardschin.'),
('Den Hebel rechnest du so aus: Wert der Position geteilt durch dein Pfand. 2.000 geteilt durch 100 sind 20.','Den Hebel rechnest du so aus: Wert der Position geteilt durch dein Pfand. Zweitausend geteilt durch hundert sind zwanzig.'),
('Klingt super. Jetzt kommt der Haken.',0),
('Der Hebel wirkt in beide Richtungen. Fällt der DAX um 1 Prozent, verliert Mia 20 Euro.','Der Hebel wirkt in beide Richtungen. Fällt der Dax um ein Prozent, verliert Mia zwanzig Euro.'),
('Bei 5 Prozent minus sind rechnerisch die ganzen 100 Euro weg.','Bei fünf Prozent minus sind rechnerisch die ganzen hundert Euro weg.'),
('So lange wartet der Broker aber nicht. Ist nur noch die Hälfte des Pfands da, muss er in der EU schließen.','So lange wartet der Brohker aber nicht. Ist nur noch die Hälfte des Pfands da, muss er in der E Uh schließen.'),
('Bei Hebel 20 reichen dafür etwa 2,5 Prozent minus, wenn sonst nichts auf dem Konto liegt.','Bei Hebel zwanzig reichen dafür etwa zweieinhalb Prozent minus, wenn sonst nichts auf dem Konto liegt.'),
('Das Gemeine: Danach kann der Kurs wieder steigen. Mia ist trotzdem draußen.',0),
('Ohne Hebel hätte sie einfach warten können.',0),
('Je höher der Hebel, desto weniger Minus hältst du aus. Bei Hebel 5 sind es 20 Prozent, bei Hebel 30 nur noch rund 3.','Je höher der Hebel, desto weniger Minus hältst du aus. Bei Hebel fünf sind es zwanzig Prozent, bei Hebel dreißig nur noch rund drei.'),
('Am bekanntesten sind CFDs. Das sind Wetten auf den Kurs. Die Aktie selbst gehört dir dabei nicht.','Am bekanntesten sind Zeh Eff Dehs. Das sind Wetten auf den Kurs. Die Aktie selbst gehört dir dabei nicht.'),
('Für Privatleute gibt es bei CFDs Obergrenzen: bei großen Währungen 30, beim DAX 20, bei einzelnen Aktien 5 und bei Krypto 2.','Für Privatleute gibt es bei Zeh Eff Dehs Obergrenzen: bei großen Währungen dreißig, beim Dax zwanzig, bei einzelnen Aktien fünf und bei Krypto zwei.'),
('Umsonst ist der Hebel auch nicht. Du zahlst den Spread, also den Unterschied zwischen Kaufpreis und Verkaufspreis.','Umsonst ist der Hebel auch nicht. Du zahlst den Spredd, also den Unterschied zwischen Kaufpreis und Verkaufspreis.'),
('Hältst du über Nacht, kommen meistens Zinsen dazu. Und zwar auf die großen Summen, nicht auf deine 100 Euro.','Hältst du über Nacht, kommen meistens Zinsen dazu. Und zwar auf die großen Summen, nicht auf deine hundert Euro.'),
('Wie oft geht das gut? Laut der EU-Aufsicht verlieren 74 bis 89 Prozent der Kleinanleger mit CFDs Geld.','Wie oft geht das gut? Laut der E Uh Aufsicht verlieren vierundsiebzig bis neunundachtzig Prozent der Kleinanleger mit Zeh Eff Dehs Geld.'),
('Von zehn Leuten gehen also ungefähr acht mit Verlust nach Hause.',0),
('Eine gute Nachricht gibt es: Mehr als dein Konto kannst du bei CFDs als Privatkunde nicht verlieren.','Eine gute Nachricht gibt es: Mehr als dein Konto kannst du bei Zeh Eff Dehs als Privatkunde nicht verlieren.'),
('Die schlechte: Das ganze Konto schon.',0),
('Sei vorsichtig, wenn dir jemand im Internet schnellen Reichtum mit hohem Hebel verspricht. Oft verdient er an dir und nicht an der Börse.',0),
('Fassen wir zusammen. Der Hebel macht aus kleinen Bewegungen große. Beim Gewinn und beim Verlust.',0),
('Nimm nie Geld, das du für Miete oder Essen brauchst.',0),
('Würdest du mit Hebel handeln? Schreib es in die Kommentare.',0),
('Lasst gerne ein Like und ein Follow da. Ganz ohne Hebel.',0)]
A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
for i,(u,a) in enumerate(Z):
    y=sprich(a or u);g=1.5 if i==len(Z)-1 else .24
    D.append(dict(sp='m',sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write('hebel/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open('hebel/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd='hebel',check=True);print('Länge',len(v)/sr,len(Z))
