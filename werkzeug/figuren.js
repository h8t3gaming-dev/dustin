// Gelungene Figuren zum Wiederverwenden, alle im Comic-Look aus comic.js
import {T,cl,io,mix,kasten} from './figur.js';import {TM,co,gesichtsteile} from './comic.js';
const ell=(p,c,x,y,z,a,b,d,th=.02)=>{const m=co(new T.SphereGeometry(1,32,24),c,p,x,y,z,0);m.scale.set(a,b,d);if(th){const k=new T.Mesh(new T.SphereGeometry(1,32,24),new T.MeshBasicMaterial({color:0x0d1017,side:T.BackSide}));k.scale.set(1+th*1.3/a,1+th*1.3/b,1+th*1.3/d);m.add(k)}return m};
// Sitzendes Haustier von vorn (katze:true oder Hund). hand(i,x,y,z) = Vorderpfote, gesicht(...) wie nulli, schwanz(t), n.K = Kopfgruppe
export function haustier({katze=true,fell=0x8d95ad,dunkel=0x5a6078,hell=0xf6f3ea,innen=0xf0a3ab,band=null}={}){
 const G=new T.Group(),K=new T.Group();K.position.y=1.0;G.add(K);
 const a=katze?.66:.6,b=.56,c=.5,cy=.5,z=(x,y,o=0)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2))+o;
 ell(K,fell,0,cy,0,a,b,c,.026);
 co(new T.LatheGeometry([[.001,0],[.5,0],[.6,.18],[.52,.62],[.34,1.05],[.001,1.2]].map(p=>new T.Vector2(...p)),36),fell,G,0,0,0,.026);
 ell(G,hell,0,.62,.3,.3,.42,.2,0);
 [-1,1].forEach(s=>ell(G,fell,s*.46,.17,.2,.24,.2,.36,.018));
 if(katze){[-1,1].forEach(s=>{const o=co(new T.ConeGeometry(.24,.46,4),fell,K,s*.4,1.1,-.02,.02);o.rotation.set(0,Math.PI/4,0);const og=new T.Group();K.add(og);og.position.copy(o.position);K.remove(o);o.position.set(0,0,0);og.add(o);og.rotation.z=-s*.32;og.scale.z=.6;const i=new T.Mesh(new T.ConeGeometry(.13,.28,3),new T.MeshBasicMaterial({color:innen}));i.scale.z=.1;i.position.set(0,-.04,.21);og.add(i);(K.oh=K.oh||[]).push(og);
   for(let j=0;j<3;j++){const w=co(new T.CapsuleGeometry(.008,.34,3,6),0x0d1017,K,s*.52,.3-.07*j,.36,0);w.rotation.z=Math.PI/2+s*(.22-.2*j)}});
  [[-.13,.2],[0,.26],[.13,.2]].forEach(([x,l])=>{const m=co(new T.CapsuleGeometry(.028,l,4,8),dunkel,K,x,.98,z(x,.98)-.035,0);m.rotation.x=-1.0})}
 else{[-1,1].forEach(s=>{const og=new T.Group();og.position.set(s*.5,.92,0);K.add(og);const o=ell(og,dunkel,s*.1,-.32,.04,.17,.4,.13,.02);o.rotation.z=s*.16;(K.oh=K.oh||[]).push(og)});const f=ell(K,dunkel,.215,.62,z(.215,.62)-.055,.25,.25,.07,0);f.rotation.set(-.06,.4,0)}
 const m=ell(K,hell,0,.3,z(0,.3)-.062,.27,.18,.075,0);m.rotation.x=.25;
 const n=co(new T.SphereGeometry(.075,20,16),katze?0xe8788a:0x14161e,K,0,.45,z(0,.45)+.035,.012);n.scale.set(katze?.9:1.35,katze?.7:.95,.8);
 if(band!=null)co(new T.TorusGeometry(.36,.06,10,30),band,G,0,1.02,.03,.016).rotation.x=1.5;
 const rohr=(cc,r)=>{let q=null;const mt=TM(cc),kt=new T.ShaderMaterial();return pts=>{if(q){q.traverse(o=>o.geometry&&o.geometry.dispose());G.remove(q)}q=co(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),18,r,10),mt,G,0,0,0,.018)}};
 const pf=[-1,1].map(s=>{const t=rohr(fell,.12),h=new T.Group();G.add(h);ell(h,hell,0,0,0,.17,.14,.19,.018);[-.06,.06].forEach(x=>{const l=new T.Mesh(new T.PlaneGeometry(.018,.09),new T.MeshBasicMaterial({color:0x0d1017}));l.position.set(x,.0,.2);h.add(l)});const kr=[-.1,0,.1].map(x=>{const e=co(new T.ConeGeometry(.026,.15,8),0xffffff,h,x,.17,.06,.01);e.visible=false;return e});return{s,t,h,kr}});
 const hand=(i,x,y,zz,rz=0,kralle=0)=>{const p=pf[i],S=[p.s*.3,.86,.12];p.t([S,[mix(S[0],x,.5)+p.s*.06,mix(S[1],y,.5),mix(S[2],zz,.5)+.08],[x,y,zz]]);p.h.position.set(x,y,zz);p.h.rotation.z=rz;p.kr.forEach(k=>k.visible=!!kralle)};
 const sr=rohr(katze?fell:dunkel,katze?.085:.075),schwanz=(t,q=1)=>{const w=Math.sin(t)*q;sr([[.35,.2,-.35],[.8,.22,-.3],[1.0+.1*w,.5,-.25],[.95+.3*w,.95,-.25]])};
 const steh=()=>{hand(0,-.2,.12,.58);hand(1,.2,.12,.58)};steh();schwanz(0);
 const gesicht=gesichtsteile(K,z,fell);gesicht({});return{G,K,gesicht,hand,steh,schwanz}}
// Socke mit Bündchen, Ferse, Spitze und Schuhen. streifen = Farben am Schaft, loch = sichtbares Loch
import {frucht} from './comic.js';
export function socke({farbe=0x3f86d8,akzent=0xffd23f,arm=0x2a5a9a,streifen=[],loch=false,schuh=0xffffff}={}){
 const f=frucht({prof:[[.3,-.42],[.43,-.3],[.45,0],[.45,.5],[.47,1.02]],haut:farbe,arm,schuh,tief:.85,bein:.42,schulter:.05,glatt:1}),K=f.K;
 const e=(c,x,y,z,a,b,d,th=.026)=>{const g=new T.SphereGeometry(1,28,20);g.scale(a,b,d);return co(g,c,K,x,y,z,th)};
 e(farbe,.38,-.22,.04,.52,.26,.34);e(akzent,.72,-.22,.05,.24,.235,.315,.02);e(akzent,-.24,-.26,.0,.25,.2,.32,.02);
 for(let i=0;i<3;i++){const g=new T.TorusGeometry(.47,.085,12,36);g.rotateX(Math.PI/2);g.scale(1,1.1,.86);co(g,i%2?farbe:akzent,K,0,1.04+i*.12,0,.02)}
 const g=new T.CircleGeometry(.44,32);g.rotateX(-Math.PI/2);g.scale(1,1,.84);co(g,0x14161f,K,0,1.33,0,0);
 streifen.forEach((c,i)=>{const g=new T.CylinderGeometry(.468,.468,.085,36,1,true);g.scale(1,1,.86);co(g,c,K,0,.93-i*.0,0,0);});
 if(loch){const h=new T.Mesh(new T.CircleGeometry(.13,18),new T.MeshBasicMaterial({color:0x0d1017}));h.position.set(.6,-.17,.365);h.scale.set(1.1,.8,1);K.add(h);const z=new T.Mesh(new T.CircleGeometry(.07,18),new T.MeshBasicMaterial({color:0xe8b894}));z.position.set(.61,-.19,.37);K.add(z)}
 return f}
