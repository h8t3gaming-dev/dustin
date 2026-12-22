// Waschbär im Comic-Look auf dem Gerüst der Hausfigur. waschbaer() liefert dieselben Methoden wie nulli()
import {T} from './figur.js';import {co,nulli} from './comic.js';
export function waschbaer(){const F=0x9aa3b3,D=0x2b3040,n=nulli({haut:F,pulli:0x7f899c,hose:0x5d6678,schuh:D}),K=n.K;
 K.children.forEach(m=>{if(m.geometry&&m.geometry.type=='CapsuleGeometry'&&m.position.y>1.1)m.visible=false});n.G.children.forEach(m=>{if(m.geometry&&m.geometry.type=='CapsuleGeometry'&&m.position.y>1.3)m.visible=false});
 const z=(x,y)=>.5*Math.sqrt(Math.max(.02,1-(x/.56)**2-((y-.52)/.68)**2));
 [-1,1].forEach(s=>{const e=co(new T.SphereGeometry(.2,24,18),F,K,s*.38,1.08,-.02,.02);e.scale.set(1,1.1,.5);const i=co(new T.SphereGeometry(.12,20,14),D,K,s*.38,1.09,.075,0);i.scale.set(1,1.1,.35);
  const a=co(new T.SphereGeometry(1,28,20),D,K,s*.235,.6,z(.235,.6)-.052,0);a.scale.set(.25,.215,.06);a.rotation.set(-.06,s*.42,-s*.35);const w=co(new T.SphereGeometry(1,24,16),0xf3f4f6,K,s*.24,.86,z(.24,.86)-.05,0);w.scale.set(.2,.06,.06);w.rotation.set(-.4,s*.3,-s*.25)});
 const st=co(new T.SphereGeometry(1,20,16),D,K,0,.86,z(0,.86)-.05,0);st.scale.set(.055,.24,.06);st.rotation.x=-.35;
 const m=co(new T.SphereGeometry(1,28,20),0xf3f4f6,K,0,.29,z(0,.29)-.062,0);m.scale.set(.25,.19,.07);m.rotation.x=.2;const q=co(new T.SphereGeometry(.075,20,16),0x14161e,K,0,.445,z(0,.44)+.03,.012);q.scale.set(1.25,.85,.8);
 n.G.children.forEach(()=>0);const S=new T.Group();S.position.set(.1,.85,-.35);n.G.add(S);for(let i=0;i<8;i++){const b=co(new T.SphereGeometry(.24-.008*i,20,14),i%2?D:F,S,.13*i-.006*i*i+.1,.07*i+.013*i*i,-.02*i,.018);b.scale.set(1,.92,.92)}n.S=S;return n}
