import re,json,subprocess,os,numpy as np,soundfile as sf
import fam,frau,lang
from fam import beste,hoere
from stimmen import fluessig,C
sr=44100;alt=fam.sag
def sag(s,x,tm=.97):
    if s=='h':return frau.say(x,7,1.0/tm)
    if s=='a':return fam.hoch(frau.say(x,6,1.03/tm),1.06)
    return alt(s,x,tm)
fam.sag=sag
Z=[('m','AMD oder RTX? Das klären wir heute. Im Ring!','A M D oder R T X? Das klären wir heute. Im Ring!',.25),
('d','Ich bin die RTX 5070 Ti. Ich sehe besser aus.','Ich bin die R T X fünfzig siebzig Te Ih. Ich sehe besser aus.',.25),
('a','Und ich bin die RX 9070 XT. Ich koste weniger.','Und ich bin die R X neunzig siebzig X T. Ich koste weniger.',.25),
('m','Ring frei! Zeigt, was ihr könnt.',None,.5),
('m','Runde eins. Ganz normale Spiele, mit vollen Details.',None,.2),
('m','Die AMD schafft 116,5 Bilder pro Sekunde. Die RTX schafft 116,8.','Die A M D schafft hundertsechzehn Komma fünf Bilder pro Sekunde. Die R T X schafft hundertsechzehn Komma acht.',.25),
('a','Ich war kurz blinzeln.',None,.25),
('m','Also unentschieden.',None,.5),
('m','Runde zwei. Raytracing. Da verhält sich Licht im Spiel wie echtes Licht, mit Spiegelungen und Schatten.','Runde zwei. Rehträissing. Da verhält sich Licht im Spiel wie echtes Licht, mit Spiegelungen und Schatten.',.25),
('m','Hier schafft die RTX 66 Bilder und die AMD 55. Der Punkt geht an RTX.','Hier schafft die R T X sechsundsechzig Bilder und die A M D fünfundfünfzig. Der Punkt geht an R T X.',.2),
('d','Ich glänze eben.',None,.5),
('m','Runde drei. Hochrechnen. Die Karte malt ein kleines Bild und macht es mit KI groß und scharf.','Runde drei. Hochrechnen. Die Karte malt ein kleines Bild und macht es mit K I groß und scharf.',.25),
('m','Bei RTX heißt das DLSS. Bei AMD heißt es FSR.','Bei R T X heißt das D L S S. Bei A M D heißt es F S R.',.25),
('m','Im Blindtest von ComputerBase gewann DLSS in sechs von sieben Spielen.','Im Blindtest von Computer Base gewann D L S S in sechs von sieben Spielen.',.2),
('a','Aber eins hab ich gewonnen!',None,.25),
('m','Stimmt. AMD holt auf. Der Punkt geht trotzdem an RTX.','Stimmt. A M D holt auf. Der Punkt geht trotzdem an R T X.',.5),
('m','Runde vier. Der Preis.',None,.25),
('m','Am 2. Januar 2027 kostete die AMD ab 1.039 Euro. Die RTX ab 1.499 Euro.','Am zweiten Januar zweitausendsiebenundzwanzig kostete die A M D ab eintausendneununddreißig Euro. Die R T X ab eintausendvierhundertneunundneunzig Euro.',.25),
('m','Das sind 460 Euro Unterschied. Der Punkt geht an AMD.','Das sind vierhundertsechzig Euro Unterschied. Der Punkt geht an A M D.',.2),
('d','Schönheit kostet.',None,.5),
('m','Beim Speicher haben beide 16 Gigabyte. Das passt.','Beim Speicher haben beide sechzehn Gigabyte. Das passt.',.2),
('m','Aufpassen bei der kleinen RTX 5070. Die kostet ab 940 Euro und hat nur 12 Gigabyte.','Aufpassen bei der kleinen R T X fünfzig siebzig. Die kostet ab neunhundertvierzig Euro und hat nur zwölf Gigabyte.',.35),
('m','Das Ergebnis. Du willst einfach zocken und Geld sparen? Nimm AMD.','Das Ergebnis. Du willst einfach zocken und Geld sparen? Nimm A M D.',.25),
('m','Du willst Raytracing und das schönste Bild? Oder arbeitest mit KI? Nimm RTX.','Du willst Rehträissing und das schönste Bild? Oder arbeitest mit K I? Nimm R T X.',.35),
('a','Oder soll er lieber warten?',None,.2),
('m','Neue Karten sind bisher nur ein Gerücht. Ab dem 6. Januar läuft die Technikmesse CES. Dann wissen wir mehr.','Neue Karten sind bisher nur ein Gerücht. Ab dem sechsten Januar läuft die Technikmesse C E S. Dann wissen wir mehr.',.3),
('a','Und was zockst du eigentlich?',None,.35),
('m','Solitär.',None,.6),
('d','Und dafür hab ich trainiert?',None,.3),
('a','Dafür reicht ein Toaster.',None,.5),
('m','Lasst gerne ein Like und ein Follow da!',None,1.6)]
import re,difflib
ALT={10:['Ich glänze halt.'],27:['Solitär!','Na, Solitär.'],19:['Ja, Schönheit kostet.']}
n0=lambda t:re.sub(r'[^a-zäöüß0-9]','',re.sub(r'\bisch\b','ich',t.lower()).replace('%','prozent').replace('sisch','sich').replace('disch','dich').replace('fuffzig','fünfzig').replace('fuffzisch','fünfzig').replace('sauce','soße').replace('okay','ok').replace('gude','gute').replace('guude','gute').replace('1000','1.000'))
def q(h,ziele):
    h=n0(h);B=0
    for z in ziele:
        z=n0(z);r=difflib.SequenceMatcher(None,h,z).ratio()
        if h[-5:]!=z[-5:]:r-=.12   # Satzende verschluckt
        if h[:4]!=z[:4]:r-=.05
        B=max(B,r)
    return B