// Fass mit Gesicht: n.voll(k) bläst die Backen auf (0..1). fassfest() ist ein Fass ohne Gesicht
import {gesichtsteile as gt2} from './comic.js';
const ringe=(p,c,ys,r=.55)=>ys.forEach(y=>{co(new T.TorusGeometry(r,.045,10,36),c,p,0,y,0,.014).rotation.x=Math.PI/2});
const tropf=(p,y,r=.565)=>{const c=0xc9701a;co(new T.CylinderGeometry(r,r,.14,36),c,p,0,y,0,.018);[[-.5,.16],[-.2,.08],[.1,.2],[.42,.1],[.7,.24],[-.85,.22]].forEach(([w,l])=>co(new T.CapsuleGeometry(.055,l,4,10),c,p,r*.985*Math.sin(w),y-.07-l/2,r*.985*Math.cos(w),0))};
export function fassfest(p,x,y,z,c=0x5f86b8,sirup=false){const G=new T.Group();G.position.set(x,y,z);p.add(G);co(new T.CylinderGeometry(.54,.54,1.24,36),c,G,0,.62,0,.024);ringe(G,c,[.08,.42,.82,1.18]);const l=co(new T.CylinderGeometry(.46,.46,.03,30),0x2c3040,G,0,1.24,0,0);if(sirup)tropf(G,1.16);return G}
export function fass({farbe=0x3f86d8,arm=0x2a3550,schuh=0xffffff}={}){const f=frucht({prof:[[.54,-.24],[.54,1.12]],haut:farbe,arm,schuh,tief:1,bein:.34,glatt:0,schulter:.05}),K=f.K;ringe(K,farbe,[-.2,.02,1.1]);tropf(K,1.1);co(new T.CylinderGeometry(.44,.44,.03,30),0x2c3040,K,0,1.18,0,0);
 const b=[-1,1].map(s=>{const g=new T.SphereGeometry(1,20,16);g.scale(.17,.15,.13);const m=co(g,farbe,K,s*.34,.27,.4,.02);return m});f.voll=k=>{b.forEach((m,i)=>{m.visible=k>.02;m.scale.setScalar(Math.max(.01,k))});K.scale.set(1+.12*k,1,1+.12*k)};f.voll(0);return f}
// Pfannkuchenstapel mit Gesicht auf einem Teller
export function pfannkuchen(gesicht=true){const G=new T.Group();co(new T.CylinderGeometry(1.05,.8,.1,40),0xffffff,G,0,.05,0,.022);for(let i=0;i<6;i++)co(new T.CylinderGeometry(.76-.012*(i%2),.76-.012*(i%2),.17,40),i%2?0xe9a94c:0xf3bd66,G,.02*Math.sin(i*2),.19+i*.18,0,.02);const c=0xb8601a;co(new T.CylinderGeometry(.6,.62,.05,36),c,G,0,1.2,0,.014);[[-.9,.3],[-.55,.12],[.62,.2],[.95,.45],[1.3,.2]].forEach(([w,l])=>co(new T.CapsuleGeometry(.07,l,4,10),c,G,.775*Math.sin(w),1.14-l/2,.775*Math.cos(w),0));const g=new T.BoxGeometry(.3,.12,.3);co(g,0xffec8a,G,.05,1.28,.05,.018).rotation.y=.5;
 const F=new T.Group();F.position.y=.12;G.add(F);const h=gesicht?gt2(F,(x,y,o=0)=>Math.sqrt(.79*.79-x*x)+o,0xf3bd66):null;return{G,gesicht:h}}
// Hamster, steht auf zwei Beinen. lauf(t) Beine rennen, hand(i,x,y,z) Pfoten, hut:true = Strohhut
export function hamster({fell=0xe8a04e,hell=0xfff3dc,rosa=0xf29aa5,hut=false}={}){
 const G=new T.Group(),K=new T.Group();K.position.y=.62;G.add(K);const a=.68,b=.62,c=.54,cy=.5,z=(x,y,o=0)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2))+o;
 ell(G,fell,0,.55,0,.6,.5,.5,.026);ell(G,hell,0,.5,.3,.36,.36,.23,0);ell(K,fell,0,cy,0,a,b,c,.026);
 [-1,1].forEach(s=>{ell(K,fell,s*.44,1.06,-.05,.2,.21,.09,.02);ell(K,rosa,s*.44,1.06,.02,.12,.13,.04,0);ell(K,hell,s*.4,.26,.27,.22,.2,.16,0)});
 const m=ell(K,hell,0,.3,z(0,.3)-.062,.3,.19,.075,0);m.rotation.x=.25;const n=co(new T.SphereGeometry(.06,20,16),rosa,K,0,.45,z(0,.45)+.03,.012);n.scale.set(1.15,.8,.8);
 [-.035,.035].forEach(x=>{const q=co(new T.BoxGeometry(.062,.1,.03),0xffffff,K,x,.135,z(0,.2)+.035,.008)});
 if(hut){const h=new T.Group();h.position.set(0,1.08,0);h.rotation.z=.12;K.add(h);co(new T.CylinderGeometry(.62,.62,.05,30),0xf2d06b,h,0,0,0,.018);co(new T.CylinderGeometry(.3,.36,.3,30),0xf2d06b,h,0,.16,0,.018);co(new T.CylinderGeometry(.365,.37,.08,30),0xe2483d,h,0,.07,0,0)}
 const fu=[-1,1].map(s=>ell(G,rosa,s*.27,.06,.25,.17,.09,.25,.018)),pf=[-1,1].map(s=>{const g=new T.Group();G.add(g);ell(g,fell,-s*.1,.07,-.06,.16,.13,.13,.018);ell(g,rosa,0,0,.05,.09,.09,.09,.016);return g});
 const hand=(i,x,y,zz)=>pf[i].position.set(x,y,zz),steh=()=>{hand(0,-.34,.6,.5);hand(1,.34,.6,.5);fu.forEach((f,i)=>f.position.set((i?1:-1)*.27,.06,.25));G.rotation.z=0;K.position.y=.62},
 lauf=(t,v=26)=>{const q=Math.sin(t*v);fu[0].position.set(-.27+.22*q,.08+.16*Math.max(0,Math.cos(t*v)),.25);fu[1].position.set(.27-.22*q,.08+.16*Math.max(0,-Math.cos(t*v)),.25);hand(0,-.42-.16*q,.62+.12*q,.45);hand(1,.42-.16*q,.62-.12*q,.45);K.position.y=.62+.035*Math.abs(q)};steh();
 const gesicht=gesichtsteile(K,z,fell);gesicht({});return{G,K,gesicht,hand,steh,lauf}}
