import stimmen,json,sys
from scipy.signal import resample_poly
alt=stimmen.mann
def mann(x):
    o=stimmen.C.length_scale
    if x[0]=='§':stimmen.C.length_scale=o*1.15;y=resample_poly(alt(x[1:]),100,117)
    elif x[0]=='%':stimmen.C.length_scale=o*.93;y=resample_poly(alt(x[1:]),110,100)
    else:y=alt(x)
    stimmen.C.length_scale=o;return y
stimmen.mann=mann
def baue(Z,o,ende,tm=.95,tf=1.08,st=('§','%','')):
    # Sprecherfarbe s: m f k ; Stimme v: 'frau' '§' '%' ''
    stimmen.bau([('f' if v=='frau' else 'm',u,('' if v=='frau' else v)+(a or u),g) for s,v,u,a,g in Z],o,ende,tempo_m=tm,tempo_f=tf)
    D=json.load(open(o+'/t.json'))
    for d,z in zip(D,Z):d['sp']=z[0]
    json.dump(D,open(o+'/t.json','w'),ensure_ascii=False)
