import sys
import fam,numpy as np
from fam import baue
from scipy.signal import lfilter
# Echtes Quaken statt Sprecherstimme (die Stimmen sagen sonst „Kot“ oder „Quark“)
def quak(h=1.,n=2):
    sr=44100;Y=[]
    for j in range(n):
        t=np.arange(int(.25*sr))/sr;f=(255-95*t/.25)*h*(1-.06*j);p=2*np.pi*np.cumsum(f)/sr
        x=np.maximum(0,np.sin(p))**8*(1+.25*np.sin(2*np.pi*62*t))+.05*np.random.randn(len(t));y=0
        for F,B,G in((750*h,160,.7),(1350*h,180,1.),(2700*h,300,.5)):
            r=np.exp(-np.pi*B/sr);y=y+G*lfilter([1-r],[1,-2*r*np.cos(2*np.pi*F/sr),r*r],x-x.mean())
        Y+=[y/abs(y).max()*.5*np.minimum(1,t/.015)*np.minimum(1,(.25-t)/.07),np.zeros(int(.09*sr))]
    return np.concatenate(Y)
_b=fam.beste;fam.beste=lambda s,x,z,n=5:quak(1.35 if s=='o' else 1.) if x.startswith('Kwaak') else _b(s,x,z,n)
L=('m','Lasst gerne ein Like und ein Follow da.','Lasst gerne ein Leik da, und ein Follo.',0)
C={'z008':[('m','Das ist wirklich passiert: Eine Ente wurde geblitzt.',None,.35),
('m','In Köniz, in der Schweiz. Mit 52 in der 30er-Zone.','In Köniz, in der Schweiz. Mit zweiundfünfzig in der dreißiger Zone.',.3),
('j','Führerschein und Fahrzeugpapiere, bitte.',None,.35),
('d','Quak, quak.','Kwaak, kwaak.',.45),
('j','Haben Sie etwas getrunken?',None,.3),
('d','Nur Teichwasser.',None,.6),
('m','Die Gemeinde dachte erst an einen Scherz. Aber das Foto ist echt.',None,.25),
('m','Und jetzt kommt das Beste: Genau sieben Jahre vorher. Gleiche Stelle. Gleiches Tempo. Wieder eine Ente.',None,.3),
('j','Sie schon wieder!',None,.25),
('d','Sie stehen ja auch immer noch hier.',None,.45),
('m','Ob es dieselbe Ente war, weiß keiner.',None,.25),
('d','Ich sage nichts ohne meinen Anwalt.',None,.35),
('o','Quak, quak!','Kwaak, kwaak!',.5),
('m','Bezahlen muss sie wohl nichts.',None,.25),
('d','Na dann: bis in sieben Jahren.',None,.9),L],
'e079':[('m','Das ist wirklich passiert: Ein Zug fährt 20 Sekunden zu früh los.','Das ist wirklich passiert: Ein Zug fährt zwanzig Sekunden zu früh los.',.25),
('m','Japan, 2017. Keiner verpasst ihn. Keiner beschwert sich.','Japan, zweitausendsiebzehn. Keiner verpasst ihn. Keiner beschwert sich.',.2),
('m','Und trotzdem entschuldigt sich die Bahnfirma. Öffentlich.',None,.2),
('d','Wir bitten zutiefst um Verzeihung!',None,.6),
('m','Und bei uns?',None,.6),
('d','Ihr Zug hat heute 90 Minuten Verspätung. Grund dafür ist eine Verspätung.','Ihr Zug hat heute neunzig Minuten Verspätung. Grund dafür ist eine Verspätung.',.35),
('o','Ich warte schon seit 1987.','Ich warte schon seit neunzehnhundertsiebenundachtzig.',.3),
('m','Auf welchen Zug denn?',None,.25),
('o','Auf den um acht.',None,.5),
('m','Da! Da kommt einer!',None,1.6),
('d','Vielen Dank fürs Winken.',None,.5),
('m','Drei Stunden später hält wirklich einer an.',None,.3),
('d','Dieser Zug fährt heute 20 Sekunden früher ab.','Dieser Zug fährt heute zwanzig Sekunden früher ab.',1.2),
('m','Und entschuldigt hat sich keiner.',None,.35),
('o','Das war meiner.',None,.8),L]}
for o in sys.argv[1:] or C:baue(C[o],o,.8)