// Runder Keks (chips:true) oder Knopf aus Lebkuchen (loecher:true), flach mit Armen und Beinen
export function keks({farbe=0xe3a857,arm=0x7a4a2a,chips=true,loecher=false,schuh=0xffffff}={}){
 const r=.82,cy=.45,p=[];for(let i=0;i<=36;i++){const w=-Math.PI/2+i/36*Math.PI;p.push([r*Math.cos(w)+.001,cy+r*Math.sin(w)])}
 const f=frucht({prof:p,haut:farbe,arm,schuh,tief:.36,bein:.4,schulter:.12,glatt:0}),K=f.K,z=(x,y)=>.36*Math.sqrt(Math.max(.01,r*r-x*x-(y-cy)**2));
 if(chips)[[-.5,.95,.1],[.05,1.1,.085],[.55,.85,.09],[-.62,.3,.09],[.6,.25,.1],[-.38,-.12,.09],[.1,-.2,.1],[.45,-.05,.07]].forEach(([x,y,q])=>{const m=co(new T.SphereGeometry(q,14,10),0x5a3320,K,x,y,z(x,y),.012);m.scale.z=.5});
 if(loecher){const c=q=>new T.MeshBasicMaterial({color:q});for(let i=0;i<22;i++){const w=i/22*6.283,x=.7*Math.cos(w),y=cy+.7*Math.sin(w);const m=co(new T.SphereGeometry(.05,10,8),0xffffff,K,x,y,z(x,y),.008);m.scale.z=.5}
  [[-.2,1.07],[.2,1.07],[-.45,.18],[.45,.18]].forEach(([x,y])=>{const a=new T.Mesh(new T.CircleGeometry(.1,24),c(0x5a3018));a.position.set(x,y,z(x,y)+.02);K.add(a);const b=new T.Mesh(new T.CircleGeometry(.075,24),c(0x0d1017));b.position.set(x,y,z(x,y)+.026);K.add(b)});const fa=co(new T.CapsuleGeometry(.022,.4,4,8),0xe2483d,K,0,1.07,z(0,1.07)+.05,.008);fa.rotation.z=Math.PI/2}
 return f}
// Garnrolle mit Lesebrille und Nadel
export function garnrolle({farbe=0x8b4fb8,arm=0x5a2f86}={}){const f=frucht({prof:[[.52,-.28],[.52,1.06]],haut:farbe,arm,schuh:0xffffff,tief:1,bein:.42,glatt:0,schulter:.0}),K=f.K;
 for(let i=0;i<4;i++){co(new T.TorusGeometry(.523,.02,8,40),arm,K,0,-.22+i*.09,0,0).rotation.x=1.571}for(let i=0;i<2;i++)co(new T.TorusGeometry(.523,.02,8,40),arm,K,0,.99+i*.05,0,0).rotation.x=1.571;
 [-.36,1.16].forEach(y=>{co(new T.CylinderGeometry(.7,.7,.18,40),0xe0ac66,K,0,y,0,.024)});co(new T.CylinderGeometry(.16,.16,.02,24),0x4a2a18,K,0,1.26,0,0);
 [-1,1].forEach(s=>{const m=co(new T.TorusGeometry(.165,.02,8,30),0xffd23f,K,s*.2,.5,.55,.006);m.scale.y=.62;m.rotation.y=s*.3});
 const n=new T.Group();n.position.set(.34,1.5,.1);n.rotation.z=-.35;K.add(n);co(new T.CylinderGeometry(.018,.018,.75,8),0xd5dbe8,n,0,0,0,.01);co(new T.SphereGeometry(.08,14,10),0xff3d5e,n,0,.4,0,.012);return f}
// Gans mit Schal: hand(i,x,y,z,rz) = Flügel, gesicht wie nulli (Mund sitzt auf dem Schnabel)
export function gans({fell=0xffffff,schal=0xe2483d}={}){const G=new T.Group(),K=new T.Group();K.position.y=1.42;G.add(K);const a=.5,b=.47,c=.44,cy=.52,
 kopf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),sn=(x,y)=>{const q=1-(x/.33)**2-((y-.27)/.17)**2;return q>0?.36+.3*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kopf(x,y),sn(x,y))+o;
 ell(G,fell,0,.72,-.05,.74,.6,.6,.026);ell(G,0xf0f0ea,0,.68,.28,.45,.4,.3,0);const sw=co(new T.ConeGeometry(.28,.6,12),fell,G,.62,.95,-.35,.02);sw.rotation.z=-1.0;
 co(new T.CylinderGeometry(.21,.3,.75,24),fell,G,0,1.38,0,.024);ell(K,fell,0,cy,0,a,b,c,.026);ell(K,0xf59a23,0,.27,.36,.33,.17,.3,.02);
 [[-.08,.25],[.04,-.1],[.14,-.45]].forEach(([x,r])=>{const q=co(new T.CapsuleGeometry(.03,.16,4,8),fell,K,x,1.02,0,.016);q.rotation.z=r});
 co(new T.TorusGeometry(.27,.1,12,28),schal,G,0,1.36,.0,.02).rotation.x=1.5;const e=co(new T.CapsuleGeometry(.085,.35,6,12),schal,G,.16,1.08,.45,.018);e.rotation.set(-.35,0,.15);
 [-1,1].forEach(s=>{co(new T.CylinderGeometry(.05,.05,.25,10),0xf59a23,G,s*.24,.15,.05,.014);ell(G,0xf59a23,s*.27,.05,.2,.19,.06,.26,.016)});
 const fl=[-1,1].map(s=>{const g=new T.Group();G.add(g);const m=ell(g,0xf0f0ea,0,-.02,0,.2,.42,.13,.02);[-.1,0,.1].forEach((x,i)=>ell(g,0xf0f0ea,x,.32+.06*(i%2),0,.075,.16,.07,.014));return g});
 const hand=(i,x,y,zz,rz=0)=>{fl[i].position.set(x,y,zz);fl[i].rotation.z=rz},steh=()=>{hand(0,-.72,.75,.1,Math.PI-.25);hand(1,.72,.75,.1,Math.PI+.25)};steh();
 const gesicht=gesichtsteile(K,z,fell);gesicht({});return{G,K,gesicht,hand,steh}}
// Karpfen, schaut aufrecht aus dem Wasser: hand = Flossen. Ursprung = Wasserlinie
export function karpfen({farbe=0xd98b35,dunkel=0xa85f22,hell=0xf7d79a}={}){const G=new T.Group(),K=new T.Group();G.add(K);const a=.66,b=.86,c=.5,cy=.4,kopf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),ma=(x,y)=>{const q=1-(x/.34)**2-((y-.27)/.2)**2;return q>0?.42+.2*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kopf(x,y),ma(x,y))+o;
 ell(K,farbe,0,cy,0,a,b,c,.026);ell(K,hell,0,-.1,.22,.44,.4,.3,0);ell(K,hell,0,.27,.4,.34,.2,.22,.018);
 [-1,1].forEach(s=>{const m=co(new T.CapsuleGeometry(.03,.26,4,8),dunkel,K,s*.36,.1,.5,.012);m.rotation.z=s*.5;for(let i=0;i<4;i++){const t=co(new T.TorusGeometry(.085,.014,6,14,Math.PI),dunkel,K,s*(.46+.05*(i%2)),.12-.16*i,kopf(.5,.12-.16*i)+.02,0);t.rotation.set(0,s*.8,Math.PI)}});
 for(let i=0;i<5;i++){const q=co(new T.ConeGeometry(.1,.34-.05*Math.abs(i-2),8),dunkel,K,-.24+i*.12,1.27-.05*Math.abs(i-2),-.05,.016);q.rotation.z=.25-.12*i;q.scale.z=.5}
 const fl=[-1,1].map(s=>{const g=new T.Group();G.add(g);ell(g,dunkel,0,.1,0,.17,.3,.07,.02);[-.08,0,.08].forEach(x=>co(new T.CapsuleGeometry(.012,.3,4,6),hell,g,x,.12,.07,0));return g});
 const hand=(i,x,y,zz,rz=0)=>{fl[i].position.set(x,y,zz);fl[i].rotation.z=rz},steh=()=>{hand(0,-.72,.1,.2,.7);hand(1,.72,.1,.2,-.7)};steh();
 const gesicht=gesichtsteile(K,z,farbe);gesicht({});return{G,K,gesicht,hand,steh}}
