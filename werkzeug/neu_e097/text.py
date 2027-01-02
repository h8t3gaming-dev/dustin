import sys,fam
from fam import baue,hoch
from stimmen import mann,C as CC
os_=fam.sag
def sag(s,x,tm=.93):
    if s=='h':CC.length_scale=tm*1.04;return hoch(mann(x),1.13)
    return os_(s,x,tm)
fam.sag=sag
L=('m','Lasst gerne ein Like und ein Follow da.','Lasst gerne ein Leik da, und ein Follo.',.3)
C={'e097':[('f','Essen ist fertig!',None,.2),('d','Das ist gelogen.',None,.3),('m','Endlich! Ich verhungere!',None,.75),
('m','Wo ist denn das Essen?',None,.25),('f','Deck schon mal den Tisch.',None,.3),('m','Du hast gesagt, es ist fertig!',None,.25),
('d','Ich bin noch nicht mal warm.',None,.3),('f','Nur noch fünf Minuten.',None,1.9),
('m','Das waren die längsten fünf Minuten meines Lebens.',None,.55),
('f','Essen ist fertig!',None,.3),('m','Ja, ja. Den Trick kenne ich jetzt.',None,.35),('d','Ausgerechnet heute stimmt es.',None,.5),
('f','Ich habe dreimal gerufen! Jetzt ist alles kalt!',None,.2),('m','Einmal! Du hast einmal gerufen!',None,.25),('d','Mama zählt eben anders.',None,.6),
('m','Mama! Essen ist fertig!',None,.5),('f','Du hast gekocht? Für mich?',None,.45),('m','Nö. Deck schon mal den Tisch.',None,1.0),
('f','Schön. Ab heute kochst du jeden Tag.',None,.45),('d','Oh nein. Bitte nicht der!',None,.45),L],
'z012':[('m','Das ist wirklich passiert: In Bayern haut eine Kuh ab. Und alle suchen sie. Hundert Tage lang!',None,.2),
('f','Ich wollte nur kurz Milch holen.',None,.4),
('m','Mai 2011. Die Kuh heißt Yvonne, und soll zum Schlachter. Da geht sie lieber durch den Elektrozaun.','Mai zweitausendelf. Die Kuh heißt Yvonne, und soll zum Schlachter. Da geht sie lieber durch den Elektrozaun.',.2),
('f','Das kribbelt kurz. Der Schlachter kribbelt länger.',None,.4),
('m','Sie versteckt sich im Wald. Dann läuft sie fast in ein Polizeiauto.',None,.2),
('h','Guten Tag. Führerschein und Ohrmarke, bitte.',None,.35),
('m','Jetzt darf sie sogar erschossen werden. Da kauft ein Gnadenhof die Kuh frei. Er muss sie nur noch finden.',None,.2),
('f','Nur für Selbstabholer.',None,.4),
('m','Eine Zeitung bietet 10.000 Euro. Ein Hubschrauber sucht sie mit Wärmebildkamera.','Eine Zeitung bietet zehntausend Euro. Ein Hubschrauber sucht sie mit Wärmebildkamera.',.25),
('f','Ich bin ein Busch. Nur ein Busch.',None,.45),
('m','Also schicken sie Ernst. Ein Ochse mit tiefer Stimme. Der George Clooney unter den Rindern.','Also schicken sie Ernst. Ein Ochse mit tiefer Stimme. Der George Clooney unter den Rindern.',.25),
('d','Hallo Yvonne. Komm doch mit zu mir.','Hallo Yvonne. Komm doch mit zu mir.',.3),('f','Meinst du das ernst?',None,.25),('d','Nein. Ich heiße nur so.',None,.5),
('m','Sogar eine Frau, die mit Tieren redet, versucht es. Yvonne kommt trotzdem nicht.','Sogar eine Frau, die mit Tieren redet, versucht es. Yvonne kommt trotzdem nicht.',.2),
('f','Ich hab einfach aufgelegt.',None,.45),
('m','Und nach hundert Tagen? Da steht sie auf einer Weide. Bei vier Kälbern. Ganz freiwillig.',None,.2),
('f','Im Wald war kein Internet.',None,.45),
('m','Erschießen darf sie jetzt auch keiner mehr. Sie lebt noch acht Jahre auf dem Gnadenhof. Als Promi!',None,.25),
('f','Autogramme gibt es nur gegen Heu.',None,.5),L,('f','Und ihr habt mich nie gesehen.',None,.3)]}
if __name__=='__main__':
    for o in sys.argv[1:] or C:baue(C[o],o,.8)
