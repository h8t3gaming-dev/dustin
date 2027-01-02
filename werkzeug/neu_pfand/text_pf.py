import sys,fam
from fam import baue,hoch,frau
os_=fam.sag
fam.sag=lambda s,x,tm=.93:hoch(frau.say(x,2,1.08),.92) if s=='o' else os_(s,x,tm)
L=('m','Lasst gerne ein Like und ein Follow da.','Lasst gerne ein Leik da, und ein Follo.',.3)
Z=[('f','Schnulli! Bring das Pfand weg! Das Geld darfst du behalten.',None,.25),
('m','Behalten? Ich werde reich!',None,.3),
('d','Flasche nicht erkannt.',None,.25),
('m','Das ist doch eine Flasche!',None,.25),
('d','Ich sehe sogar zwei.',None,.6),
('d','Behälter voll. Bitte Personal rufen.',None,.3),
('j','Moment. Ich hole nur schnell den Schlüssel.',None,1.1),
('o','Junger Mann, ich hab nur die eine.',None,.25),
('m','Ja, ja. Gehen Sie ruhig vor.',None,.35),
('d','Erledigt. 14,75 Euro.','Erledigt. Vierzehn Euro fünfundsiebzig.',.25),
('m','Endlich! Jetzt geh ich einkaufen!',None,.35),
('j','Das macht 96 Euro 20.','Das macht sechsundneunzig Euro zwanzig.',.25),
('m','Aber ich hab doch einen Pfandbon! Moment. Wo ist der denn?',None,.5),
('o','Danke für den Bon, junger Mann!','Danke für den Bong, junger Mann!',.7),
('f','Und? Was hast du für das Pfand gekriegt?',None,.35),
('m','Schulden.',None,.8),L]
baue(Z,'pf',.8)