// Opa aus neu_e004, mit koch:true Kochmütze und Schürze
import {nulli as nu2} from './comic.js';
export function opa({koch=false}={}){const op=nu2({haut:0xf2b98f,pulli:0x6f8f5a,hose:0x5a4a3a}),K=op.K;[-1,1].forEach(q=>{[[.5,.75,.2],[.54,.52,.17],[.42,.98,.17]].forEach(([x,y,r])=>co(new T.SphereGeometry(r,16,12),0xf4f4f4,K,q*x,y,-.05,.018));const m=co(new T.TorusGeometry(.215,.025,8,30),0x23283a,K,q*.22,.62,.53,.006);m.rotation.y=q*.3;const b=co(new T.CapsuleGeometry(.075,.2,6,10),0xf4f4f4,K,q*.13,.395,.5,.014);b.rotation.set(0,0,q*1.25)});co(new T.SphereGeometry(.09,16,12),0xe89a72,K,0,.47,.56,.014);
 if(koch){co(new T.CylinderGeometry(.42,.4,.34,30),0xffffff,K,0,1.22,0,.022);[[-.28,1.55],[.28,1.55],[0,1.68],[0,1.5]].forEach(([x,y])=>co(new T.SphereGeometry(.3,20,16),0xffffff,K,x,y,0,.02));const g=new T.LatheGeometry([[.44,.0],[.49,.1],[.47,.5],[.4,.8]].map(p=>new T.Vector2(...p)),32,-1.1,2.2);co(g,TM(0xffffff,{side:2}),op.G,0,.6,.02,.014)}return op}
// Rauchmelder mit Gesicht, Scheibe zeigt nach vorn. led(0..1) rote Lampe
export function rauchmelder({farbe=0xf4f2ea}={}){const G=new T.Group(),K=new T.Group();G.add(K);const sch=(r,d,c,z,th)=>{const m=co(new T.CylinderGeometry(r,r*1.06,d,48),c,K,0,.45,z,th);m.rotation.x=Math.PI/2;return m};sch(1.05,.22,0xd9d6ca,0,.026);sch(.92,.24,farbe,.18,.022);
 for(let i=0;i<9;i++){const w=Math.PI*(1.18+.64*i/8);const m=new T.Mesh(new T.PlaneGeometry(.045,.15),new T.MeshBasicMaterial({color:0x3a4256}));m.position.set(.78*Math.cos(w),.45+.78*Math.sin(w),.312);m.rotation.z=w+Math.PI/2;K.add(m)}
 const lm=new T.MeshBasicMaterial({color:0x5a1a1a}),l=co(new T.SphereGeometry(.075,18,14),lm,K,0,1.22,.3,.014),hof=new T.Mesh(new T.CircleGeometry(.3,30),new T.MeshBasicMaterial({color:0xff3b3b,transparent:true,opacity:0}));hof.position.set(0,1.22,.33);K.add(hof);
 const led=k=>{lm.color.setRGB(.25+.75*k,.06+.1*k,.06+.1*k);hof.material.opacity=.45*k};const gesicht=gesichtsteile(K,(x,y,o=0)=>.305+o,farbe);gesicht({});led(0);return{G,K,gesicht,led}}
// Kompass mit Gesicht, Scheibe nach vorn. nadel(w) dreht die Nadel
export function kompass({gold=0xe8b23a}={}){const G=new T.Group(),K=new T.Group();G.add(K);const sch=(r,d,c,z,th)=>{const m=co(new T.CylinderGeometry(r,r,d,48),c,K,0,.45,z,th);m.rotation.x=Math.PI/2;return m};sch(1.02,.3,gold,0,.026);sch(.86,.1,0xfdf6e3,.14,.014);co(new T.TorusGeometry(.17,.05,10,24),gold,K,0,1.62,0,.018);co(new T.CylinderGeometry(.09,.09,.16,16),gold,K,0,1.46,0,.014);
 const c=document.createElement('canvas');c.width=c.height=700;const g=c.getContext('2d');g.font='900 92px Inter';g.textAlign='center';g.textBaseline='middle';[['N',350,62,'#e2483d'],['O',636,350,'#0d1017'],['S',350,638,'#0d1017'],['W',62,350,'#0d1017']].forEach(([t,x,y,f])=>{g.fillStyle=f;g.fillText(t,x,y)});g.strokeStyle='#0d1017';g.lineWidth=7;for(let i=0;i<24;i++)if(i%6){const w=i/24*6.283;g.beginPath();g.moveTo(350+325*Math.cos(w),350+325*Math.sin(w));g.lineTo(350+290*Math.cos(w),350+290*Math.sin(w));g.stroke()}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:tx,transparent:true}));p.position.set(0,.45,.195);K.add(p);
 const N=new T.Group();N.position.set(0,.45,.2);K.add(N);[[0xe2483d,1],[0x3f6fd8,-1]].forEach(([f,q])=>{const h=new T.Shape();h.moveTo(-.075,0);h.lineTo(0,q*.6);h.lineTo(.075,0);const a=new T.Mesh(new T.ShapeGeometry(h),new T.MeshBasicMaterial({color:f,side:2}));N.add(a);const o=new T.Mesh(new T.ShapeGeometry(h),new T.MeshBasicMaterial({color:0x0d1017,side:2}));o.scale.set(1.45,1.08,1);o.position.z=-.003;N.add(o)});
 const gesicht=gesichtsteile(K,(x,y,o=0)=>.2+o,0xfdf6e3);gesicht({});return{G,K,gesicht,nadel:w=>N.rotation.z=w}}
// Kuh von vorn mit Glocke. Kopfgruppe K, muede:true = Schlafmütze
export function kuh({muetze=false,fell=0xffffff,fleck=0x23283a,horn=1}={}){const G=new T.Group(),K=new T.Group();K.position.set(0,1.45,.75);G.add(K);const W=fell,S=fleck,R=0xf5a9a9,a=.56,b=.66,c=.45,cy=.48,kopf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),ma=(x,y)=>{const q=1-(x/.52)**2-((y-.2)/.27)**2;return q>0?.3+.32*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kopf(x,y),ma(x,y))+o;
 ell(G,W,0,1.35,-.3,.92,.78,1.15,.026);[[-.62,1.65,.25,.34,.3],[.6,1.2,.45,.3,.34],[.35,1.95,.1,.3,.2]].forEach(([x,y,zz,p,q])=>ell(G,S,x,y,zz,p,q,.32,0));[[-.5,.45],[.5,.45],[-.45,-1.0],[.45,-1.0]].forEach(([x,q])=>{co(new T.CylinderGeometry(.17,.15,.85,16),W,G,x,.48,q,.02);co(new T.CylinderGeometry(.17,.19,.2,16),S,G,x,.1,q,.018)});
 ell(K,W,0,cy,0,a,b,c,.026);const f=ell(K,S,.27,.68,.2,.29,.33,.23,0);ell(K,R,0,.2,.3,.52,.27,.32,.02);[-1,1].forEach(s=>{const n=new T.Mesh(new T.CircleGeometry(.05,18),new T.MeshBasicMaterial({color:0x7a3a44}));n.position.set(s*.27,.33,z(s*.27,.33)+.012);n.rotation.y=s*.4;n.scale.y=1.3;K.add(n);const o=ell(K,s>0?S:W,s*.75,.82,-.05,.3,.15,.1,.018);o.rotation.z=s*.25;const h=co(new T.ConeGeometry(.09*Math.sqrt(horn),.36*horn,14),0xf0dcae,K,s*(.32+.12*(horn-1)),1.2+.1*(horn-1),-.05,.016);h.rotation.z=-s*.35*(2-horn)});
 if(muetze){const h=new T.Group();h.position.set(0,1.05,.02);K.add(h);const m=co(new T.SphereGeometry(.4,24,14,0,7,0,1.4),0x8b5fb8,h,0,-.05,0,.018);co(new T.TorusGeometry(.38,.07,12,30),W,h,0,.0,0,.014).rotation.x=1.571;const q=co(new T.ConeGeometry(.22,.6,14),0x8b5fb8,h,.22,.42,0,.018);q.rotation.z=-.9;ell(h,W,.52,.56,0,.1,.1,.1,.016)}
 co(new T.TorusGeometry(.4,.06,10,28),0xe2483d,G,0,1.42,.72,.014).rotation.x=1.2;const gl=co(new T.CylinderGeometry(.12,.21,.3,18),0xffd23f,G,0,1.02,1.2,.018);const gesicht=gesichtsteile(K,z,W);gesicht({});return{G,K,gesicht,glocke:gl}}
