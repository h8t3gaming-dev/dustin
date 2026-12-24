import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli} from '../comic.js';import {dose,mama} from '../figuren.js';
s.background=new T.Color(0x2a2030);const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g},ku=(r,c,p,x,y,z,th=.018)=>co(new T.SphereGeometry(r,20,16),c,p,x,y,z,th);
const wand=(p,f,w=20,h=14,z=-2.6)=>co(new T.PlaneGeometry(w,h),new T.MeshToonMaterial({map:cv(1024,1024,f)}),p,0,h/2-1,z,0);
/* Nullis Küche */
const R=grp(0);wand(R,g=>{g.fillStyle='#7cc9c0';g.fillRect(0,0,1024,1024);g.strokeStyle='#a9e0d8';g.lineWidth=5;for(let i=0;i<=20;i++){g.beginPath();g.moveTo(i*51.2,0);g.lineTo(i*51.2,1024);g.moveTo(0,i*51.2);g.lineTo(1024,i*51.2);g.stroke()}});boden(R,0xd9a066,20,14,2);
kb(9,1.35,1.2,0xffffff,R,0,.68,-1.95,.04,.024);kb(9.2,.16,1.35,0x8a5a3a,R,0,1.42,-1.92,.04,.022);[-3.3,-1.1,1.1,3.3].forEach(x=>{kb(1.95,1.05,.06,0xf2ead8,R,x,.72,-1.33,.04,.016);kb(.5,.06,.08,0x5a6378,R,x,1.12,-1.28,.02,.01)});
/* Hängeschrank rechts, offen */
{const H=new T.Group();H.position.set(1.95,3.75,-2.0);R.add(H);kb(1.9,1.9,.1,0xc9a26e,H,0,0,-.45,.02,.02);[[0,.95,1.9,.1],[0,-.95,1.9,.1]].forEach(([x,y,w,h])=>kb(w,h,.9,0xffffff,H,x,y,0,.02,.02));[-.95,.95].forEach(x=>kb(.1,1.9,.9,0xffffff,H,x,0,0,.02,.02));const T1=kb(.08,1.9,.95,0xffffff,H,1.25,0,.8,.02,.02);T1.rotation.y=.5}
const topf=(p,x,y,z,c)=>{zy(.42,.42,.5,c,p,x,y+.25,z,.02);zy(.45,.45,.07,c,p,x,y+.53,z,.016);ku(.07,0x23283a,p,x,y+.61,z,.012)};
topf(R,-2.2,1.5,-1.9,0xe2483d);
/* Schmutziges Geschirr */
[0,1,2,3].forEach(i=>zy(.36,.3,.07,[0xffffff,0xd5dbe8][i%2],R,-1.15+.03*(i%2),1.54+i*.09,-1.8,.014));
/* Mamas Küche */
const M=grp(40);wand(M,g=>{g.fillStyle='#ffd98a';g.fillRect(0,0,1024,1024);g.fillStyle='#f7c766';for(let i=0;i<20;i++)for(let j=0;j<20;j++){g.beginPath();g.arc(i*52+(j%2)*26,j*52,7,0,7);g.fill()}});boden(M,0xb06a48,20,14,2);
kb(9,1.35,1.2,0xc9553f,M,0,.68,-1.95,.04,.024);kb(9.2,.16,1.35,0xffffff,M,0,1.42,-1.92,.04,.022);topf(M,-2.1,1.5,-1.9,0x3f86d8);topf(M,-1.15,1.5,-2.0,0xffffff);
/* ordentlich gestapelte Dosen mit Deckel */
[[1.6,0xff8ab0],[2.75,0x4bb06a]].forEach(([x,c],q)=>[0,1,2].forEach(i=>{kb(1.0,.34,.7,0xdceefa,M,x,1.7+i*.48,-1.95,.07,.018);kb(1.08,.11,.78,c,M,x,1.91+i*.48,-1.95,.04,.016)}));
const li=[];{const c=new T.CatmullRomCurve3([-4,-2,0,2,4].map((x,i)=>new T.Vector3(x,i%2?4.75:5.2,-2.5)));co(new T.TubeGeometry(c,60,.025,6),0x2f6a45,M,0,0,0,0);for(let i=0;i<24;i++){const p=c.getPoint((i+.5)/24),m=new T.Mesh(new T.SphereGeometry(.085,12,10),new T.MeshBasicMaterial({color:[0xff6a5a,0xffffff,0x4bb06a][i%3]}));m.position.set(p.x,p.y-.1,p.z+.04);M.add(m);li.push(m)}}
/* Schrank innen */
const C=grp(80);wand(C,g=>{g.fillStyle='#a87b4c';g.fillRect(0,0,1024,1024);g.strokeStyle='#96693d';g.lineWidth=8;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,i*90);g.bezierCurveTo(300,i*90+30,700,i*90-30,1024,i*90);g.stroke()}},9,9,-1.9);boden(C,0xc99a62,9,14,4);[-3.2,3.2].forEach(x=>kb(.3,9,3.6,0x8a6038,C,x,4,-.3,.03,.024));kb(6.4,.25,3,0xc99a62,C,0,4.7,-.7,.03,.024);
const leer=(p,x,y,z,c,r=0,w=1.3)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=r;p.add(g);kb(w,.5,.9,c,g,0,.25,0,.1,.02);kb(w+.12,.1,1.0,c,g,0,.5,0,.04,.018);kb(w-.12,.02,.8,0x5a6378,g,0,.56,0,.01,0);return g};
[[-2.1,0xf3b0c4],[-2.05,0xcfe8f7],[-2.12,0xf0a35c],[-2.06,0xbfe6c4]].forEach(([x,c],i)=>leer(C,x,i*.44,-1.1,c,.08*(i%2?1:-1)));[[2.15,0xbfe6c4],[2.1,0xf5e3a0],[2.18,0xcfe8f7]].forEach(([x,c],i)=>leer(C,x,i*.44,-1.15,c,-.1*(i%2?1:-1)));
/* Haustür von Mama */
const Q=grp(120);wand(Q,g=>{g.fillStyle='#c4694a';g.fillRect(0,0,1024,1024);g.strokeStyle='#e0a486';g.lineWidth=5;for(let j=0;j<26;j++){g.beginPath();g.moveTo(0,j*40);g.lineTo(1024,j*40);g.stroke();for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*80+(j%2)*40,j*40);g.lineTo(i*80+(j%2)*40,j*40+40);g.stroke()}}},18,14,-1.5);boden(Q,0xf1f6ff,18,12,3);
kb(2.7,4.5,.2,0xffffff,Q,1.1,2.1,-1.45,.04,.026);kb(2.3,4.2,.22,0xffd98a,Q,1.1,2.05,-1.42,.02,0);kb(2.9,.18,1.3,0xb9c2cf,Q,1.1,.08,-.7,.04,.02);const TU=kb(.14,4.2,2.0,0x3a7a56,Q,2.55,2.1,-.55,.04,.024);TU.rotation.y=.35;
{const k=new T.Group();k.position.set(-1.6,4.3,-1.38);Q.add(k);co(new T.TorusGeometry(.5,.16,12,30),0x3a9157,k,0,0,0,.024);for(let i=0;i<8;i++)ku(.08,0xe2483d,k,.5*Math.cos(i*.785),.5*Math.sin(i*.785),.15,.01);kb(.4,.2,.1,0xffd23f,k,0,-.5,.17,.04,.014)}
{const B=new T.Group();B.position.set(-3.2,0,-.8);Q.add(B);zy(.3,.36,.4,0xe2483d,B,0,.2,0);[[.9,1.3,1.0],[.7,1.1,1.8],[.45,.9,2.5]].forEach(([r,h,y])=>co(new T.ConeGeometry(r,h,14),0x3a9157,B,0,y,0,.026))}
const fl=[];for(let i=0;i<60;i++){const m=new T.Mesh(new T.CircleGeometry(.05,10),new T.MeshBasicMaterial({color:0xffffff}));Q.add(m);fl.push([m,(i*1.37)%9-4.5,(i*.77)%7,.4+.1*(i%5)])}
/* Requisiten */
const tel=c=>{const g=new T.Group();s.add(g);kb(.34,.66,.09,c,g,0,0,0,.06,.018);return g},t1=tel(0x23283a),t2=tel(0xff8ab0);
const PL=new T.Group();s.add(PL);kb(1.75,2.2,.05,0xfff6e0,PL,0,0,0,.02,.022);flach(1.7,2.15,cv(680,860,g=>{g.fillStyle='#fff6e0';g.fillRect(0,0,680,860);g.textAlign='center';g.fillStyle='#e2483d';g.font='900 112px Inter';g.fillText('VERMISST',340,140);g.lineWidth=12;g.strokeStyle='#0d1017';g.fillStyle='#cfe8f7';g.beginPath();g.roundRect(140,330,400,280,40);g.fill();g.stroke();g.fillStyle='#2f6fd8';g.beginPath();g.roundRect(110,260,460,80,24);g.fill();g.stroke();g.fillStyle='#0d1017';[260,420].forEach(x=>{g.beginPath();g.arc(x,440,20,0,7);g.fill()});g.beginPath();g.arc(340,490,46,.3,2.84);g.stroke();g.font='900 62px Inter';g.fillText('Seit Ostern',340,740);}),PL,0,0,.04);
const LI=new T.Group();s.add(LI);kb(1.25,3.6,.04,0xffffff,LI,0,0,0,.02,.02);flach(1.2,3.55,cv(480,1420,g=>{g.fillStyle='#fff';g.fillRect(0,0,480,1420);g.fillStyle='#e2483d';g.font='900 58px Inter';g.textAlign='center';g.fillText('MEINE DOSEN',240,90);g.textAlign='left';g.font='800 40px Inter';['Tante Uschi','Nachbarin','Papa','Mein Sohn','Mein Sohn','Mein Sohn','Mein Sohn','Pfarrer','Mein Sohn','Mein Sohn','Mein Sohn','Mein Sohn','Mein Sohn','Mein Sohn'].forEach((t,i)=>{const y=180+i*88;g.lineWidth=6;g.strokeStyle='#0d1017';g.strokeRect(36,y-34,38,38);if(!t.startsWith('Mein')){g.strokeStyle='#3a9157';g.lineWidth=10;g.beginPath();g.moveTo(42,y-18);g.lineTo(54,y-4);g.lineTo(80,y-44);g.stroke()}g.fillStyle=t.startsWith('Mein')?'#e2483d':'#0d1017';g.fillText(t,100,y)})}),LI,0,0,.035);
/* Figuren */
const d1=dose(),d2=dose({farbe:0xf0a35c,rand:0xd9813a,fleck:true,arm:0x7a3a1a}),n=nulli(),nj=nulli({pulli:0x3f6fd8}),m=mama(),alle=[d1,d2,n,nj,m];s.add(...alle.map(x=>x.G));
const S=[[0,'wo'],[at(1,0)-.05,'froh'],[at(2,0)-.05,'jaja'],[at(3,0)-.05,'welche'],[at(4,0)-.05,'gute'],[at(5,0)-.05,'hier'],[at(5,.45),'fest'],[at(6,0)-.05,'luege'],[at(7,0)-.05,'liste'],[at(8,0)-.05,'holt'],[at(9,0)-.05,'gedacht'],[at(9,.62),'jahre'],[at(10,0)-.05,'frag'],[at(11,0)-.05,'tabu'],[E[11]+.05,'stille'],[at(12,0)-.05,'essen'],[at(12,.55),'kommt'],[at(13,0)-.05,'wer'],[at(14,0)-.05,'diedose'],[at(15,0)-.05,'mir'],[at(16,0)-.05,'tragen'],[E[16]+.2,'tuer'],[at(17,.45),'duenn'],[at(18,0)-.05,'danke'],[at(19,0)-.05,'rede'],[at(20,0)-.05,'deckel'],[E[20]+.1,'blick'],[at(21,0)-.05,'folge'],[at(21,.55),'bringt'],[at(22,0)-.08,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),v=(...i)=>i.includes(d)?o:0,L=(l,x={})=>({laune:l,t,o:0,w,...x});
 let a=L('platt',{o:v(1,3,6,13,15,18,21)}),b=L('platt',{o:v(0,2,4,7,12,14,16,17,19,20),t:t+.7}),p=L('froh',{o:v(5,8,10,22),t:t+1.1}),q=L('platt',{o:v(9,11),t:t+.3});
 alle.forEach(x=>{x.G.visible=false;x.G.rotation.set(0,0,0);x.G.scale.setScalar(1);x.K.rotation.set(0,0,.03*Math.sin(t*2.3));x.haltung('steh')});[n,nj,m].forEach(x=>{x.hand(0,-.62,.95,.15);x.hand(1,.62,.95,.15)});[d1,d2].forEach(x=>{x.hand(0,-1.0,.45,.2);x.hand(1,1.0,.45,.2)});t1.visible=t2.visible=PL.visible=LI.visible=false;
 su.intensity=1.9;he.intensity=1.6;li.forEach((x,i)=>x.visible=(Math.floor(t*2.5)+i)%4>0);d1.deckel(t<E[16]+.2);
 fl.forEach(([x,X,Y,sp])=>x.position.set(X+.2*Math.sin(t+X),((Y-t*sp)%7+7)%7,-.9));
 const zeig=(x,X,Y,Z,r=0)=>{x.G.visible=true;x.G.position.set(X,Y,Z);x.G.rotation.y=r},
 tn=()=>{n.hand(1,.66,1.98,.22,-.2);t1.visible=true;t1.position.set(.64,2.2,.2);t1.rotation.set(0,.9,-.18)},tm=()=>{m.hand(1,.72,1.95,.25,-.2);t2.visible=true;t2.position.set(40.74,2.2,.24);t2.rotation.set(0,.9,-.18)},
 MA=()=>{zeig(m,40,0,0);tm()},NU=()=>{zeig(n,0,0,0);tn()},
 nah=(x,z=5)=>cp(x,2.5,z-.25*u,x,2.05,0),dn=(x,z=4.6)=>cp(x,1.45,z+1.5-.25*u,x,.92,0);
 if(N=='wo'){MA();b.laune='wut';m.hand(0,-.75,1.3,.35);m.K.rotation.x=.05;nah(40,4.9)}
 else if(N=='froh'){NU();a.laune='froh';nah(0,5.4)}
 else if(N=='jaja'){MA();b.laune=u>.55?'wut':'platt';m.hand(0,-.85,1.6+.12*Math.sin(t*16),.35);nah(40,5.0)}
 else if(N=='welche'){NU();a.laune='skeptisch';a.lx=.9*Math.sin(t*4);nah(0,4.6)}
 else if(N=='gute'){zeig(m,39.45,0,-.3,.15);t2.visible=false;m.hand(1,.75,1.75,.75);m.hand(0,-.65,1.0,.2);PL.visible=true;PL.position.set(40.9,2.15,.55);PL.rotation.z=-.05+.02*Math.sin(t*6);b.laune='wut';cp(40.3,2.6,8.9-.3*u,40.3,2.0,0)}
 else if(N=='hier'){zeig(d1,80,0,.2);d1.hand(0,-1.05,1.75+.15*Math.sin(t*15),.3);d1.hand(1,1.05,1.75-.15*Math.sin(t*15),.3);dn(80,5.4)}
 else if(N=='fest'){zeig(d1,79.2,0,.2,.1);zeig(d2,81.15,0,-.1,-.1);p.laune='wut';q.lx=-.7;d1.hand(1,.95,1.5,.4);cp(80.17,2.1,10.0-.3*u,80.17,1.3,0)}
 else if(N=='luege'){zeig(n,-.65,0,.2);n.hand(1,.66,1.98,.22,-.2);t1.visible=true;t1.position.set(.0,2.2,.4);t1.rotation.set(0,.9,-.18);n.hand(0,-.7,1.25,.35);a.laune='skeptisch';a.lx=-.9;zeig(d1,1.95,2.88,-1.75);d1.G.scale.setScalar(.72);p.laune='wut';p.lx=-.6;d1.hand(0,-1.0,.9+.25*Math.abs(Math.sin(t*10)),.5);cp(.6,2.75,9.4-.3*u,.6,2.5,0)}
 else if(N=='liste'){zeig(m,39.45,0,-.2,.12);m.hand(1,.72,2.35,.6);m.hand(0,-.65,1.0,.2);LI.visible=true;LI.position.set(40.85,1.2+.35*(1-io(u/.4)),.5);b.laune='platt';cp(40.15,2.4,7.7-.3*u,40.15,1.75,0)}
 else if(N=='holt'){zeig(d1,80,0,.2);d1.hand(0,-.45,.75,.62);d1.hand(1,.45,.75,.62);dn(80,4.9)}
 else if(N=='gedacht'){zeig(d2,80.7,0,.1);q.lx=-.5;q.laune='platt';dn(80.7,5.0)}
 else if(N=='jahre'){zeig(d2,80.7,0,.1);q.laune='platt';dn(80.7,3.9)}
 else if(N=='frag'){zeig(d1,79.2,0,.2,.15);zeig(d2,81.15,0,-.1,-.1);p.laune='skeptisch';p.lx=.8;p.ly=.4;d1.hand(1,1.0,1.35,.4,-.6,1);q.laune='schreck';cp(80.17,2.1,9.9-.3*u,80.17,1.3,0)}
 else if(N=='tabu'){zeig(d2,80.7,0,.1);q.laune='zu';if(u>.7)q.laune='platt';dn(80.7,4.2)}
 else if(N=='stille'){zeig(d1,79.2,0,.2,.1);zeig(d2,81.15,0,-.1,.1);p.laune='schreck';p.lx=.8;q.laune='platt';q.lx=.9;cp(80.17,2.1,9.4,80.17,1.3,0)}
 else if(N=='essen'){MA();b.laune='froh';nah(40,5.3)}
 else if(N=='kommt'){MA();b.laune='froh';b.lx=.2;m.K.rotation.z=.12;nah(40,4.3)}
 else if(N=='wer'){NU();a.laune=u<.5?'skeptisch':'schreck';a.lx=u<.5?0:.4*Math.sin(t*8);n.hand(0,-.85,1.55,.35);nah(0,4.9)}
 else if(N=='diedose'){MA();b.laune='wut';nah(40,3.7)}
 else if(N=='mir'){NU();a.laune='platt';a.ly=-.4;n.K.rotation.z=.16;nah(0,4.7)}
 else if(N=='tragen'){MA();b.laune='froh';m.hand(0,-.85,1.55,.35);nah(40,4.8)}
 else if(N=='tuer'||N=='duenn'){zeig(m,121.05,.15,-.35,-.1);zeig(nj,119.0,0,.2,.25);zeig(d1,120.75,.42,.55);d1.G.scale.setScalar(.72);m.hand(0,-.95,.85,.95);m.hand(1,.4,.85,.95);b.laune='froh';p.laune='froh';a.laune='froh';a.lx=.5;nj.hand(1,.75,1.6,.35);nj.hand(0,-.75,1.6,.35);const k=N=='duenn';if(k){m.K.rotation.x=.12;b.ly=-.6;b.lx=-.2;p.ly=.6;cp(120.85,2.4,6.4-.3*u,120.85,1.35,0)}else cp(120.1,2.6,9.4-.3*u,120.1,1.5,0)}
 else if(N=='danke'){zeig(nj,119,0,.2);a.laune='froh';nj.hand(0,-.4,1.35,.55);nj.hand(1,.4,1.35,.55);nah(119,4.8)}
 else if(N=='rede'){zeig(m,121.05,.15,-.35);b.laune='platt';b.lx=-.5;cp(121.05,2.65,4.6-.25*u,121.05,2.25,0)}
 else if(N=='deckel'){zeig(m,121.05,.15,-.35);zeig(d1,121.05,.45,.55);d1.G.scale.setScalar(.72);m.hand(0,-.7,.9,.95);m.hand(1,.7,.9,.95);b.laune='wut';p.laune='schreck';cp(121.05,3.0,6.2-.3*u,121.05,1.4,0)}
 else if(N=='blick'){zeig(nj,119.1,0,.1,.1);zeig(d1,120.9,.2,.3,-.1);a.laune=p.laune='schreck';a.lx=u<.45?.9:-.9;p.lx=u<.45?-.9:.9;cp(120.05,2.3,9.2-.3*u,120.05,1.7,0)}
 else if(N=='folge'){zeig(nj,119,0,.2);nj.hand(0,-.9,2.0+.1*Math.sin(t*12),.35);a.laune='froh';nah(119,5.4)}
 else if(N=='bringt'){zeig(m,121.05,.15,-.35,-.1);zeig(nj,119.0,0,.2,.25);b.laune='wut';b.lx=-.8;m.hand(0,-.75,1.25,.35);m.hand(1,.75,1.25,.35);a.laune='skeptisch';a.lx=.8;cp(120.1,2.6,9.2-.3*u,120.1,2.0,0)}
 else{zeig(d1,80,0,.2);p.laune=t>D[22].b+.1?'zu':'platt';dn(80,4.5)}
 n.gesicht(a);nj.gesicht(a);m.gesicht(b);d1.gesicht(p);d2.gesicht(q);
},(N,u,K)=>{const f=u-.08;if(N=='wo'||N=='jaja')K(330,130,N=='wo'?'MAMA ruft an':'MAMA',N=='wo'?1:f,-3,ROT);if(N=='fest')K(290,130,'Seit OSTERN',f,-3,GELB);if(N=='jahre')K(320,130,'6 Jahre Haft',f,-3,ROT);if(N=='stille')K(440,130,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='tuer')K(210,130,'Am nächsten Tag',f,-3,GELB);if(['folge','bringt','ende'].includes(N))K(180,130,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
