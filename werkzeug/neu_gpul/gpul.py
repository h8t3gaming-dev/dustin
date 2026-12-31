import re,json,subprocess,difflib,numpy as np,soundfile as sf
import lang
from lang import sprich,C
from fam import hoere
C.length_scale=1.0;sr=44100
Z=[('Diese Grafikkarte sollte mal 2.099 Euro kosten. Heute kostet sie fast 8.000.','Diese Grafikkarte sollte mal zweitausendneunundneunzig Euro kosten. Heute kostet sie fast achttausend.'),
('In diesem Video erfährst du, warum das so ist. Und was man sich über die RTX 6090 erzählt.','In diesem Video erfährst du, warum das so ist. Und was man sich über die R T X sechzig neunzig erzählt.'),
('Das ist die RTX 5090. Sie berechnet die Bilder für deine Spiele. Je stärker die Karte, desto flüssiger läuft es.','Das ist die R T X fünfzig neunzig. Sie berechnet die Bilder für deine Spiele. Je stärker die Karte, desto flüssiger läuft es.'),
('Der Hersteller nennt einen Preis. Das ist aber nur eine Empfehlung. Der Händler darf verlangen, was er will.',0),
('Im Herbst 2025 gab es die Karte für rund 2.500 Euro. Im September 2026 waren es schon 5.200. Und heute fast 8.000.','Im Herbst zweitausendfünfundzwanzig gab es die Karte für rund zweitausendfünfhundert Euro. Im September zweitausendsechsundzwanzig waren es schon fünftausendzweihundert. Und heute fast achttausend.'),
('Einzelne Modelle kosten sogar über 10.000 Euro.','Einzelne Modelle kosten sogar über zehntausend Euro.'),
('Dafür bekommst du auch ein gebrauchtes Auto. Das kann nur keine Spiele.',0),
('Es trifft auch nicht nur die teuerste Karte. Die RTX 5070 Ti sollte 879 Euro kosten. Im Laden sind es rund 1.500.','Es trifft auch nicht nur die teuerste Karte. Die R T X fünfzig siebzig Te Ih sollte achthundertneunundsiebzig Euro kosten. Im Laden sind es rund fünfzehnhundert.'),
('Aber warum? Dafür schauen wir in die Karte rein.',0),
('In der Mitte sitzt ein großer Chip. Und drumherum sitzt der Speicher. Bei der 5090 sind das 32 Gigabyte.','In der Mitte sitzt ein großer Tschipp. Und drumherum sitzt der Speicher. Bei der fünfzig neunzig sind das zweiunddreißig Gigabeit.'),
('Und genau dieser Speicher ist gerade knapp.',0),
('Stell dir eine Bäckerei vor. Sie backt jeden Tag 100 Brötchen für die ganze Straße.','Stell dir eine Bäckerei vor. Sie backt jeden Tag hundert Brötchen für die ganze Straße.'),
('Dann kommt ein Großkunde. Er nimmt 80 Brötchen und zahlt mehr als alle anderen.','Dann kommt ein Großkunde. Er nimmt achtzig Brötchen und zahlt mehr als alle anderen.'),
('Für die ganze Straße bleiben noch 20. Also wird das Brötchen teuer.','Für die ganze Straße bleiben noch zwanzig. Also wird das Brötchen teuer.'),
('Dieser Großkunde ist die KI. Ihre Rechenzentren brauchen riesige Mengen Speicher.','Dieser Großkunde ist die Ka Ih. Ihre Rechenzentren brauchen riesige Mengen Speicher.'),
('Deshalb stellen die Speicherhersteller lieber Speicher für Server her. Für Grafikkarten bleibt weniger übrig.','Deshalb bauen die Hersteller lieber Speicher für Server. Für Grafikkarten bleibt weniger übrig.'),
('Außerdem bekommen die Kartenhersteller laut Berichten 20 bis 30 Prozent weniger Chips.','Außerdem bekommen die Kartenhersteller laut Berichten zwanzig bis dreißig Prozent weniger Tschipps.'),
('Wenige Karten, viele Käufer. Und schon steigt der Preis.',0),
('Wird das bald besser? Die Technikseite 3DCenter rechnet erst 2028 mit Entspannung.','Wird das bald besser? Die Technikseite Drei De Center rechnet erst zweitausendachtundzwanzig mit Entspannung.'),
('Und was ist mit der RTX 6090? Achtung, ab jetzt sind es nur Gerüchte. Bestätigt ist noch nichts.','Und was ist mit der R T X sechzig neunzig? Achtung, ab jetzt sind es nur Gerüchte. Bestätigt ist noch nichts.'),
('Angeblich wird sie schon im Januar gezeigt und im Februar verkauft. Andere sagen: erst 2028.','Angeblich wird sie schon im Januar gezeigt und im Februar verkauft. Andere sagen: erst zweitausendachtundzwanzig.'),
('Sie soll wieder 32 Gigabyte Speicher haben. Und ungefähr ein Drittel schneller sein.','Sie soll wieder zweiunddreißig Gigabeit Speicher haben. Und ungefähr ein Drittel schneller sein.'),
('Beim Preis ist von 2.500 bis 3.000 Dollar die Rede.','Beim Preis ist von zweitausendfünfhundert bis dreitausend Dollar die Rede.'),
('Aber du weißt ja jetzt: Das ist nur die Empfehlung.',0),
('Kommt im Laden der gleiche Aufschlag drauf wie bei der 5090, wären wir bei rund 10.000.','Kommt im Laden der gleiche Aufschlag drauf wie bei der fünfzig neunzig, wären wir bei rund zehntausend.'),
('Kurz gesagt: Speicher ist knapp, die KI kauft ihn weg, und wir zahlen drauf.','Kurz gesagt: Speicher ist knapp, die Ka Ih kauft ihn weg, und wir zahlen drauf.'),
('Was denkt ihr, was wird die RTX 6090 kosten? Schreibt es mir in die Kommentare!','Was denkt ihr, was wird die R T X sechzig neunzig kosten? Schreibt es mir in die Kommentare!'),
('Lasst gerne ein Like und ein Follow da.',0)]
Z[15]=(Z[15][1],0)
k=lambda t:re.sub(r'[^a-zäöüß0-9]','',t.lower())
def best(x,z):
    B=(-1,None,'')
    for _ in range(4):
        y=sprich(x);h=hoere(y);q=max(difflib.SequenceMatcher(None,k(h),k(t)).ratio() for t in z)
        if q>B[0]:B=(q,y,h)
        if q>.98:break
    print(round(B[0],2),z[0][:60],'' if B[0]>.98 else '=> '+B[2],flush=True);return B[1]
A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
for i,(u,a) in enumerate(Z):
    y=best(a or u,[u,a or u]);g=1.5 if i==len(Z)-1 else .26
    D.append(dict(sp='m',sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write('gpul/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open('gpul/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd='gpul',check=True);print('Länge',len(v)/sr,len(Z))
