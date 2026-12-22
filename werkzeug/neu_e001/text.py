import stimmen,json
from scipy.signal import resample_poly
alt=stimmen.mann
def mann(x):
    if x[0]!='§':return alt(x)
    o=stimmen.C.length_scale;stimmen.C.length_scale=o*.95;y=resample_poly(alt(x[1:]),115,100);stimmen.C.length_scale=o;return y
stimmen.mann=mann
stimmen.bau([
('m','Zwanzig Uhr. Du stehst vor dem Kino, und dein Kumpel Kevin schreibt: Bin in fünf Minuten da.',None,.15),
('m','Kevin liegt zu diesem Zeitpunkt in der Badewanne.',None,.25),
('m','Zwanzig Uhr zehn. Du rufst an.',None,.1),
('m','Bin quasi schon um die Ecke!','§Bin quasi schon um die Ecke!',.15),
('m','Um welche Ecke? Man hört das Quietscheentchen.',None,.2),
('m','Zwanzig Uhr dreißig. Der Film läuft. Es schneit. Eine Taube hat sich auf dich gesetzt.',None,.15),
('m','Ich steh im Stau!','§Ich steh im Stau!',.15),
('m','Kevin hat kein Auto. Kevin hat nicht mal einen Führerschein.',None,.2),
('m','Zweiundzwanzig Uhr. Der Film ist vorbei. Die Taube hat jetzt Kinder.',None,.15),
('m','Und da kommt Kevin. Im Bademantel. Und sagt:',None,.12),
('m','Sorry, bin ich zu früh?','§Sorry! Bin ich zu früh?',.35),
('m','Lasst gerne ein Like und ein Follow da. Dauert auch nur fünf Minuten.','Lasst gerne ein Leik und ein Follo da, dauert auch nur fünf Minuten.',0)],'e001',1.6,tempo_m=.96)
D=json.load(open('e001/t.json'))
for i in(3,6,10):D[i]['sp']='k'
json.dump(D,open('e001/t.json','w'),ensure_ascii=False)
