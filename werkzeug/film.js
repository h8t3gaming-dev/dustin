// Kurzform für schnelle Clips. film(S,R,B,{jedes,nach}): S Szenenliste, R Rollen {m:{n:Figur,p:[x,y,z],l:'laune',h:Höhe}|{g:Gruppe,ges:Gesicht,p,h}}, B je Szene:
// {c:'m'|'alle'|[cam6], z:Abstand, w:Wackeln, weg:'fk', nur:'m', l:{m:'wut'}, g:{m:'hoch'}, blick:{m:[x,y]}, t:[Text,Stil,größe], x:(u,t)=>{}}
import {T,cl,io,mix,co,s,cam,cp,ka,reset,start,wer,ROT,GRUEN,GELB,PINK,ei,ku,kb,zy,flach} from './steuer.js';
export * from './steuer.js';
const ST={r:ROT,g:GRUEN,y:GELB,p:PINK,w:''};
export const geste=(n,w,t)=>{const h=n.hand;({hoch:()=>{h(0,-.85,2.3+.12*Math.sin(t*15),.3);h(1,.85,2.3+.12*Math.cos(t*15),.3)},faust:()=>{h(0,-.85,2.0+.1*Math.sin(t*18),.3);h(1,.85,2.0+.1*Math.cos(t*18),.3)},zeigr:()=>h(1,.82,1.85,.4,-.6,1),zeigl:()=>h(0,-.82,1.85,.4,.6,1),oben:()=>h(1,.7,2.45,.3,-.1,1),wink:()=>h(0,-.85,2.0+.12*Math.sin(t*12),.35),winkr:()=>h(1,.85,2.0+.12*Math.sin(t*12),.35),achsel:()=>{h(0,-.95,1.65,.4);h(1,.95,1.65,.4)},huefte:()=>{h(0,-.55,1.05,.32);h(1,.55,1.05,.32)},kinn:()=>h(1,.22,1.78,.62),halt:()=>{h(0,-.42,1.4,.72);h(1,.42,1.4,.72)},klopf:()=>h(1,.45,1.9+.16*Math.sin(t*22),.75),lach:()=>{h(0,-.18,1.05,.55);h(1,.2,1.05,.55)},trage:()=>{h(0,-.7,1.35,.7);h(1,.7,1.35,.7)}})[w]?.()};
export const film=(S,R,B,o={})=>{const k=Object.keys(R);let lx={};start(S,(N,u,t,{o:mo,w})=>{const b=B[N]||{},sp=wer(t);
 k.forEach((r,i)=>{const q=R[r],G=q.n?q.n.G:q.g;if(q.n){reset(q.n,t+i*1.1);if(q.sitz)q.n.haltung('sitz')}else G.rotation.set(0,0,.02*Math.sin(t*2.3+i));G.position.set(...q.p);G.scale.setScalar(q.s||1);if(q.sc)G.scale.set(...q.sc);G.visible=b.nur?b.nur.includes(r):!(b.weg??o.weg??'').includes(r);if(b.g?.[r]&&q.n)geste(q.n,b.g[r],t)});
 const f={};k.forEach((r,i)=>f[r]={laune:b.l?.[r]||R[r].l||'platt',t:t+i*.9,o:sp==r?mo:0,w,lx:b.blick?.[r]?.[0]||0,ly:b.blick?.[r]?.[1]||0});
 o.jedes?.(N,u,t,f);
 let c=b.c||'alle';if(typeof c=='string'){const q=R[c];if(q){const h=q.h??2.05,p=q.p,z=b.z||5.6;c=[p[0]+(b.dx||0),p[1]+h+.6,p[2]+z,p[0]+(b.dx||0),p[1]+h,p[2]]}else{const a=o.alle||[0,2.9,10.4,0,2.15,1.2];c=b.z?[a[0],a[1],a[5]+b.z,a[3],a[4],a[5]]:a}}
 if(b.w){const e=b.w*Math.exp(-u*(b.wd||6));const X=e*Math.sin(u*80),Y=e*Math.cos(u*67);c=[c[0]+X,c[1]+Y,c[2],c[3]+X,c[4]+Y,c[5]]}ka(c,u,b.zu??.25);
 b.x?.(u,t,f);k.forEach(r=>{(R[r].n?R[r].n.gesicht:R[r].ges)(f[r])});o.nach?.(N,u,t,f);
},(N,u,K)=>{const b=B[N]||{};if(b.t){const[x,st='y',gr=78]=b.t,W=x.length*gr*.6+96;K(Math.max(40,540-W/2),90,x,(u-(b.tv??.1)),-3,ST[st]+`font-size:${gr}px`)}if(N=='folge'||N=='schluss'||N=='ende')K(180,90,'❤ Like + Folgen',N=='folge'?u-.12:1,-3,PINK);if(b.punkt)K(440,90,'…',u-.12,0,'font-size:120px;padding:0 50px 30px');if(b.q)K(60,1790,b.q,1,0,'font-size:34px;padding:10px 20px;border-width:5px;opacity:.9')})};
