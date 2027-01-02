import sys,numpy as np,fam
from fam import baue,sr,hoch,frau
from stimmen import mann,C as CC
ob,os_=fam.beste,fam.sag
def sag(s,x,tm=.93):
    if s=='h':CC.length_scale=tm*1.04;return hoch(mann(x),1.13)
    return os_(s,x,tm)
fam.sag=sag
def beste(s,x,ziel,n=5):
    if x.startswith('PIEP'):
        d=.55 if s!='o' else .42;t=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*1000*t)*np.minimum(1,t/.005)*np.minimum(1,(d-t)/.005)*.5
    return ob(s,x,ziel,n)
fam.beste=beste
L=('m','Lasst gerne ein Like und ein Follow da.','Lasst gerne ein Leik da, und ein Follo.',.3)
P=lambda s,g=.35:(s,'*PIEP*','PIEP',g)
C={'e095':[('m','Mama! Halt an! Da gibt es Burger!','Mama! Halt an! Da gibt es Börger!',.15),
('f','Wir haben Essen zu Hause.',None,.25),('m','Was denn für Essen?',None,.25),('f','Essen.',None,.55),
('m','Mama. Hier ist nur eine Gurke. Und Senf.',None,.2),('d','Ich bin von 2011. Trau dich.','Ich bin von zweitausendelf. Trau dich.',.35),
('f','Im Gefrierfach ist noch Eis!',None,.2),('m','Oh ja! Eis!',None,.7),('m','Moment. Das ist ja Erbsensuppe!','Moment. Das ist ja Erpsen-Suppe!',.3),
('f','Die ist noch gut.',None,.2),('m','Die ist gefroren!',None,.2),('f','Dann musst du sie eben lutschen.',None,1.1),
('m','Elf Uhr nachts. Ich schleiche mich raus. Das merkt die nie.',None,.5),
('m','Einen Burger, bitte!','Einen Börger, bitte!',.2),('j','Ausverkauft. Die letzten zwölf hat die Dame da hinten.',None,.6),
('m','Mama?!',None,.55),('f','Ich kenne Sie nicht.',None,.35),('m','Du hast gesagt, wir haben Essen zu Hause!',None,.3),
('f','Ja. Für dich.',None,.6),('f','Hier. Ich hab es dir mitgebracht.',None,1.0),L],
'z010':[('m','Das ist wirklich passiert: Fünf Papageien dürfen keine Besucher mehr sehen. Weil sie alle beschimpfen.',None,.2),
('d','Was guckst du so blöd, du Vollidiot?',None,.4),
('m','England, 2020. Fünf Graupapageien kommen neu in einen Tierpark. Und sitzen zusammen in Quarantäne.','England, zweitausendzwanzig. Fünf Graupapageien kommen neu in einen Tierpark. Und sitzen zusammen in Quarantäne.',.2),
('d','Uns war sehr langweilig.',None,.3),
('m','Einer flucht. Der nächste lacht. Also flucht der Erste gleich nochmal.',None,.15),
('d','Halt den Schnabel, du Arsch!',None,.15),('h','Ha ha ha ha ha!',None,.3),
('m','Und die Pfleger? Die lachen einfach mit. Großer Fehler.',None,.3),
('m','Denn jetzt kommen die Besucher.',None,.2),
('o','Ach, wie süß! Sag mal Hallo!',None,.2),('d','Hallo, du alte Schachtel!',None,.55),('o','Du wohnst gleich in einer Schachtel, du Vogel!',None,.45),
('m','Kein Witz: Die Besucher fluchen zurück.',None,.25),
('m','Also werden die fünf getrennt. Wegen der Kinder.',None,.25),('d','Die Kinder haben angefangen.',None,.4),
('m','Vier Jahre später sind es schon acht. Und es gibt Warnschilder.',None,.25),('d','Endlich berühmt!',None,.35),('m','Aber der Park hat einen Plan.',None,.15),
('m','Er setzt die acht zu 92 anständigen Papageien. Damit sie Manieren lernen.','Er setzt die acht zu zweiundneunzig anständigen Papageien. Damit sie Manieren lernen.',.25),
('h','Guten Tag! Bitte! Danke!',None,.3),('d','Hört mal zu, Kinder. Heute lernen wir ein neues Wort.',None,.4),
('m','Der Chef gibt selbst zu: Am Ende fluchen vielleicht alle hundert.',None,.3),
('h','Guten Tag, du Arsch!',None,.45),('d','Ich bin so stolz.',None,.5),L,('d','Danke, ihr Pappnasen!',None,.3)]}
for o in sys.argv[1:] or C:baue(C[o],o,.8)
