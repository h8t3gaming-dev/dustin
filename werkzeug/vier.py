import sys
from fam import baue
L='Lasst gerne ein Like und ein Follow da.'
C={'e056':[('m','Sie verkaufen eine Fähre für 17.000 Euro. Und kaufen sie für 100.000 zurück.','Sie verkaufen eine Fähre für siebzehntausend Euro. Und kaufen sie für hunderttausend zurück.',.2),
('m','Schleswig-Holstein, an der Schlei. Die neue Fähre fährt mit Solar.','Schleswig-Holstein, an der Schlei. Die neue Fähre fährt mit Solaa.',.12),('f','Ich bin die Zukunft!',None,.2),
('m','Kosten: 3,3 Millionen. Nur anlegen kann sie nicht. Zu viel Wind.','Kosten: Drei Komma drei Millionen. Nur anlegen kann sie nicht. Zu viel Wind.',.1),('f','Huiiiii!','Huiii!',.6),
('m','Also holen sie die alte zurück.',None,.12),('d','Na? Vermisst?',None,.3),('m','Die neue wird umgebaut. Und geht wieder kaputt.',None,.15),
('m','Am Ende kostet sie 6,5 Millionen Euro.','Am Ende kostet sie sechs Komma fünf Millionen Euro.',.15),('m','Und wer fährt seit Dezember? Die alte.',None,.2),
('d','Nächstes Mal koste ich eine Million.',None,.35),('m',L,None,0)],
'e057':[('m','Sie finden eine 850 Jahre alte Brücke. Und vergraben sie für 6 Millionen.','Sie finden eine achthundertfünfzig Jahre alte Brücke. Und vergraben sie für sechs Millionen.',.2),
('m','Hildesheim, 2022. Sie wollten eigentlich nur am Kanal bauen.','Hildesheim, Zweitausendzweiundzwanzig. Sie wollten eigentlich nur am Kanal bauen.',.15),('j','Endlich! Licht!',None,.2),
('m','Die Straße ist drei Jahre lang gesperrt. Alle untersuchen die Brücke.',None,.12),('f','Wunderschön!',None,.12),('j','Danke! Und wann ist Eröffnung?',None,.25),
('m','Gar nicht. Denkmäler im Boden bleiben im Boden.',None,.15),('j','Bitte was?',None,.2),('m','Also kommt eine tonnenschwere Betonplatte drauf. Und die Straße.',None,.75),
('m','Kosten: 6,1 Millionen Euro. Und zu sehen ist: nichts.','Kosten: Sechs Komma eins Millionen Euro. Und zu sehen ist: nichts.',.35),('j','Hallo? Ist da noch wer?',None,.3),
('m','Vielleicht findet sie ja in 850 Jahren wieder jemand.','Vielleicht findet sie ja in achthundertfünfzig Jahren wieder jemand.',.25),('m',L,None,0)],
'e058':[('m','Dieser Mann platzt in seine eigene Trauerfeier. Lebend.',None,.15),('j','Hi.',None,.25),
('m','Brasilien, 2012. Sein Bruder soll einen Toten erkennen.','Brasilien, Zweitausendzwölf. Sein Bruder soll einen Toten erkennen.',.12),('d','Ja. Das isser.',None,.2),
('m','War er nicht. Der Bruder hatte ihn nur vier Monate nicht gesehen.',None,.15),('m','Dann trifft ihn ein Bekannter auf der Straße.',None,.1),('d','Musst du nicht zu deiner Beerdigung?',None,.35),
('m','Er ruft sofort bei der Trauerfeier an.',None,.15),('j','Ich lebe!',None,.12),('f','Sehr witzig.',None,.4),('m','Aufgelegt. Also geht er selbst hin.',None,.5),('j','Guten Abend!',None,1.0),
('m','Die einen fallen um. Die anderen rennen weg.',None,.15),('m','Nur seine Mutter ist überglücklich.',None,.2),('f','Vier Monate nicht gemeldet!',None,.6),('m',L,None,0)],
'e059':[('m','Oma? Mir ist kalt.',None,.35),('o','KALT?!','Kalt?',.3),('d','Schon wieder drei Worte. Und Oma holt die Stricknadeln.',None,.2),('d','Draußen liegt ein Meter Schnee. Der Räumdienst hat aufgegeben.',None,.12),('o','Weicheier.',None,3.2),
('d','Opa sucht seit heute früh seine Schneefräse.',None,.2),('j','OMAAA!','Omaaa!',2.0),('d','Unterwegs geht ihr die Wolle aus.',None,.15),('d','Zum Glück steht da ein Schaf.',None,.45),('f','Mäh?!','Mäh?',.4),
('f','Halt! Schon wieder Sie!',None,.12),('o','Kind, wo ist dein Schal?',None,.3),('d','Der Polizei ist jetzt sehr warm.',None,2.6),('m','Die Wand war gerade fertig!',None,.15),('o','Arme hoch!',None,1.5),
('m','Oma, mir ist warm.',None,.7),('o','WARM?!','Warm?',.3),('d','Jetzt holt sie den Ventilator.',None,.9),('m',L,None,0)]}
for n in (sys.argv[1:] or C):baue(C[n],n,.8)