// Kartoffel als Soldat (oder ohne Helm)
export function kartoffel({farbe=0xe0b070,arm=0x5a6b48,helm=true}={}){const f=frucht({prof:[[.001,-.42],[.38,-.34],[.6,-.02],[.6,.36],[.5,.78],[.36,1.06],[.001,1.16]],haut:farbe,arm,schuh:0x3a2f2a,tief:.88,bein:.5,schulter:.05}),K=f.K;[[-.42,.05],[.4,-.12],[-.2,-.2],[.46,.4]].forEach(([x,y])=>{const m=new T.Mesh(new T.CircleGeometry(.035,12),new T.MeshBasicMaterial({color:0x9a6f3a}));m.position.set(x,y,.88*Math.sqrt(Math.max(.02,.36-x*x))+.02);m.rotation.y=x;K.add(m)});
 if(helm){const h=co(new T.SphereGeometry(.6,30,16,0,7,0,1.45),0x5f7350,K,0,.86,0,.024);h.scale.set(1,.88,.95);const r=co(new T.CylinderGeometry(.64,.68,.07,34),0x5f7350,K,0,.93,0,.018);co(new T.BoxGeometry(.75,.8,.35),0x75865e,f.G,0,f.oy+.2,-.62,.022)}return f}
// Kleine Maus auf zwei Beinen mit Schleife. hand(i,x,y,z), schwanz(t), steh()
export function maus({fell=0xd9d3e6,hell=0xffffff,rosa=0xf5a3b0,schleife=0xe2483d}={}){
 const G=new T.Group(),K=new T.Group();K.position.y=.72;G.add(K);const a=.54,b=.52,c=.5,cy=.5,z=(x,y,o=0)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2))+o;
 ell(G,fell,0,.5,0,.42,.5,.38,.026);ell(G,hell,0,.45,.2,.27,.34,.21,0);ell(K,fell,0,cy,0,a,b,c,.026);
 [-1,1].forEach(s=>{const o=new T.Group();o.position.set(s*.5,.98,-.08);o.rotation.z=-s*.5;K.add(o);ell(o,fell,0,.12,0,.27,.38,.08,.022);ell(o,rosa,0,.1,.07,.17,.26,.03,0);(K.oh=K.oh||[]).push(o);
  for(let j=0;j<2;j++){const w=co(new T.CapsuleGeometry(.008,.3,3,6),0x0d1017,K,s*.44,.36-.09*j,.36,0);w.rotation.z=Math.PI/2+s*(.2-.25*j)}});
 const n=co(new T.SphereGeometry(.075,20,16),rosa,K,0,.45,z(0,.45)+.04,.012);[-.03,.03].forEach(x=>co(new T.BoxGeometry(.055,.09,.03),0xffffff,K,x,.13,z(0,.2)+.0,.008));
 if(schleife!=null){[-1,1].forEach(s=>{const m=ell(K,schleife,s*.17,1.1,.1,.17,.11,.08,.016);m.rotation.z=s*.4});ell(K,schleife,0,1.07,.15,.08,.08,.08,.014)}
 [-1,1].forEach(s=>ell(G,rosa,s*.2,.06,.22,.13,.08,.24,.018));
 const pf=[-1,1].map(s=>{const g=new T.Group();G.add(g);const m=ell(g,fell,-s*.09,.03,-.05,.15,.09,.1,.016);m.rotation.z=s*.3;ell(g,rosa,0,0,.04,.08,.08,.08,.014);return g}),hand=(i,x,y,zz)=>pf[i].position.set(x,y,zz),steh=()=>{hand(0,-.3,.6,.4);hand(1,.3,.6,.4)};steh();
 let q=null;const schwanz=t=>{if(q){q.traverse(o=>o.geometry&&o.geometry.dispose());G.remove(q)}const w=Math.sin(t);q=co(new T.TubeGeometry(new T.CatmullRomCurve3([[.2,.2,-.3],[.65,.12,-.35],[.95,.35+.1*w,-.3],[.85+.1*w,.8,-.3],[1.1+.2*w,1.05,-.3]].map(p=>new T.Vector3(...p))),24,.045,8),TM(rosa),G,0,0,0,.016)};schwanz(0);
 const gesicht=gesichtsteile(K,z,fell);gesicht({});return{G,K,gesicht,hand,steh,schwanz}}
