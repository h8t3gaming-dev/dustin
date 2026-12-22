import stimmen,numpy as np
from scipy.signal import resample_poly
# Kollege: dieselbe Männerstimme, etwas tiefer. Kennzeichen '§' am Anfang des Aussprachetexts
alt=stimmen.mann
def mann(x):
    if x[0]=='¤':
        o=stimmen.C.length_scale;stimmen.C.length_scale=1.05;y=alt(x[1:]);stimmen.C.length_scale=o;return y
    if x[0]!='§':return alt(x)
    o=stimmen.C.length_scale;stimmen.C.length_scale=o*.95;y=resample_poly(alt(x[1:]),115,100);stimmen.C.length_scale=o;return y
stimmen.mann=mann
stimmen.bau([
('m','Montag, neun Uhr, Videokonferenz. Deine Chefin redet seit vierzig Minuten über Synergien.',None,.12),
('m','Du denkst, du bist stumm, und sagst zu deiner Katze:',None,.12),
('m','Digga, was labert die denn?','¤Digger! Was labert die denn?',.45),
('m','Plötzlich ist es still. Sehr still.',None,.3),
('m','Moruk! Dein Mikro ist nicht stumm!','§Moruk! Dein Mikro ist nicht stumm!',.3),
('f','Wie bitte?',None,.15),
('m','Du sagst, das war ein Hörbuch.',None,.1),
('f','Ach. Und wie heißt das Hörbuch?',None,.2),
('m','Digga, was labert die denn. Teil eins.','§Digger! Was labert die denn? Teil eins.',.25),
('m','Danke, Kevin. Also machst du das einzig Richtige. Du frierst ein.',None,.2),
('m','Nicht blinzeln. Nicht atmen. Du bist jetzt eine schlechte Verbindung.',None,.12),
('m','Und es klappt! Alle glauben es.',None,.2),
('m','Bis hinter dir die Katze durch das Bild läuft.',None,.3),
('f','Interessant. Ihre Katze hat offenbar besseres Internet als Sie.',None,.2),
('m','Moruk, du bist sowas von gefeuert.','§Moruck, du bist sowas von gefeuert.',.25),
('m','Lasst gerne ein Like und ein Follow da, denn ich hab ab morgen sehr viel Zeit.','Lasst gerne ein Leik und ein Follo da, denn ich hab ab morgen sehr viel Zeit.',0)],'c0441b',1.6,tempo_m=.96)
import json
D=json.load(open('c0441b/t.json'))
for i in(4,8,14):D[i]['sp']='k'
json.dump(D,open('c0441b/t.json','w'),ensure_ascii=False)
