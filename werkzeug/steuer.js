// Bausteine für die Steuer-Clips (w005–w009): Gesicht auf Gegenständen, Himmel, Bäume, Häuser, Sprecher-Automatik
import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from './buehne.js';import {nulli,gesichtsteile,frucht} from './comic.js';
export * from './buehne.js';export {nulli,frucht,gesichtsteile};
export const ku=(r,c,p,x,y,z,th=.02)=>co(new T.SphereGeometry(r,24,18),c,p,x,y,z,th),B=c=>new T.MeshBasicMaterial({color:c});
// Ellipsoid mit gleichmäßiger Kontur
export const ei=(a,b,d,c,p,x,y,z,th=.03)=>{const g=new T.SphereGeometry(1,32,24);g.scale(a,b,d);return co(g,c,p,x,y,z,th)};
export const gs=(p,x,y,z,sc,c)=>{const G=new T.Group();G.position.set(x,y-.45*sc,z);G.scale.setScalar(sc);p.add(G);const f=gesichtsteile(G,(x,y,o=0)=>o,c);G.children.filter(q=>q.isGroup).forEach(q=>q.rotation.set(0,0,0));return f};
export const grp=(x=0,y=0,z=0,p=s)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
export const wolke=(p,x,y,z,k=1)=>{const g=grp(x,y,z,p);[[-.7,0,.5],[0,.25,.7],[.75,0,.5]].forEach(([a,b,r])=>ku(r,0xffffff,g,a,b,0,.014));g.scale.setScalar(k);return g};
export const baum=(p,x,z,k=1,c=0x4fa04f)=>{const g=grp(x,0,z,p);zy(.16,.24,1.6,0x8a5a3a,g,0,.8,0,.02);[[0,2.5,1.05],[-.65,2.0,.7],[.65,2.05,.72]].forEach(([a,b,r])=>ku(r,c,g,a,b,0,.026));g.scale.setScalar(k);return g};
export const tanne=(p,x,z,k=1,c=0x2f7d52)=>{const g=grp(x,0,z,p);zy(.14,.18,.7,0x8a5a3a,g,0,.3,0,.018);[[1.05,1.5,1.2],[.85,1.3,2.0],[.6,1.1,2.8]].forEach(([r,h,y])=>co(new T.ConeGeometry(r,h,12),c,g,0,y,0,.024));g.scale.setScalar(k);return g};
export const haus=(p,x,z,w,h,c,d=0x5a4650)=>{const g=grp(x,0,z,p);kb(w,h,1,c,g,0,h/2,0,.03,.028);const q=co(new T.ConeGeometry(w*.8,1.4,4),d,g,0,h+.68,0,.028);q.rotation.y=Math.PI/4;q.scale.z=.6;for(let i=0;i<6;i++)kb(.44,.6,.06,0xbfeaff,g,(i%2?1:-1)*w*.23,h-.8-Math.floor(i/2)*1.2,.52,.02,.014);return g};
export const wer=t=>{const d=D.find(d=>t>=d.a-.03&&t<=d.b+.05);return d?d.sp:''};
// Kamera mit langsamem Heranfahren
export const ka=(c,u,q=.22)=>{const[x,y,z,a,b,d]=c,k=Math.min(u,3)*q/Math.hypot(x-a,y-b,z-d);cp(mix(x,a,k),mix(y,b,k),mix(z,d,k),a,b,d,42)};
export const reset=(n,t)=>{n.G.visible=true;n.G.position.set(0,0,0);n.G.rotation.set(0,0,0);n.G.scale.setScalar(1);n.K.rotation.set(0,0,.025*Math.sin(t*2.4));n.haltung('steh');n.hand(0,-.62,.95,.15);n.hand(1,.62,.95,.15)};
export {mama,oma} from './figuren.js';
export const kappe=(n,c,d=0x23283a)=>{zy(.5,.55,.26,c,n.K,0,1.18,0,.022);const m=co(new T.CylinderGeometry(.42,.42,.05,26),d,n.K,0,1.06,.32,.014);m.scale.z=.8};
export const arbeiter=f=>{const n=nulli(f);s.add(n.G);return n};
export const wand=(p,w,h,c1,c2,x=0,y=6,z=-2.6,n=10)=>co(new T.PlaneGeometry(w,h),new T.MeshToonMaterial({map:cv(1024,1024,g=>{g.fillStyle=c1;g.fillRect(0,0,1024,1024);g.fillStyle=c2;for(let i=0;i<n;i++)g.fillRect(i*1024/n,0,512/n,1024)})}),p,x,y,z,0);
// Paket mit Gesicht
export const paket=(p,c=0xd9a05a)=>{const g=grp(0,0,0,p),k=grp(0,0,0,g);kb(1.75,1.45,1.15,c,k,0,.74,0,.05,.028);kb(.3,1.47,1.17,0xf0cf98,k,-.6,.74,0,.01,0);const f=gs(k,.12,.86,.6,1.05,c);schild(1.35,.27,'#e2483d',[['ZERBRECHLICH',60,.7,'#fff']],k,.1,.2,.6);return{g,k,f}};
export const wagen=(p,c=0x7a4fb0)=>{const g=grp(0,0,0,p);kb(3.9,4.1,4,c,g,0,2.55,-2.2,.14,.036);kb(3.2,2.9,.1,0x14161f,g,0,2.45,-.17,.06,.02);[-1,1].forEach(q=>{kb(.14,3.0,1.5,c,g,q*1.9,2.45,.5,.04,.026).rotation.y=q*.35;zy(.5,.5,.4,0x23283a,g,q*1.45,.5,-.8,.02).rotation.z=Math.PI/2;kb(.3,.5,.1,0xe2483d,g,q*1.72,.95,-.16,.04,.014)});kb(3.9,.3,.4,0x3b4358,g,0,.62,-.05,.05,.022);[[-1,1.3,.9],[.1,1.25,.75],[1.05,1.35,1.0],[-.6,2.1,.8],[.6,2.15,.85],[-.05,2.85,.65]].forEach(([x,y,q],i)=>kb(q,q*.75,.5,[0xc98f55,0xd9a05a,0xb87f48][i%3],g,x,y,-.05+.03*i,.03,.022).rotation.z=.2*Math.sin(i*2.4));return g};
// Auto von vorn, offene Frontscheibe; Insassen bei y .62 hinter dem Lenkrad
export const auto=(p,c=0x3f86d8,br=3.6)=>{const g=grp(0,0,0,p);kb(br,.95,1.9,c,g,0,1.0,.5,.16,.034);kb(br-.1,.5,1.0,c,g,0,1.35,-.6,.1,.026);kb(br,.32,.3,0x3b4358,g,0,.62,1.45,.08,.024);[-1,1].forEach(q=>{const m=zy(.27,.27,.12,0xfff3a0,g,q*(br/2-.5),1.08,1.47,.02);m.rotation.x=Math.PI/2;zy(.42,.42,.4,0x23283a,g,q*(br/2-.32),.42,.9,.02).rotation.z=Math.PI/2;const s1=kb(.17,2.0,.17,c,g,q*(br/2-.22),2.45,-.35,.04,.024);s1.rotation.z=q*.08;kb(.42,.3,.2,c,g,q*(br/2+.18),1.85,-.2,.06,.02)});kb(br-.45,.2,1.6,c,g,0,3.48,-.9,.08,.03);kb(br-.5,1.9,.1,0x3a4256,g,0,2.5,-1.6,.04,.0);schild(1.0,.28,'#ffffff',[['STAU 1',88,.78]],g,0,.68,1.62);return g};
export const lenker=(g,x)=>{const l=grp(x,1.72,.05,g);const m=co(new T.TorusGeometry(.42,.06,10,30),0x14161f,l,0,0,0,.014);m.rotation.x=-.6;return l};
// Aktivist: Warnweste, Wollmütze
export const kleber=(m=0x7be08f,h=0xf2b48c)=>{const n=nulli({haut:h,pulli:0xd6ee3a,hose:0x5a6b48,schuh:0x7a4a2a});s.add(n.G);co(new T.SphereGeometry(.5,28,14,0,7,0,1.45),m,n.K,0,.84,-.02,.024).scale.set(1,1.05,.92);{const r=co(new T.TorusGeometry(.44,.1,10,30),m,n.K,0,1.02,-.02,.02);r.rotation.x=1.57;r.scale.y=.93}ku(.2,0xffffff,n.K,.02,1.48,0,.016);[.95,1.2].forEach(y=>zy(.475-.02*(y>1),.485-.02*(y>1),.08,0xf4f4e0,n.G,0,y-.05,0,0));return n};
export const klebt=(n,x,z,t)=>{n.G.visible=true;n.haltung('sitz');n.G.position.set(x,-.52,z);n.hand(0,-.75,.62,.75);n.hand(1,.6,1.3,.5)};