// Strickpullover als Figur (ohne Beine, steht auf dem Bündchen). hand(i,x,y,z) = Ärmelenden, flecken = Farbkleckse, loecher = Mottenlöcher
export const strick=(grund,a,b,flecken)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');g.fillStyle=grund;g.fillRect(0,0,1024,512);const zz=(y,f,h)=>{g.strokeStyle=f;g.lineWidth=16;g.beginPath();for(let i=0;i<=32;i++)g.lineTo(i*32,y+(i%2?h:0));g.stroke()};zz(400,a,30);zz(436,b,30);g.fillStyle=a;for(let i=0;i<16;i++){g.beginPath();g.arc(i*64+32,100,13,0,7);g.fill()}zz(52,b,22);
 if(flecken)[[90,300,46],[250,190,34],[420,330,52],[610,210,40],[760,350,44],[930,180,38],[520,130,26],[180,420,30],[850,440,28]].forEach(([x,y,r],i)=>{g.fillStyle=i%3?'#ffffff':'#7fd8ff';g.beginPath();g.ellipse(x,y,r,r*.8,i,0,7);g.fill();g.beginPath();g.arc(x+r*1.3,y+r*.6,r*.3,0,7);g.fill()});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export function pullover({grund='#3fa35c',a='#ffffff',b='#e2483d',lid=0x3fa35c,bund=0xe2483d,flecken=false,loecher=false}={}){
 const G=new T.Group(),K=new T.Group();K.position.y=.42;G.add(K);const P=new T.SplineCurve([[.56,-.4],[.64,-.22],[.63,.25],[.62,.7],[.52,.98],[.3,1.14]].map(p=>new T.Vector2(...p))).getPoints(40),ti=.62;
 const g=new T.LatheGeometry(P,44);g.scale(1,1,ti);co(g,new T.MeshToonMaterial({map:strick(grund,a,b,flecken)}),K,0,0,0,.026);
 const ring=(r,d,y)=>{const m=new T.TorusGeometry(r,d,12,40);m.rotateX(Math.PI/2);m.scale(1,1.2,ti);return co(m,bund,K,0,y,0,.02)};ring(.56,.075,-.38);ring(.3,.075,1.16);const dk=new T.CircleGeometry(.27,30);dk.rotateX(-Math.PI/2);dk.scale(1,1,ti);co(dk,0x14161f,K,0,1.21,0,0);
 const rad=y=>{for(let i=1;i<P.length;i++)if(y<=P[i].y)return P[i].x;return .3},z=(x,y,o=0)=>ti*Math.sqrt(Math.max(.01,rad(y)**2-x*x))+o+.012;
 if(loecher)[[.42,.95,.07],[-.45,.05,.09],[.4,-.05,.055]].forEach(([x,y,r])=>{const m=new T.Mesh(new T.CircleGeometry(r,16),new T.MeshBasicMaterial({color:0x14161f}));m.position.set(x,y,z(x,y)+.03);m.rotation.y=x*1.1;K.add(m)});
 const ar=[-1,1].map(s=>{let q=null;const mt=TM(lid),h=co(new T.SphereGeometry(.19,18,14),bund,G,0,0,0,.018);return{s,h,t:pts=>{if(q){q.traverse(o=>o.geometry&&o.geometry.dispose());G.remove(q)}q=co(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),18,.17,12),mt,G,0,0,0,.02)}}});
 const hand=(i,x,y,zz)=>{const p=ar[i],S=[p.s*.46,1.24,0];p.t([S,[mix(S[0],x,.55)+p.s*.14,mix(S[1],y,.45),mix(S[2],zz,.5)],[x,y,zz]]);p.h.position.set(x,y,zz)},steh=()=>{hand(0,-.86,.42,.12);hand(1,.86,.42,.12)};steh();
 const gesicht=gesichtsteile(K,z,lid);gesicht({});return{G,K,gesicht,hand,steh}}
// Pullover an einer nulli-/oma-Figur: Muster über den Körper und Gesicht auf dem Bauch
export function angezogen(n,{grund='#3fa35c',a='#ffffff',b='#e2483d',lid=0x3fa35c,flecken=false}={}){co(new T.LatheGeometry([[.3,-.015],[.44,-.0],[.485,.1],[.465,.5],[.375,.86],[.215,1.03]].map(p=>new T.Vector2(...p)),36),new T.MeshToonMaterial({map:strick(grund,a,b,flecken)}),n.G,0,.62,0,0);const F=new T.Group(),k=.72;F.position.set(0,.68,0);F.scale.setScalar(k);n.G.add(F);return gesichtsteile(F,(x,y,o=0)=>Math.sqrt(Math.max(.02,(.49-.12*Math.max(0,y*k-.35))**2-(x*k)**2))/k+o+.012,lid)}
// Oma mit Dutt, Brille und Perlenkette
export function oma({pulli=0x8b5fd0,hose=0x5a3f86,haut=0xf6c6a0,haar=0xe9e6f0,brille=0xe2483d,dutt=1}={}){const n=nu2({haut,pulli,hose,schuh:0xe2483d}),K=n.K,W=haar;[[0,1.16,.38],[-.34,1.0,.27],[.34,1.0,.27],[-.52,.74,.2],[.52,.74,.2]].forEach(([x,y,r])=>co(new T.SphereGeometry(r,20,16),W,K,x,y,-.12,.02));if(dutt)co(new T.SphereGeometry(.24,20,16),W,K,0,1.55,-.1,.02);
 [-1,1].forEach(q=>{const m=co(new T.TorusGeometry(.215,.025,8,30),brille,K,q*.22,.62,.53,.006);m.rotation.y=q*.3;const c=new T.Mesh(new T.CircleGeometry(.075,20),new T.MeshBasicMaterial({color:0xf09a8a}));c.position.set(q*.33,.32,.42);c.rotation.y=q*.6;K.add(c)});for(let i=0;i<9;i++){const w=-1.1+i*.275;co(new T.SphereGeometry(.05,12,10),0xffffff,n.G,.33*Math.sin(w),1.56-.05*Math.cos(w),.33*Math.cos(w)+.03,.01)}return n}
// Futternapf mit Gesicht. voll(k): 0 = kahle Stelle in der Mitte, 1 = zugedeckt
export function napf({farbe=0x3f86d8}={}){const G=new T.Group();const P=[[1.12,0],[1.1,.12],[.96,.78],[.9,.8],[.78,.42],[.001,.4]].map(p=>new T.Vector2(...p));co(new T.LatheGeometry(P,48),TM(farbe,{side:2}),G,0,0,0,.026);const bo=co(new T.CircleGeometry(.8,40),0xdfe6f2,G,0,.46,0,0);bo.rotation.x=-Math.PI/2;
 const kr=[],zf=i=>{const q=Math.sin(i*127.1+3.7)*43758.5;return q-Math.floor(q)};for(let i=0;i<260;i++){const r=.27+.54*Math.sqrt(zf(i)),w=6.283*zf(i+500),m=co(new T.CylinderGeometry(.075,.075,.06,10),[0xb0683a,0xc98248,0x96522a][i%3],G,r*Math.cos(w),.53+.2*r+.03*(i%4),r*Math.sin(w),.008);m.rotation.set(i,i*2,i*.7);kr.push(m)}const mi=[];for(let i=0;i<22;i++){const r=.27*Math.sqrt(i/22),w=i*2.4,m=co(new T.CylinderGeometry(.075,.075,.06,10),[0xb0683a,0xc98248,0x96522a][i%3],G,r*Math.cos(w),.58,r*Math.sin(w),.008);m.rotation.set(i,i*2,i*.7);mi.push(m)}
 const F=new T.Group();F.position.set(0,.03,0);F.scale.setScalar(.64);F.rotation.x=-.18;G.add(F);const gesicht=gesichtsteile(F,(x,y,o=0)=>Math.sqrt(1.16*1.16-(x*.64)**2)/.64-.02+o,farbe);gesicht({});return{G,gesicht,voll:k=>mi.forEach(m=>m.visible=k>.5)}}
// Frischhaltedose mit Gesicht, Armen und Beinen. deckel(true|false), fleck:true = verfärbt von Soße
export function dose({farbe=0xcfe8f7,rand=0x9fc4dd,deckel=0x2f6fd8,fleck=false,arm=0x2a4a7a}={}){
 const f=frucht({prof:[[.7,-.25],[.7,1.0]],haut:farbe,arm,schuh:0xffffff,tief:.4,bein:.42,glatt:0,schulter:.12}),K=f.K;K.clear();
 co(kasten(1.5,1.32,.86,.16),farbe,K,0,.4,0,.026);co(kasten(1.66,.14,1.0,.06),rand,K,0,1.04,0,.022);const iv=co(kasten(1.42,.02,.78,.01),fleck?0xa8501c:0x6d93ad,K,0,1.115,0,0);
 if(fleck){[[-.5,-.05,.1],[.52,.05,.13],[.3,-.13,.07],[-.33,-.14,.06],[.62,.72,.07],[-.6,.8,.09]].forEach(([x,y,q])=>{const m=new T.Mesh(new T.CircleGeometry(q,20),new T.MeshBasicMaterial({color:0xc4551c}));m.position.set(x,y,.434);m.scale.y=.7;K.add(m)})}
 const d=new T.Group();K.add(d);co(kasten(1.76,.2,1.1,.08),deckel,d,0,1.17,0,.026);co(kasten(1.4,.06,.78,.03),deckel,d,0,1.29,0,.018);[-1,1].forEach(s=>co(kasten(.1,.34,.5,.04),deckel,d,s*.89,1.03,0,.018));
 f.deckel=k=>{d.visible=k;iv.visible=!k};f.deckel(false);f.gesicht=gesichtsteile(K,(x,y,o=0)=>.43+o,farbe);f.gesicht({});return f}