o='gk';os.makedirs(o,exist_ok=True);NEU=range(len(Z));Y={};LOG=[]
for i in range(len(Z)):
    s,u,a,g=Z[i];f=f'{o}/v{i:02d}.wav';y0=None
    T=[a or u]+ALT.get(i,[]);ziele=[u,*T];B=(-9,None,'','')
    if i==len(Z)-1:y0=sf.read('inf/v38.wav')[0];B=(q(hoere(y0),ziele),y0,hoere(y0),'alt')
    for r in range(8):
        x=T[r%len(T)];v=[1.0,1.04,.97][r%3]
        y=sag(s,x,[.97,1.0,1.03][r%3])
        h=hoere(y);e=q(h,ziele)
        if e>B[0]:B=(e,y,h,x)
        if e>.985 and r>=len(T)-1:break
    k=np.where(abs(B[1])>.006)[0];y=B[1][max(0,k[0]-500):k[-1]+2600].copy();y[-800:]*=np.linspace(1,0,800);y=fluessig(y,.2);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.13;Y[i]=y
    print(i,round(B[0],2),'|',u,'|',B[2],'|',round(len(y)/sr,1),flush=True)
A=[np.zeros(int(.1*sr))];p=len(A[0]);D=[]
for i,(s,u,a,g) in enumerate(Z):
    y=Y[i];sf.write(f'{o}/v{i:02d}.wav',y,sr);D.append(dict(sp=s,sc=0,txt=u,a=p/sr,b=(p+len(y))/sr));b=np.zeros(int(g*sr));A+=[y,b];p+=len(y)+len(b)
v=np.concatenate(A);sf.write(o+'/voice.wav',np.clip(v,-1,1),sr);json.dump(D,open(o+'/t.json','w'),ensure_ascii=False);subprocess.run(['python3','../lip.py'],cwd=o,check=True);print('Länge',len(v)/sr)
