import sys,fam
from fam import baue,hoch
from stimmen import mann,C as CC
os_=fam.sag
def sag(s,x,tm=.93):
    if s=='h':CC.length_scale=tm*1.04;return hoch(mann(x),1.13)
    return os_(s,x,tm)
fam.sag=sag
L=('m','Lasst gerne ein Like und ein Follow da.','Lasst gerne ein Leik da, und ein Follo.',.3)
C={'e096':[('m','Mama! Wo ist die Schere?',None,.15),('f','In der Schublade!',None,.2),('m','Da ist sie nicht!',None,.25),
('d','Hallo? Ich liege direkt vor dir.',None,.3),('f','Hast du richtig geguckt?',None,.2),('m','Ja! Überall!',None,.2),
('d','Er hat mich gerade zur Seite geschoben.',None,.35),('f','Wenn ich jetzt komme, und die liegt da ...',None,.35),
('m','Oh nein. Sie kommt!',None,1.7),('f','Und was ist das?',None,.5),('m','Die war eben noch nicht da!',None,.25),
('d','Ich wohne hier seit 1998.','Ich wohne hier seit neunzehnhundertachtundneunzig.',.7),
('f','Schnulli! Wo ist meine Brille?',None,.35),('m','Endlich. Mein großer Moment.',None,.25),
('m','Wenn ich jetzt komme, und die ist da!',None,1.3),('m','Und was ist das?',None,.8),('f','Räum dein Zimmer auf.',None,.6),
('d','Gegen Mama gewinnt keiner.',None,.35),L],
'z011':[('m','Das ist wirklich passiert: Diese Affen klauen dir die Brille. Und dann wollen sie Lösegeld.',None,.2),
('d','Schöne Brille. Wäre doch schade drum.',None,.35),
('m','Bali, in Indonesien. An einem Tempel leben über 300 Affen. Und die haben ein Geschäftsmodell.','Bali, in Indonesien. An einem Tempel leben über dreihundert Affen. Und die haben ein Geschäftsmodell.',.2),
('m','Erst klauen sie dir was. Dann kommt ein Mitarbeiter vom Tempel. Und bietet Essen dafür.',None,.2),
('d','Ein Keks? Für diese Brille? Willst du mich beleidigen?',None,.35),
('m','Forscher haben das untersucht. 273 Tage lang.','Forscher haben das untersucht. Zweihundertdreiundsiebzig Tage lang.',.15),
('m','Ergebnis: Die Affen wissen genau, was wertvoll ist.',None,.2),
('m','Für Brillen und Handys wird fast immer verhandelt. Für eine Haarspange fast nie.','Für Brillen und Händis wird fast immer verhandelt. Für eine Haarspange fast nie.',.2),
('h','Chef! Ich hab eine Haarspange!',None,.25),('d','Du bist gefeuert.',None,.4),
('m','Die Kleinen müssen das nämlich erst lernen. Bei ihnen klappt nicht mal jeder zweite Klau.',None,.2),
('h','Chef! Ich hab einen Schuh!',None,.25),('d','Und wo ist der andere?',None,.35),
('m','Die alten Profis schaffen zwei von drei. Und die warten, bis das Angebot stimmt.',None,.2),
('d','Ein Ei. Und Obst. Sonst lernt die Brille fliegen.',None,.4),
('m','Und jetzt das Beste: Irgendwann beklauen sie den Forscher selbst.',None,.25),
('d','Herr Professor. Wir müssen reden.',None,.35),
('m','Seine Brille ist weg. Und auch er kriegt sie nur gegen Essen zurück.',None,.2),
('d','Schreib das in deine Studie.',None,.4),
('m','Das machen die Affen seit mindestens 30 Jahren. Die Großen zeigen es den Kleinen.','Das machen die Affen seit mindestens dreißig Jahren. Die Großen zeigen es den Kleinen.',.2),
('d','Wir sind ein Familienbetrieb.',None,.45),L,('d','Dein Handy bleibt aber hier.','Dein Händi bleibt aber hier.',.3)],
'w012':[('m','Das ist wirklich passiert: Ein Mann fehlt sechs Jahre bei der Arbeit. Und keiner merkt es.',None,.25),
('j','Ich dachte noch: Der Kaffee hält aber lange.',None,.35),
('m','Spanien, die Stadt Cádiz. Der Mann soll sich dort um das Abwasser kümmern.','Spanien, die Stadt Kadiss. Der Mann soll sich dort um das Abwasser kümmern.',.2),
('m','Das Rathaus denkt: Der ist beim Wasserwerk. Das Wasserwerk denkt: Der ist im Rathaus.',None,.25),
('d','Und ich denke: Endlich Ruhe.',None,.4),
('m','Sein Büro liegt sogar direkt gegenüber vom Chef.',None,.2),('j','Ach so? Ich dachte, das ist die Besenkammer.',None,.35),
('m','Und das Gehalt? Das kommt jeden Monat.',None,.3),
('m','2010 fliegt alles auf. Denn er soll geehrt werden. Für 20 Jahre im Dienst!','Zweitausendzehn fliegt alles auf. Denn er soll geehrt werden. Für zwanzig Jahre im Dienst!',.2),
('f','Herzlichen Glückwunsch! Äh. Wo ist er denn?','Herzlichen Glückwunsch! Ähm. Wo ist er denn?',.3),('j','Wer?',None,.5),
('m','Der Vizebürgermeister ruft ihn an. Und fragt: Was haben Sie letzten Monat gemacht?',None,.25),
('h','Ist das eine Fangfrage?',None,.4),
('m','Der Mann sagt: Er war jeden Tag da. Es gab nur nichts zu tun. Also hat er Bücher über Philosophie gelesen.',None,.25),
('h','Ich denke, also bin ich. Nur halt nicht hier.',None,.4),
('m','Das Gericht glaubt ihm nicht. Er muss 27.000 Euro zahlen. Das ist ein Jahresgehalt.','Das Gericht glaubt ihm nicht. Er muss siebenundzwanzigtausend Euro zahlen. Das ist ein Jahresgehalt.',.2),
('m','Ein Jahr bezahlt. Sechs Jahre frei. Rechne mal nach.',None,.2),('h','Hab ich. Ich hatte ja Zeit.',None,.45),
('m','Und wer kriegt jetzt die Auszeichnung?',None,.3),('d','Ich. Ich war immer da.',None,.6),L,('d','Und jetzt setzt euch wieder hin.',None,.3)]}
if __name__=='__main__':
    for o in sys.argv[1:] or C:baue(C[o],o,.8)
