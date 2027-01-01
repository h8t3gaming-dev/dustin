// Affe (Makak) im Comic-Look auf dem Gerüst der Hausfigur, gleiche Methoden wie nulli(). n.S = Schwanz
import {T} from './figur.js';import {co,nulli} from './comic.js';
export function affe({fell=0x9a8f86,haut=0xf0b9a0,hell=0xd9d0c4}={}){const n=nulli({haut,pulli:fell,hose:fell,schuh:haut}),K=n.K;
 K.children.forEach(m=>{if(m.geometry&&m.geometry.type=='CapsuleGeometry'&&m.position.y>1.1)m.visible=false});n.G.children.forEach(m=>{if(m.geometry&&m.geometry.type=='CapsuleGeometry'&&m.position.y>1.3)m.visible=false});
 const e=(p,c,x,y,z,a,b,d,th=.02)=>{const g=new T.SphereGeometry(1,30,22);g.scale(a,b,d);return co(g,c,p,x,y,z,th)};
 e(K,fell,0,.6,-.16,.7,.78,.5,.026);[-1,1].forEach(s=>{e(K,fell,s*.72,.62,-.12,.24,.26,.12);e(K,haut,s*.73,.62,-.02,.15,.17,.06,0);const b=e(K,hell,s*.5,.2,.02,.16,.3,.14,.018);b.rotation.z=s*.35;e(K,0x8a4a40,s*.055,.44,.492,.028,.02,.02,0)});
 [[-.14,.3],[0,0],[.14,-.3]].forEach(([x,r])=>{const k=co(new T.ConeGeometry(.12,.42,12),fell,K,x,1.44,-.14,.018);k.rotation.z=r});
 const b=e(n.G,hell,0,1.02,.3,.3,.36,.2,0);b.receiveShadow=false;
 const c=new T.CatmullRomCurve3([[0,.75,-.35],[.5,.5,-.5],[1.0,.8,-.5],[1.05,1.5,-.5],[.8,1.75,-.5],[.7,1.5,-.5]].map(p=>new T.Vector3(...p)));n.S=co(new T.TubeGeometry(c,40,.075,10),fell,n.G,0,0,0,.018);return n}
// Brille: brille(Elternteil,Farbe,Sonnenbrille). Auf der Nase von nulli/affe: position (0,.62,.58)
export function brille(p,c=0x2b3a8f,dunkel=false){const G=new T.Group();p.add(G);[-1,1].forEach(q=>{co(new T.TorusGeometry(.17,.035,10,28),c,G,q*.21,0,0,.012);if(dunkel){const m=new T.Mesh(new T.CircleGeometry(.17,28),new T.MeshBasicMaterial({color:0x14161f}));m.position.set(q*.21,0,.0);G.add(m)}});co(new T.BoxGeometry(.1,.05,.05),c,G,0,.02,0,.008);return G}
