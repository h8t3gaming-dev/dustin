import re,json,subprocess,difflib,numpy as np,soundfile as sf
import lang
from lang import sprich,C
from fam import hoere
C.length_scale=1.0;sr=44100
Z=[('Seit heute ist einiges anders. Manches bringt dir Geld. Und manches kostet dich mehr.',0),
('In zwei Minuten weißt du, was 2027 in deinem Geldbeutel passiert.','In zwei Minuten weißt du, was zweitausendsiebenundzwanzig in deinem Geldbeutel passiert.'),
('Zuerst die gute Nachricht. Der Mindestlohn steigt von 13,90 auf 14,60 Euro pro Stunde.','Zuerst die gute Nachricht. Der Mindestlohn steigt von dreizehn Euro neunzig auf vierzehn Euro sechzig pro Stunde.'),
('Bei 40 Stunden in der Woche sind das rund 120 Euro mehr im Monat. Brutto.','Bei vierzig Stunden in der Woche sind das rund hundertzwanzig Euro mehr im Monat. Brutto.'),
('Im Minijob darfst du jetzt 633 Euro im Monat verdienen. Bisher waren es 603.','Im Mini Job darfst du jetzt sechshundertdreiunddreißig Euro im Monat verdienen. Bisher waren es sechshundertdrei.'),
('Auch die Stromsteuer sinkt. Und zwar von 2,05 Cent auf 0,1 Cent pro Kilowattstunde.','Auch die Stromsteuer sinkt. Und zwar von zwei Komma null fünf Cent auf null Komma eins Cent pro Kilowattstunde.'),
('Zwei Personen mit 2.000 Kilowattstunden sparen so rund 46 Euro im Jahr.','Zwei Personen mit zweitausend Kilowattstunden sparen so rund sechsundvierzig Euro im Jahr.'),
('Aber Vorsicht: Andere Umlagen steigen. Auf deiner Rechnung kommt also vielleicht weniger an.',0),
('Jetzt wird es teurer. Das Deutschlandticket kostet nicht mehr 63, sondern 66,80 Euro im Monat.','Jetzt wird es teurer. Das Deutschland Ticket kostet nicht mehr dreiundsechzig, sondern sechsundsechzig Euro achtzig im Monat.'),
('Ein normaler Brief kostet jetzt 1,15 Euro statt 95 Cent.','Ein normaler Brief kostet jetzt einen Euro fünfzehn statt fünfundneunzig Cent.'),
('Liebesbriefe also bitte kurz halten. Oder gleich eine Sprachnachricht schicken.',0),
('In der Apotheke zahlst du auf Rezept mindestens 7,50 Euro dazu. Bisher waren es 5.','In der Apotheke zahlst du auf Rezept mindestens sieben Euro fünfzig dazu. Bisher waren es fünf.'),
('Im Krankenhaus sind es jetzt 15 Euro am Tag statt 10.','Im Krankenhaus sind es jetzt fünfzehn Euro am Tag statt zehn.'),
('An der Tankstelle kommt ein Deckel. Ab dem 6. Januar gibt es einen Höchstpreis für Benzin und Diesel.','An der Tankstelle kommt ein Deckel. Ab dem sechsten Januar gibt es einen Höchstpreis für Benzin und Diesel.'),
('Billig wird Tanken dadurch aber nicht automatisch. Heute ist es erst mal teurer, weil der Tankrabatt vorbei ist.',0),
('Auch bei der Rente ändert sich was. Neue Riester-Verträge gibt es nicht mehr. Alte laufen weiter.','Auch bei der Rente ändert sich was. Neue Riester Verträge gibt es nicht mehr. Alte laufen weiter.'),
('Dafür kommt ein neues Depot für die Altersvorsorge. Mit Zuschuss vom Staat.',0),
('Und das Kindergeld? Da erzählen gerade viele etwas Falsches.',0),
('Geplant sind 267 Euro statt 259. Aber endgültig beschlossen ist das noch nicht.','Geplant sind zweihundertsiebenundsechzig Euro statt zweihundertneunundfünfzig. Aber endgültig beschlossen ist das noch nicht.'),
('Kurz gesagt: mehr Lohn und weniger Stromsteuer. Dafür kosten Ticket, Brief und Medikamente mehr.',0),
('Und was trifft dich am meisten? Schreibt es mir in die Kommentare!',0),
('Lasst gerne ein Like und ein Follow da!',0)]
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
v=np.concatenate(A);sf.write('neu27/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open('neu27/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd='neu27',check=True);print('Länge',len(v)/sr,len(Z))
