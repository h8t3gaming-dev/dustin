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
('h','Isch schwör, das ist Inflation. Mehr ist das nischt.','Isch schwör, das ist Inflation. Mehr ist das nischt.',.3),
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
o='inf';os.makedirs(o,exist_ok=True);A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
norm=lambda t:t.replace('isch','ich').replace('Isch','Ich').replace('disch','dich').replace('nischt','nicht').replace('fuffzisch','fünfzig')
for i,(s,u,a,g) in enumerate(Z):
    f=f'{o}/v{i:02d}.wav';neu=i in(0,24) or not os.path.exists(f)
    if i==38:
        gd=json.load(open('gpul/t.json'))[-1];gv,_=sf.read('gpul/voice.wav');y=gv[int(gd['a']*sr):int((gd['b']+.05)*sr)];print('gpul-Schluss:',gd['txt'])
    elif neu:print(i,end=' ');y=beste(s,a or u,[u,a or u,norm(u),norm(a or u)],9)
    else:y=sf.read(f)[0]
    k=np.where(abs(y)>.012)[0];y=fluessig(y[max(0,k[0]-300):k[-1]+900],.15);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13
    sf.write(f'{o}/v{i:02d}.wav',y,sr)
    D.append(dict(sp=s,sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open(o+'/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd=o,check=True);print('Länge',len(v)/sr,len(Z))
