import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,ku,ei,gs,grp,wolke,baum,haus,wer,ka,reset,B,arbeiter} from '../steuer.js';import {haustier} from '../figuren.js';
s.background=new T.Color(0x9fdcf5);boden(s,0xc3cad6,60,9,3.2,.02);boden(s,0x6b7488,60,12,-6,0);boden(s,0x86c86a,60,20,-22,.01);kb(60,.14,.2,0xf4f8ff,s,0,.06,-1.3,.02,.014);
[[-8,5.4,0xf2b84a],[-5.2,6.4,0x5b8fd8],[-2.4,5.6,0xe8876a],[.4,6.8,0x7fb8a8],[3.2,5.4,0xd9a066],[6,6.4,0x8fa8d8]].forEach(([x,h,c])=>haus(s,x,-13,2.6,h,c));wolke(s,-3,10.6,-15,1.2);wolke(s,3.4,11.6,-15,1);
/* Bäckerei-Schild, Baum */
baum(s,-4.2,-.2,1.2);baum(s,4.4,-.2,1.15);
const n=nulli();s.add(n.G);const TA=grp();kb(.55,.62,.35,0xe8c690,TA,0,0,0,.05,.018);[-.13,.12].forEach((x,i)=>ei(.13,.2,.12,0xd9963f,TA,x,.33,0,.014).rotation.z=.2-.4*i);
/* Parade */
const FA=['#e2483d','#ff9a2e','#ffd23f','#3fa65a','#3f7fe0','#8b5fd0'],fahne=(p,x,y,k)=>{const g=grp(x,y,0,p);zy(.035,.035,2.2,0x8a5a3a,g,0,0,0,.01);const m=flach(1.3*k,.85*k,cv(260,180,q=>{FA.forEach((f,i)=>{q.fillStyle=f;q.fillRect(0,i*30,260,30)})}),g,.68*k,.72,0);m.material.side=2;const r=new T.Mesh(new T.PlaneGeometry(1.36*k,.91*k),new T.MeshBasicMaterial({color:0x0d1017,side:2}));r.position.set(.68*k,.72,-.02);g.add(r);return g};
const PA=grp(0,0,-4.6),LE=[...Array(9)].map((_,i)=>{const f=nulli({haut:[0xf2b48c,0xc98a5f,0xf6c6a0,0x9a6242,0xe8a078][i%5],pulli:[0xff5da2,0x7be08f,0xffd23f,0x7fd8ff,0xff8a3a,0xb98cff][i%6],hose:[0x34476b,0x8b5fd0,0x2a8a7a][i%3]});PA.add(f.G);f.G.position.set(-5+i*1.3,0,-(i%2)*1.5);const w=i%3;if(w==0)fahne(f.G,.75,2.5,1);if(w==1){const h=co(new T.ConeGeometry(.34,.7,16),[0xffd23f,0xff5da2,0x7fd8ff][i%3],f.K,0,1.45,0,.018);ku(.12,0xffffff,h,0,.38,0,.012)}return f});
const WG=grp(-6.5,0,-2.8,PA);kb(3.6,1.5,2,0xff5da2,WG,0,1.1,0,.1,.03);[-1,1].forEach(q=>{kb(1.0,1.5,.9,0x23283a,WG,q*1.0,2.6,0,.08,.024);[.35,-.3].forEach((y,i)=>{const m=zy(.3-.08*i,.3-.08*i,.06,0x5b6684,WG,q*1.0,2.65+y,.47,.014);m.rotation.x=Math.PI/2})});schild(3.0,.6,'#ffffff',[['LAUTER!',150,.8]],WG,0,1.15,1.02);
const KO=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(.12,.12),new T.MeshBasicMaterial({color:parseInt(FA[i%6].slice(1),16),side:2}));s.add(m);return m});
/* Tänzerin f */
const f=nulli({haut:0xf6c6a0,pulli:0xff5da2,hose:0x8b5fd0,schuh:0xffd23f});s.add(f.G);{[[0,1.1,.4],[-.36,.95,.32],[.36,.95,.32],[-.56,.6,.28],[.56,.6,.28],[-.58,.22,.25],[.58,.22,.25]].forEach(([x,y,r],i)=>ku(r,[0x3f7fe0,0x8b5fd0][i%2],f.K,x,y,-.17,.02))}const FF=fahne(s,0,0,1.1);
/* Jürgen mit Hundemaske */
const j=nulli({haut:0x7f8cab,pulli:0x3f86d8,hose:0x34476b});s.add(j.G);{const K=j.K;[-1,1].forEach(q=>{const o=grp(q*.5,.95,0,K);o.rotation.z=q*.55;ei(.17,.42,.11,0x4a5472,o,0,-.22,.06,.02);o.scale.setScalar(1)});const sn=ei(.12,.085,.08,0x14161f,K,0,.45,.55,.014);co(new T.TorusGeometry(.33,.065,10,28),0xe2483d,j.G,0,1.66,.03,.016).rotation.x=1.5;const m=zy(.15,.15,.04,0xffd23f,j.G,0,1.42,.42,.014);m.rotation.x=1.45}
/* echter Hund */
const h=haustier({katze:false,fell:0xe0b070,dunkel:0x8a5a3a,band:0x3f86d8});s.add(h.G);
/* Liste, die sich ausrollt, Klemmbrett, Stöckchen */
const KB=grp();kb(.75,1.0,.06,0x8a5a3a,KB,0,0,0,.03,.016);flach(.64,.86,cv(256,344,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,256,344);g.fillStyle='#0d1017';for(let i=0;i<9;i++){g.strokeStyle='#0d1017';g.lineWidth=5;g.strokeRect(22,20+i*35,20,20);g.fillRect(56,25+i*35,170-(i%3)*30,10)}}),KB,0,0,.04);
const LI=grp(),LB=flach(1.15,8,cv(460,3200,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,460,3200);g.textAlign='left';for(let i=0;i<54;i++){g.strokeStyle='#0d1017';g.lineWidth=6;g.strokeRect(26,20+i*58,34,34);g.fillStyle='#0d1017';g.font='800 40px Inter';g.fillText('Nr. '+(i+1),84,52+i*58);g.fillStyle='#c9cfdc';g.fillRect(200,30+i*58,210-(i%4)*32,16)}}),LI,0,-4,0);LB.material.side=2;const LR=zy(.2,.2,1.3,0xfffaf0,LI,0,-8,.05,.02);LR.rotation.z=Math.PI/2;
const SK=grp();{const m=zy(.075,.095,1.15,0x8a5a2f,SK,0,0,0,.018);m.rotation.z=Math.PI/2;const a=zy(.04,.05,.36,0x8a5a2f,SK,.2,.16,0,.014);a.rotation.z=-.6}
const S=[[0,'geh'],[at(0,.72),'allein'],[E[0]+.06,'bass'],[at(1,0)-.05,'los'],[E[1]+.05,'schwall'],[at(2,0)-.05,'hi'],[at(3,0)-.05,'garnicht'],[at(4,0)-.05,'liste'],[at(5,0)-.05,'park'],[at(6,0)-.05,'boah'],[E[6]+.08,'ruhe'],[at(7,0)-.03,'wuff'],[E[7]+.04,'schreck'],[at(9,0)-.05,'wuff2'],[at(10,0)-.05,'hat'],[at(11,0)-.05,'spielen'],[at(12,0)-.05,'alt'],[at(13,0)-.05,'wuff3'],[at(14,0)-.05,'nagut'],[at(14,.35),'hol'],[E[14]+.02,'wurf'],[at(15,0)-.05,'hinter'],[E[15]+.05,'still'],[at(16,0)-.05,'folge'],[at(17,0)-.12,'zurueck'],[E[17]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w},b={laune:'froh',t:t+1.7,o:sp=='f'?o:0,w},c={laune:'froh',t:.4,o:sp=='j'?Math.min(1,o*1.5):0,w:.5};
 reset(n,t);reset(f,t+1);reset(j,t+2);h.G.visible=TA.visible=f.G.visible=FF.visible=j.G.visible=KB.visible=LI.visible=SK.visible=false;n.G.position.set(-1.05,0,1.2);f.G.position.set(1.0,0,1.2);j.G.position.set(1.05,0,1.2);const da=!['geh','allein'].includes(N);PA.visible=da;PA.position.x=.1*Math.sin(t);
 KO.forEach((m,i)=>{m.visible=da;const q=(t*.22+i*.137)%1;m.position.set(-4+(i*1.37)%8+.3*Math.sin(t*2+i),6.6-6.4*q,-2.2+(i%4)*.7);m.rotation.set(t*3+i,t*2+i,0)});
 LE.forEach((p,i)=>{reset(p,t+i);p.G.position.set(-5+i*1.3,.2*Math.abs(Math.sin(t*6.6+i)),-(i%2)*1.5);p.G.rotation.z=.08*Math.sin(t*6.6+i);p.hand(0,-.7,2.0+.3*Math.sin(t*6.6+i),.3);p.hand(1,.7,2.0+.3*Math.cos(t*6.6+i),.3);p.gesicht({laune:'froh',t:t+i*.7,o:.3+.3*Math.sin(t*7+i),w:.4})});
 const nah=(z=5.6)=>ka([n.G.position.x,2.7,1.2+z,n.G.position.x,2.1,1.2],u),fr=(z=5.6)=>{f.G.visible=true;ka([f.G.position.x,2.7,1.2+z,f.G.position.x,2.15,1.2],u)},jn=(z=5)=>{j.G.visible=true;ka([1.05,2.6,1.2+z,1.05,2.15,1.2],u,.5)},beb=(q=.09)=>{const e=Math.exp(-u*7)*q;return[e*Math.sin(u*80),e*Math.cos(u*67)]};
 f.G.position.y=.07*Math.abs(Math.sin(t*6.6));
 if(N=='geh'){a.laune='froh';n.G.position.set(-1.5+.55*u,.05*Math.abs(Math.sin(t*8)),1.2);n.G.rotation.y=.5;n.haltung('geh',t);ka([0,3.0,10.6,0,2.4,0],u,.4)}
 else if(N=='allein'){a.laune='zu';n.G.position.x=0;n.K.rotation.z=.05*Math.sin(t*2);nah(5.2)}
 else if(N=='bass'){a.laune='skeptisch';a.lx=-1;n.G.position.x=.4;PA.position.x=-14+4*u;const e=Math.abs(Math.sin(t*6.6))*.05;ka([.1,2.9+e,9.6,.1,2.4+e,0],0)}
 else if(N=='los'){a.laune='schreck';a.lx=-.9;n.G.position.x=.6;PA.position.x=mix(-9,0,io(u/.9));ka([0,3.2,10.4,0,2.6,-1.5],u,.5)}
 else if(N=='schwall'){a.laune='schreck';n.G.position.x=0;n.G.rotation.y=u*9;nah(5.6)}
 else if(N=='hi'){f.hand(0,-.8,2.1+.15*Math.sin(t*14),.35);KB.visible=true;f.hand(1,.55,1.45,.7);fr(5)}
 else if(N=='garnicht'){a.laune='platt';nah(4.8)}
 else if(N=='liste'){f.G.visible=LI.visible=true;f.hand(0,-.45,2.75,.6);f.hand(1,.75,2.6,.4);b.laune='froh';a.laune='schreck';a.lx=.8;a.ly=-.4;const q=io(cl((u-.25)/.75));LI.position.set(.08,2.75,1.95);LB.scale.y=Math.max(.02,.36*q);LB.position.y=-4*.36*q;LR.position.y=-8*.36*q;LR.rotation.x=u*14;ka([0,3.0,10.2,0,2.35,1.2],u)}
 else if(N=='park'){a.laune='skeptisch';n.hand(1,.8,1.9,.4,-.4,1);nah(5)}
 else if(N=='boah'){b.laune='schreck';f.hand(0,-.42,1.5,.6);f.hand(1,.85,2.0,.35);f.K.rotation.z=.1*Math.sin(t*9);fr(4.6)}
 else if(N=='ruhe'){a.laune='platt';nah(4.6)}
 else if(N=='wuff'){j.G.visible=true;const q=io(u/.12);j.G.position.y=mix(-2.6,0,q);j.hand(0,-.85,2.1,.6);j.hand(1,.85,2.1,.6);const[x,y]=beb(.16);ka([1.05+x,2.5+y,1.2+3.9,1.05+x,2.2+y,1.2],0)}
 else if(N=='schreck'){j.G.visible=true;const q=cl(u/.4);n.G.position.y=1.3*Math.sin(Math.PI*q);n.G.rotation.z=.25*Math.sin(Math.PI*q);n.hand(0,-.85,2.5,.2);n.hand(1,.85,2.5,.2);a.laune='schreck';const[x,y]=beb();ka([x,3.0+y,9.8,x,2.4+y,1.2],0)}
 else if(N=='wuff2'){j.K.rotation.z=.16*Math.sin(t*13);const[x,y]=beb(.12);j.G.visible=true;ka([1.05+x,2.5+y,5.4,1.05+x,2.15+y,1.2],0)}
 else if(N=='hat'){a.laune='skeptisch';a.lx=.9;j.G.visible=true;j.G.rotation.y=-.35;c.lx=-.7;n.hand(1,.75,1.85,.4,-.6,1);ka([0,2.8,9.2,0,2.1,1.2],u)}
 else if(N=='spielen'){b.laune='froh';f.hand(1,.8,1.9,.4);fr(4.8)}
 else if(N=='alt'){a.laune='wut';n.hand(0,-.85,2.0+.1*Math.sin(t*18),.3);n.hand(1,.85,2.0+.1*Math.cos(t*18),.3);nah(5)}
 else if(N=='wuff3'){j.haltung('knie');j.G.position.y=-.28;j.hand(0,-.32,1.35,.55);j.hand(1,.32,1.35,.55);j.K.rotation.z=.2;jn(4.6)}
 else if(N=='nagut'||N=='hol'){a.laune=N=='hol'?'froh':'platt';SK.visible=true;const q=N=='hol'?1:0;n.hand(1,.8,2.3+.1*q*Math.sin(t*10),.4);SK.position.set(-.25,2.5+.1*q*Math.sin(t*10),1.7);SK.rotation.z=.4;j.G.visible=true;j.haltung('knie');j.G.position.y=-.28;j.hand(0,-.32,1.35,.55);j.hand(1,.32,1.35,.55);c.lx=-.7;c.ly=.8;j.K.rotation.z=.15*Math.sin(t*8);ka([0,2.9,9.4,0,2.2,1.2],u)}
 else if(N=='wurf'){SK.visible=true;const q=cl(u/.45);SK.position.set(mix(-.25,7,q),2.5+2.2*Math.sin(Math.PI*.55*q),mix(1.7,.4,q));SK.rotation.z=u*16;n.hand(1,.95,1.7,.8);a.laune='froh';a.lx=.9;j.G.visible=true;const p=cl((u-.28)/.6);j.G.position.set(mix(1.05,8,p*p),.16*Math.abs(Math.sin(t*16)),1.2);j.G.rotation.y=p>0?1.1:-.2;j.haltung('geh',t*2.4);j.hand(0,-.4,1.3,.7);j.hand(1,.4,1.3+.2*Math.sin(t*16),.7);c.lx=.9;ka([0,2.9,9.8,0,2.3,1.2],0)}
 else if(N=='hinter'){a.laune='schreck';a.lx=.9;nah(4.8)}
 else if(N=='still'){a.laune='platt';a.lx=0;nah(4.3)}
 else if(N=='lach'){a.laune='zu';a.o=Math.max(a.o,.35+.4*Math.abs(Math.sin(t*13)));n.G.position.y=.05*Math.abs(Math.sin(t*13));n.K.rotation.z=.08*Math.sin(t*13);n.hand(0,-.18,1.05,.55);n.hand(1,.2,1.05,.55);nah(5)}
 else if(N=='folge'){a.laune='froh';n.G.position.x=-.1;n.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);nah(6.6)}
 else{a.laune='schreck';a.lx=.8;j.G.visible=SK.visible=true;const q=io(u/.22);j.G.position.set(mix(4,1.05,q),0,1.2);j.G.rotation.y=-.2;SK.position.set(j.G.position.x-.02,1.93,1.95);SK.rotation.z=0;j.K.rotation.z=0;ka([0,2.8,9.2,0,2.15,1.2],u)}
 LI.visible=N=='liste';KB.visible=N=='hi';KB.position.set(f.G.position.x+.5,1.65,2.0);KB.rotation.set(-.2,0,.08);
 n.gesicht(a);f.gesicht(b);j.gesicht(c);
},(N,u,K)=>{const f=u-.12;if(N=='bass')K(300,90,'BUMM BUMM',u,-3,PINK);if(N=='liste')K(210,90,'84 Geschlechter',f,-3,GELB+'font-size:84px');if(N=='ruhe'||N=='still')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='wuff'||N=='wuff2')K(300,80,'WUFF!',u,-5,ROT+'font-size:150px');if(N=='alt')K(400,90,'50!',f,-3,ROT+'font-size:110px');if(N=='wurf')K(330,90,'Und weg.',u-.5,-3,GRUEN+'font-size:88px');if(N=='lach')K(300,90,'3 Tage lang',f,-3,GELB);if(['folge','zurueck','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
