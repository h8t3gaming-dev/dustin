import re,json,subprocess,os,numpy as np,soundfile as sf
import fam,frau,lang
from fam import beste,hoere
from stimmen import fluessig,C
sr=44100;alt=fam.sag
def sag(s,x,tm=.97):
    if s=='h':return frau.say(x,7,1.14)
    return alt(s,x,tm)
fam.sag=sag
Z=[('h','Ei Gude, Bruder! Was darf’s sein?','Ey gude, Bruder! Was darfs sein?',.15),
('m','Einen Döner, bitte. Hier sind 3,50 Euro.','Einen Döner, bitte. Hier sind drei Euro fünfzig.',.3),
('h','3,50? Bruder, dafür darfst du einmal am Spieß riechen.','Drei fuffzisch? Bruder, dafür darfst du einmal am Spieß riechen.',.5),
('m','Aber früher hat der doch 3,50 gekostet!','Aber früher hat der doch drei Euro fünfzig gekostet!',.15),
('h','Ja, früher! Das nennt man Inflation. Setz disch, isch erklär dir das.',None,.3),
('h','2021 hat ein Döner im Schnitt 4,85 Euro gekostet. 2025 waren es schon 7,11 Euro.','Zweitausendeinundzwanzig hat ein Döner im Schnitt vier Euro fünfundachtzig gekostet. Zweitausendfünfundzwanzig waren es schon sieben Euro elf.',.2),
('m','Das sind ja 47 Prozent mehr!','Das sind ja siebenundvierzig Prozent mehr!',.15),
('h','Babo! Er kann rechnen.',None,.3),
('h','Jetzt pass auf. Du hast 20 Euro. 2021 kriegst du dafür vier Döner.','Jetzt pass auf. Du hast zwanzig Euro. Zweitausendeinundzwanzig kriegst du dafür vier Döner.',.2),
('h','2025 kriegst du nur noch zwei. Gleicher Schein, weniger Döner.','Zweitausendfünfundzwanzig kriegst du nur noch zwei. Gleicher Schein, weniger Döner.',.25),
('m','Ach so! Mein Geld kauft einfach weniger.',None,.15),
('h','Isch schwör, genau das ist Inflation.',None,.3),
('m','Oder du bist einfach gierig.',None,.35),
('h','Gierig? Bruder, guck mal, was isch alles zahle: Fleisch, Strom, Miete, Löhne.','Gierig? Bruder, guck mal, was isch alles zahle. Fleisch, Strom, Miete, Löhne.',.2),
('h','Wird das alles teurer, muss der Döner mit. Sonst mach isch den Laden zu.',None,.3),
('m','Und wer misst das alles?',None,.15),
('h','Das Statistische Bundesamt. Die haben einen Warenkorb. Da ist alles drin, von Brot bis Benzin.',None,.2),
('h','Von 2021 bis 2025 wurde der ganze Korb rund 18 Prozent teurer. Der Döner 47.','Von zweitausendeinundzwanzig bis zweitausendfünfundzwanzig wurde der ganze Korb rund achtzehn Prozent teurer. Der Döner siebenundvierzig.',.2),
('m','Dein Döner ist also schlimmer als die Inflation?',None,.2),
('h','Mein Döner ist Premium, Bruder.',None,.35),
('m','Ich hab’s! Wir drucken einfach mehr Geld. Jeder kriegt eine Million!','Ich habs! Wir drucken einfach mehr Geld. Jeder kriegt eine Million!',.25),
('h','Okay. Jetzt hat jeder eine Million. Aber isch hab immer noch nur einen Spieß.',None,.25),
('h','Was kostet dann der Döner?',None,.6),
('m','Eine Million?',None,.25),
('h','Und das ist ohne Soße, Bruder.',None,.5),
('h','Deshalb passt die Europäische Zentralbank auf. Ihr Ziel sind zwei Prozent im Jahr.',None,.2),
('h','Steigen die Preise zu schnell, macht sie Kredite teurer. Dann wird weniger gekauft und es beruhigt sisch.',None,.25),
('m','Und wo stehen wir gerade?',None,.15),
('h','Im November 2026 waren es 2,6 Prozent.','Im November zweitausendsechsundzwanzig waren es zwei Komma sechs Prozent.',.2),
('h','Heißt: 1.000 Euro unter der Matratze kaufen nach einem Jahr nur noch so viel wie heute 975.','Heißt: Tausend Euro unter der Matratze kaufen nach einem Jahr nur noch so viel wie heute neunhundertfünfundsiebzig.',.25),
('m','Oma! Hol das Geld aus der Matratze!',None,.3),
('o','Welches Geld?',None,.6),
('m','Kurz gesagt: Bei Inflation kauft dein Geld jedes Jahr ein bisschen weniger.',None,.2),
('h','Und wenn dein Lohn schneller steigt als die Preise, dann bist du der Babo.',None,.3),
('m','Hassan, woher weißt du das alles?',None,.2),
('h','Isch hab BWL studiert, Bruder.','Isch hab Be We El studiert, Bruder.',.45),
('h','So. Einmal mit alles?',None,.3),
('m','Nein. Einmal mit Ratenzahlung.',None,.6),
('m','Lasst gerne ein Like und ein Follow da!',None,1.6)]

