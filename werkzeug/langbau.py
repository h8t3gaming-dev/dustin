# python3 langbau.py NAME VIDEO "Titel Zeile1|Zeile2"   -> lang/NAME/{yt,t1,t2}.mp4
import sys,json,subprocess as sp,numpy as np,soundfile as sf,os
import ton;from ton import G,ding,plopp,marimba
from lang import sprich
n,V,TI=sys.argv[1:4];O=f'lang/{n}/';sr=44100;R=json.load(open(O+'z.json'));N=len(R)
W,H,F=[(int(a),int(b),eval(c)) for a,b,c in [sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,r_frame_rate','-of','csv=p=0',V],text=True).strip().split(',')]][0]
# echte Schnittzeiten: größte Änderung im Untertitelbereich nahe der Zeitmarke
raw=sp.run(['ffmpeg','-v','error','-i',V,'-vf',f'crop=iw*0.8:ih*0.2:iw*0.1:ih*0.76,scale=160:24,format=gray','-f','rawvideo','-'],capture_output=True).stdout
X=np.frombuffer(raw,np.uint8).reshape(-1,24*160).astype(np.int16);DF=np.r_[0,abs(np.diff(X,axis=0)).mean(1)]
st=[]
for r in R:
    if r['i']==0:st.append(0.);continue
    a=int((r['start']-1.2)*F);b=int((r['start']+1.8)*F);k=a+int(DF[a:b].argmax());st.append(k/F)
en=st[1:]+[len(X)/F]
P=.7
def ton_bau(idx,extra,vorn=.15):
    # liefert Stimme, Liste (seg, dauer), Untertitelzeiten
    A=[];T=[];D=[];p=0
    for q,i in enumerate(idx):
        y=sf.read(O+f'{i:03d}.wav')[0];v=vorn if q==0 else .06;g=P if R[i]['txt'][-1] in '.!' else P+.25
        d=v+len(y)/sr+g;d=round(d*30)/30;b=np.zeros(int(round(d*sr)));s=int(v*sr);b[s:s+len(y)]=y[:len(b)-s];T.append((p+v,p+v+len(y)/sr,R[i]['txt']));A.append(b);D.append((i,d));p+=d
    y=sprich(extra);d=round((len(y)/sr+1.6)*30)/30;b=np.zeros(int(round(d*sr)));b[:len(y)]=y;T.append((p,p+len(y)/sr,extra));A.append(b);D.append((None,d));return np.concatenate(A),D,T
def misch(v,out):
    G.update(v=v,o=np.zeros(len(v)),d=O[:-1]);M=ton.musik(84,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],[0,None,2,None,3,None,2,None],bass=(0,),klang=marimba,lang=.35,g=.07)
    ton.fertig(M*.45);os.replace(O+'mix.wav',out)
def bild(D,out,vf,ass=None):
    os.makedirs(O+'teile',exist_ok=True);L=[];tag=os.path.basename(out)[:-4]
    for q,(i,d) in enumerate(D):
        f=O+f'teile/{tag}{q:03d}.mp4';fr=int(round(d*30))
        if i is None:a,b=en[D[q-1][0]]-1.0/F-.02,None
        else:a,b=st[i],en[i]
        if i is None:c=['-ss',f'{a:.3f}','-i',V,'-vf',f'select=eq(n\\,0),{vf},fps=30,loop=-1:1,setpts=N/30/TB']
        else:
            s=b-a-1/F;c=['-ss',f'{a+.001:.3f}','-t',f'{s+1/F:.3f}','-i',V,'-vf',f'setpts={d/(b-a):.6f}*(PTS-STARTPTS),{vf},fps=30,tpad=stop_mode=clone:stop_duration=2']
        sp.run(['ffmpeg','-y','-v','error',*c,'-an','-frames:v',str(fr),'-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',f],check=True);L.append(f'file teile/{tag}{q:03d}.mp4')
    open(O+tag+'.txt','w').write('\n'.join(L));w=O+tag+'_w.wav'
    e=['-vf',f'ass={ass}','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p'] if ass else ['-c:v','copy']
    sp.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',O+tag+'.txt','-i',w,'-map','0:v','-map','1:a',*e,'-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',out],check=True)
def zeit(t):return f'{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}'
def ass(T,teil,ges,out):
    Z=['[Script Info]\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV',
    'Style: T,Inter Black,104,&H004D241C,&H00FFFFFF,&H0,0,1,0,0,8,60,60,190','Style: P,Inter Black,58,&H00FFFFFF,&H00154FD4,&H0,0,3,16,0,8,60,60,480','Style: U,Inter Black,82,&H004D241C,&H00FFFFFF,&H0,0,1,9,0,5,80,80,0','[Events]\nFormat: Layer,Start,End,Style,Text']
    Z.append(f"Dialogue: 0,0:00:00.00,{zeit(ges)},T,{TI.replace('|',chr(92)+'N')}");Z.append(f'Dialogue: 0,0:00:00.00,{zeit(ges)},P, einfach erklärt ')
    for a,b,t in T:
        w=t.split();ch=[];c=[]
        for x in w:
            c.append(x)
            if len(' '.join(c))>=22 or x[-1] in '.!?:' and len(' '.join(c))>9:ch.append(c);c=[]
        if c:
            if ch and len(' '.join(c))<8:ch[-1]+=c
            else:ch.append(c)
        n_=sum(len(' '.join(c))+1 for c in ch);p=0
        for j,c in enumerate(ch):
            l=len(' '.join(c))+1;q0=a+(b-a)*p/n_;q1=a+(b-a)*(p+l)/n_ if j<len(ch)-1 else b+.4;p+=l
            s=' '.join(c)
            if len(s)>15:
                m=min(range(1,len(c)),key=lambda k:abs(len(' '.join(c[:k]))-len(' '.join(c[k:])))) if len(c)>1 else 0
                s=' '.join(c[:m])+'\\N'+' '.join(c[m:]) if m else s
            gr=min(82,int(82*17/max(map(len,s.split('\\N')))));Z.append(f'Dialogue: 1,{zeit(q0)},{zeit(q1)},U,{{\\pos(540,1290)\\fs{gr}}}{s}')
    open(out,'w').write('\n'.join(Z))
import re
farbe='0x'+''.join('%02x'%c for c in sp.run(['ffmpeg','-v','error','-ss','3','-i',V,'-frames:v','1','-vf','crop=4:4:iw-60:ih*0.55,scale=1:1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout[:3])
v,D,T=ton_bau(range(N),'Lasst gerne ein Like und ein Follow da. Bis zum nächsten Mal!');misch(v,O+'yt_w.wav');bild(D,O+'yt.mp4','scale=1920:1080:flags=lanczos')
vf=f'crop=iw:ih*0.755:0:0,scale=1080:-2:flags=lanczos,pad=1080:1920:0:620:color={farbe}'
os.replace(O+'yt_w.wav',O+'tt_w.wav');ass(T,1,len(v)/sr,O+'tt.ass');bild(D,O+'tt.mp4',vf,O+'tt.ass')
print('fertig',n,[sp.check_output(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',O+x+'.mp4'],text=True).strip() for x in('yt','tt')],'max Versatz',round(max(abs(a-r['start']) for a,r in zip(st,R)),2))