// Mama: braune Haare, Schürze, Ohrringe
export function mama({pulli=0xe2483d,hose=0x34476b,haut=0xf6c6a0}={}){const n=nu2({haut,pulli,hose,schuh:0x8a3a4a}),K=n.K,H=0x7a4526;[[0,1.12,.42],[0,1.5,.27],[-.36,.98,.3],[.36,.98,.3],[-.55,.68,.25],[.55,.68,.25],[-.57,.36,.22],[.57,.36,.22]].forEach(([x,y,r])=>co(new T.SphereGeometry(r,20,16),H,K,x,y,-.16,.02));
 [-1,1].forEach(q=>{co(new T.SphereGeometry(.07,14,10),0xffd23f,K,q*.52,.16,.12,.012);const c=new T.Mesh(new T.CircleGeometry(.075,20),new T.MeshBasicMaterial({color:0xf09a8a}));c.position.set(q*.34,.34,.42);c.rotation.y=q*.6;K.add(c)});
 co(new T.LatheGeometry([[.445,0],[.495,.1],[.475,.5],[.41,.72]].map(p=>new T.Vector2(...p)),30,-.95,1.9),TM(0xffffff,{side:2}),n.G,0,.6,.02,.012);return n}
// Kabel: Stecker als Kopf, aufgerolltes Kabel als Bauch. typ usb|druck|gisela|alt|neu, staub:true = Spinnweben
export function kabel({farbe=0x35b5ad,schnur=0x1f7f86,typ='usb',staub=false}={}){
 const f=frucht({prof:[[.5,-.3],[.56,1.1]],haut:farbe,arm:schnur,schuh:0xffffff,tief:.6,bein:.95,glatt:0,schulter:.0}),K=f.K,G=f.G,me=0xc9d3e6;K.clear();
 if(typ=='gisela'||typ=='alt'){const g=new T.CylinderGeometry(typ=='alt'?.6:.66,.56,1.34,36);g.scale(1,1,.72);co(g,farbe,K,0,.45,0,.026)}else co(kasten(1.2,1.34,.8,typ=='druck'?.08:.2),farbe,K,0,.45,0,.026);
 if(typ=='usb'||typ=='neu'){co(kasten(.62,.46,.28,.03),me,K,0,1.33,0,.02);[-.14,.14].forEach(x=>co(kasten(.12,.12,.02,.01),0x23283a,K,x,1.36,.15,0))}
 if(typ=='druck'){co(kasten(.62,.4,.52,.05),me,K,0,1.3,0,.02);co(kasten(.34,.1,.02,.01),0x23283a,K,0,1.34,.265,0)}
 if(typ=='gisela'){co(new T.CylinderGeometry(.4,.4,.12,30),0xffd23f,K,0,1.17,0,.018);[[-.26,.34,.3],[-.08,.5,-.12],[.1,.26,.1],[.28,.44,-.35]].forEach(([x,h,r],i)=>{const m=co(i%2?new T.CylinderGeometry(.045,.045,h,12):kasten(.1,h,.06,.02),me,K,x,1.2+h/2,.04,.014);m.rotation.z=r})}
 if(typ=='alt')[-.2,.2].forEach(x=>co(new T.CylinderGeometry(.055,.055,.42,12),0xb08a4a,K,x,1.32,0,.016));
 for(let i=0;i<4;i++){const m=co(new T.TorusGeometry(.46-.02*(i%2),.13,12,36),schnur,G,.03*(i%2?1:-1),.2+i*.24,0,.02);m.rotation.x=1.571}
 {const c=new T.CatmullRomCurve3([[.42,.3,-.1],[.85,.12,.05],[1.0,.45,-.05],[.78,.62,-.1],[.72,.3,.05],[1.15,.1,.1]].map(p=>new T.Vector3(...p)));co(new T.TubeGeometry(c,40,.07,10),schnur,G,0,0,-.15,.016)}
 if(staub){[[-.45,1.02],[.5,.95],[.42,-.05],[-.5,.0]].forEach(([x,y])=>{const m=new T.Mesh(new T.CircleGeometry(.09,14),new T.MeshBasicMaterial({color:0xe8e4da}));m.position.set(x,y,.405);m.scale.set(1.3,.6,1);K.add(m)})}
 const rund=typ=='gisela'||typ=='alt';f.gesicht=gesichtsteile(K,(x,y,o=0)=>(rund?.72*Math.sqrt(Math.max(.01,(typ=='alt'?.585:.63)**2-x*x)):.4)+o+.006,farbe);f.gesicht({});return f}
// Königspinguin (30.12.2026). hand(i,x,y,z) richtet den Flügel auf den Punkt, haltung('steh'|'geh',t) watschelt, n.K = Kopf
export function pinguin({fell=0x3a4562,bauch=0xffffff,gold=0xffa62e}={}){const G=new T.Group(),R=new T.Group(),K=new T.Group();G.add(R);K.position.y=1.12;R.add(K);const a=.55,b=.52,c=.48,cy=.52,
 kopf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),sn=(x,y)=>{const q=1-(x/.3)**2-((y-.27)/.15)**2;return q>0?.34+.3*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kopf(x,y),sn(x,y))+o;
 co(new T.LatheGeometry([[.001,0],[.42,.02],[.66,.28],[.68,.6],[.56,1.05],[.42,1.32],[.001,1.45]].map(p=>new T.Vector2(...p)),40),fell,R,0,.1,0,.026);
 ell(R,bauch,0,.68,.24,.5,.6,.47,0);ell(R,0xffd98a,0,1.12,.25,.33,.2,.3,0);
 ell(K,fell,0,cy,0,a,b,c,.026);[-1,1].forEach(q=>ell(K,gold,q*.46,.42,.06,.12,.24,.22,0));ell(K,0xf59a23,0,.27,.34,.3,.15,.3,.02);
 [[-.07,.3],[.05,-.1],[.14,-.45]].forEach(([x,r])=>{const q=co(new T.CapsuleGeometry(.03,.14,4,8),fell,K,x,1.04,0,.016);q.rotation.z=r});
 const fu=[-1,1].map(q=>{const g=new T.Group();G.add(g);g.position.x=q*.28;ell(g,0x5a4a3a,0,.08,.22,.2,.08,.3,.016);return g});
 const fl=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.52,1.2,.05);R.add(g);ell(g,fell,0,-.42,0,.15,.5,.09,.02);return g});
 const hand=(i,x,y,zz)=>{const g=fl[i],dx=x-g.position.x,dy=y-1.2;g.rotation.set(-Math.min(1.1,Math.max(0,zz-.15)*1.6),0,Math.atan2(dx,-dy))};
 const haltung=(w='steh',t=0)=>{const q=w=='geh'?Math.sin(t*10):0;R.rotation.z=.16*q;fu.forEach((f,i)=>{f.position.y=.12*Math.max(0,i?q:-q);f.position.z=.0})};
 const gesicht=gesichtsteile(K,z,fell);haltung();hand(0,-.85,.5,.15);hand(1,.85,.5,.15);gesicht({});return{G,R,K,gesicht,hand,haltung}}
