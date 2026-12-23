import aussprache
from dialog import baue
i=lambda t:t.replace('iPhone','Eifohn').replace('-App','-Äpp').replace('App','Äpp')
Z=[('f','frau','Psst. Da hört gerade einer zu.',.3),
('m','','Wer hat das gesagt?',.12),
('f','frau','Ich. Der kleine Punkt oben auf deinem Handy.',.12),
('m','','Ich dachte, du bist ein Pixelfehler.',.35),
('f','frau','Ich bin eine Petze. Beruflich.',.25),
('f','frau','Beim iPhone bin ich orange, wenn eine App dein Mikrofon benutzt. Und grün, wenn die Kamera läuft.',.12),
('f','frau','Bei Android bin ich ab Version zwölf für beides grün.',.15),
('m','','Und wer hört jetzt gerade zu?',.12),
('f','frau','Wisch von oben runter. Dann steht da der Name.',.15),
('m','','Da steht: Taschenlampen-App.',.45),
('f','frau','Und wozu braucht eine Taschenlampe dein Mikrofon?',.35),
('m','','Vielleicht ist sie einsam.',.35),
('f','frau','Einstellungen, Datenschutz, Mikrofon. Und dann: aus.',.15),
('m','','Und wenn du leuchtest, während ich telefoniere?',.12),
('f','frau','Dann ist alles normal. Dann hört nur einer zu.',.35),
('m','','Wer?',.45),
('f','frau','Ich.',.4),
('m','','Lasst gerne ein Like und ein Follow da.',.12),
('f','frau','Hab ich gesehen.',0)]
baue([(s,v,u,i(u),g) for s,v,u,g in Z],'t103',1.5,tm=.97)
