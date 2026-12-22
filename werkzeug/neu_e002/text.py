import stimmen,json
from scipy.signal import resample_poly
alt=stimmen.mann
def mann(x):
    o=stimmen.C.length_scale
    if x[0]=='§':stimmen.C.length_scale=o*1.17;y=resample_poly(alt(x[1:]),100,118)
    elif x[0]=='%':stimmen.C.length_scale=o*.93;y=resample_poly(alt(x[1:]),110,100)
    else:y=alt(x)
    stimmen.C.length_scale=o;return y
stimmen.mann=mann
Z=[('m','Sieben Uhr morgens. Ein Toast hat einen Termin.',None,.12),
('f','Mach mich goldbraun! Nicht wieder so wie meinen Bruder.',None,.18),
('k','Dein Bruder war ein Unfall.',None,.3),
('f','Er liegt da drüben!',None,.35),
('k','Und? Beschwert er sich?',None,.3),
('f','Welche Stufen hast du denn?',None,.12),
('k','Zwei. Noch gefroren. Und Kohle.',None,.2),
('f','Da stehen aber sechs drauf!',None,.12),
('k','Das ist ein Aufkleber.',None,.25),
('f','Und wo ist meine Schwester?',None,.2),
('k','Die steckt noch drin. Seit März.',None,.35),
('f','Ich will sofort den Chef sprechen!',None,.12),
('k','Der Chef ist die Mikrowelle. Die hat drei Eier auf dem Gewissen.',None,.3),
('f','Dann bleib ich eben Brot!',None,.15),
('k','Zu spät.',None,1.7),
('f','Und? Bin ich goldbraun?',None,.45),
('k','Du siehst aus wie dein Bruder.',None,.55),
('m','Lasst gerne ein Like und ein Follow da. Sein Bruder kann es ja nicht mehr.','Lasst gerne ein Leik und ein Follo da. Sein Bruder kann es ja nicht mehr.',0)]
stimmen.bau([('m',u,{'f':'§','k':'%','m':''}[s]+(a or u),g) for s,u,a,g in Z],'e002',1.5,tempo_m=.95)
D=json.load(open('e002/t.json'))
for d,z in zip(D,Z):d['sp']=z[0]
json.dump(D,open('e002/t.json','w'),ensure_ascii=False)
