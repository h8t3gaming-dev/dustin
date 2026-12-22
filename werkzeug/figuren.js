// Gelungene Figuren zum Wiederverwenden, alle im Comic-Look aus comic.js
import {T,cl,io,mix} from './figur.js';import {TM,co,gesichtsteile} from './comic.js';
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