// Stockente, Erpel (31.12.2026). hand(i,x,y,z) richtet den Flügel, flieg(t) = Flugpose nach vorn, haltung('steh'|'geh',t), n.K = Kopf. grau:true für Blitzerfotos
export function ente({kopf=0x1f8a57,brust=0x8a5638,bauch=0xd9d5cc,fluegel=0x9a938a,schn=0xf7c531,fuss=0xff8a2a,ring=0xffffff,grau=false}={}){if(grau){kopf=0x5a5a5a;brust=0x6e6e6e;bauch=0xc4c4c4;fluegel=0x909090;schn=0xb8b8b8;fuss=0x9a9a9a;ring=0xf2f2f2}
 const G=new T.Group(),R=new T.Group(),K=new T.Group();G.add(R);K.position.y=1.2;R.add(K);const a=.53,b=.52,c=.48,cy=.52,
 kf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),sn=(x,y)=>{const q=1-(x/.36)**2-((y-.26)/.13)**2;return q>0?.32+.42*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kf(x,y),sn(x,y))+o;
 co(new T.LatheGeometry(new T.SplineCurve([[.001,0],[.4,.02],[.68,.26],[.72,.55],[.56,.95],[.36,1.2],[.3,1.4],[.001,1.45]].map(p=>new T.Vector2(...p))).getPoints(48).map(p=>new T.Vector2(Math.max(.001,p.x),p.y)),64),bauch,R,0,.12,0,.026);
 ell(R,brust,0,1.0,.13,.55,.4,.48,.0);const ri=co(new T.TorusGeometry(.35,.065,10,30),ring,R,0,1.32,0,.016);ri.rotation.x=Math.PI/2;
 ell(K,kopf,0,cy,0,a,b,c,.026);ell(K,schn,0,.26,.32,.36,.13,.42,.02);
 const sw=ell(R,fluegel,0,.45,-.62,.24,.16,.45,.02);sw.rotation.x=.5;
 const fu=[-1,1].map(q=>{const g=new T.Group();G.add(g);g.position.x=q*.27;ell(g,fuss,0,.07,.2,.21,.06,.27,.016);return g});
 const fl=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.5,1.12,.0);R.add(g);ell(g,fluegel,0,-.42,0,.17,.52,.1,.02);ell(g,grau?0x6a6a6a:0x3f6fd0,0,-.66,.07,.11,.12,.06,0);return g});
 const hand=(i,x,y,zz)=>{const g=fl[i],dx=x-g.position.x,dy=y-1.12;g.scale.setScalar(1);g.rotation.set(-Math.min(1.1,Math.max(0,zz-.15)*1.6),0,Math.atan2(dx,-dy))};
 const haltung=(w='steh',t=0)=>{const q=w=='geh'?Math.sin(t*10):0;R.rotation.set(0,0,.16*q);K.position.set(0,1.2,0);fu.forEach((f,i)=>{f.visible=true;f.position.y=.12*Math.max(0,i?q:-q);f.position.z=0})};
 const flieg=t=>{const q=Math.sin(t*22);R.rotation.set(1.0,0,0);K.position.set(0,1.32,.0);K.rotation.x=-.95;fu.forEach(f=>f.visible=false);fl.forEach((g,i)=>{const e=i?1:-1;g.rotation.set(0,0,e*(1.6+.0*q));g.rotation.y=-e*.75*q;g.scale.set(1.3,1.5,1)})};
 const gesicht=gesichtsteile(K,z,kopf);haltung();hand(0,-.85,.4,.15);hand(1,.85,.4,.15);gesicht({});return{G,R,K,gesicht,hand,haltung,flieg}}
// Graupapagei (1.1.2027). Methoden wie ente/pinguin: hand(i,x,y,z) Flügel, haltung('steh'|'geh',t), n.K = Kopf, zensur(an) = schwarzer Balken vor dem Schnabel
export function papagei({fell=0x8f98ab,hell=0xe9edf4,dunkel=0x6a7388,schwanz=0xe2382f,schn=0x39415a}={}){
 const G=new T.Group(),R=new T.Group(),K=new T.Group();G.add(R);K.position.y=1.12;R.add(K);const a=.56,b=.54,c=.48,cy=.52,
 kf=(x,y)=>c*Math.sqrt(Math.max(.02,1-(x/a)**2-((y-cy)/b)**2)),sn=(x,y)=>{const q=1-(x/.25)**2-((y-.29)/.24)**2;return q>0?.33+.3*Math.sqrt(q):0},z=(x,y,o=0)=>Math.max(kf(x,y),sn(x,y))+o;
 co(new T.LatheGeometry(new T.SplineCurve([[.001,0],[.36,.03],[.58,.3],[.62,.62],[.52,1.0],[.42,1.28],[.001,1.42]].map(p=>new T.Vector2(...p))).getPoints(40).map(p=>new T.Vector2(Math.max(.001,p.x),p.y)),48),fell,R,0,.1,0,.026);
 for(let r=0;r<3;r++)for(let i=0;i<4-r%2;i++){const x=(i-(3-r%2)/2)*.2,y=.5+r*.2;ell(R,hell,x,y,.56*Math.sqrt(1-(x/.66)**2)-.02,.07,.05,.05,0)}
 const sw=ell(R,schwanz,0,-.12,-.42,.24,.5,.1,.022);sw.rotation.x=.35;
 ell(K,fell,0,cy,0,a,b,c,.026);[-1,1].forEach(q=>{const e=ell(K,hell,q*.25,.62,kf(.25,.62)-.07,.27,.26,.08,0);e.rotation.set(-.08,q*.45,0)});
 ell(K,schn,0,.29,.33,.25,.24,.3,.02);const sp=co(new T.ConeGeometry(.1,.24,14),schn,K,0,.02,.5,.016);sp.rotation.x=Math.PI-.25;
 [[-.1,.35],[.02,0],[.14,-.4]].forEach(([x,r])=>{const q=co(new T.CapsuleGeometry(.04,.16,4,8),fell,K,x,1.07,-.02,.016);q.rotation.z=r});
 const fu=[-1,1].map(q=>{const g=new T.Group();G.add(g);g.position.x=q*.22;[-.08,0,.08].forEach(x=>ell(g,0x4a5166,x,.05,.2,.045,.06,.17,.012));return g});
 const fl=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.48,1.1,.0);R.add(g);ell(g,fell,0,-.36,0,.16,.48,.1,.02);ell(g,dunkel,0,-.62,.05,.12,.24,.08,0);return g});
 const ba=new T.Mesh(new T.BoxGeometry(.78,.34,.04),new T.MeshBasicMaterial({color:0x0d1017}));ba.position.set(0,.25,.74);ba.visible=false;K.add(ba);
 const hand=(i,x,y,zz)=>{const g=fl[i],dx=x-g.position.x,dy=y-1.1;g.rotation.set(-Math.min(1.1,Math.max(0,zz-.15)*1.6),0,Math.atan2(dx,-dy))};
 const haltung=(w='steh',t=0)=>{const q=w=='geh'?Math.sin(t*10):0;R.rotation.set(0,0,.16*q);fu.forEach((f,i)=>f.position.y=.12*Math.max(0,i?q:-q))};
 const gesicht=gesichtsteile(K,z,hell);haltung();hand(0,-.8,.4,.15);hand(1,.8,.4,.15);gesicht({});return{G,R,K,gesicht,hand,haltung,zensur:v=>{ba.visible=!!v}}}