import re,difflib
ALT={0:['Ei Gude, Bruder! Was darf es sein?','Ey Guude, Bruder! Was darfs denn sein?'],2:['Drei Euro fuffzig? Bruder, dafür darfst du einmal am Spieß riechen.','Drei fünfzig? Bruder, dafür darfst du einmal am Spieß riechen.'],4:['Ja, früher! Das nennt man Inflation. Setz dich, isch erklär dir das.'],7:['Babo! Er kann rechnen!','Baabo! Er kann rechnen.'],13:['Gierig? Bruder, guck mal, was isch alles zahle: Fleisch, Strom, Miete und Löhne.'],22:['Und was kostet dann der Döner?','Was kostet dann der Döner?'],26:['Steigen die Preise zu schnell, macht sie Kredite teurer. Dann wird weniger gekauft und es beruhigt sich.'],28:['Im November zweitausendsechsundzwanzig waren es zwei Komma sechs Prozent.'],35:['Isch hab B W L studiert, Bruder.','Isch hab Beweell studiert, Bruder.'],36:['So! Einmal mit alles?']}
UT={2:'3,50? Bruder, dafür darfst du einmal am Spieß riechen.'}
ZW={'zweitausendeinundzwanzig':'2021','zweitausendfünfundzwanzig':'2025'}
n0=lambda t:re.sub(r'[^a-zäöüß0-9]','',re.sub(r'\bisch\b','ich',t.lower()).replace('%','prozent').replace('sisch','sich').replace('disch','dich').replace('fuffzig','fünfzig').replace('fuffzisch','fünfzig').replace('sauce','soße').replace('okay','ok').replace('gude','gute').replace('guude','gute').replace('1000','1.000'))
def q(h,ziele):
    h=n0(h);B=0
    for z in ziele:
        z=n0(z);r=difflib.SequenceMatcher(None,h,z).ratio()
        if h[-5:]!=z[-5:]:r-=.12   # Satzende verschluckt
        if h[:4]!=z[:4]:r-=.05
        B=max(B,r)
    return B
o='inf';NEU=[i for i,z in enumerate(Z) if z[0]=='h']+[1,3,32,34,38];Y={};LOG=[]
for i in range(len(Z)):
    s,u,a,g=Z[i];f=f'{o}/v{i:02d}.wav';y0=sf.read(f)[0]
    if i not in NEU:Y[i]=y0;continue
    T=[a or u]+ALT.get(i,[]);ziele=[u,*T];B=(-9,None,'','')
    if i==38:B=(q(hoere(y0),ziele),y0,hoere(y0),'alt')
    for r in range(8):
        x=T[r%len(T)];v=[1.0,1.04,.97][r%3]
        y=frau.say(x,7,v) if s=='h' else alt(s,x,[.97,1.0,1.03][r%3])
        h=hoere(y);e=q(h,ziele)
        if e>B[0]:B=(e,y,h,x)
        if e>.985 and r>=len(T)-1:break
    k=np.where(abs(B[1])>.006)[0];y=B[1][max(0,k[0]-500):k[-1]+2600].copy();y[-800:]*=np.linspace(1,0,800);y=fluessig(y,.2);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13;Y[i]=y
    print(i,round(B[0],2),'|',u,'|',B[2],'|',round(len(y)/sr,1),flush=True)
A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
for i,(s,u,a,g) in enumerate(Z):
    y=Y[i];sf.write(f'{o}/v{i:02d}.wav',y,sr);D.append(dict(sp=s,sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open(o+'/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd=o,check=True);print('Länge',len(v)/sr)
