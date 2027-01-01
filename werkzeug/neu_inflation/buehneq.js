// Gemeinsamer Anfang jeder Szene: Renderer, Licht, Zeiten, Kästen, Schilder, Kamera, Einblendungen. Benutzung siehe c0561/k.js
import {T,cl,io,mix,cv,kasten,renderer,licht,lippen} from './figur.js';import {TM,co} from './comic.js';
export const D=await(await fetch('t.json')).json(),L=await(await fetch('lip.json')).json(),A=D.map(x=>x.a),E=D.map(x=>x.b),at=(i,q)=>A[i]+q*(E[i]-A[i]);
export const Q=location.search.includes('q');const r=renderer(1.12);if(Q){r.setSize(1920,1080,false)}r.toneMapping=T.NoToneMapping;export const s=new T.Scene(),cam=new T.PerspectiveCamera(40,Q?16/9:9/16,.05,400);
export const he=new T.HemisphereLight(0xffffff,0x8a90a0,1.6);s.add(he);export const su=licht(s,0xfff6e6,1.9,-4,8,7,10);
export const kb=(w,h,d,c,p,x,y,z,ra=.05,th=.02)=>co(kasten(w,h,d,ra),c,p,x,y,z,th),zy=(a,b,h,c,p,x,y,z,th=.018)=>co(new T.CylinderGeometry(a,b,h,28),c,p,x,y,z,th);
export const flach=(w,h,c,p,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(typeof c=='number'?{color:c}:{map:c}));m.position.set(x,y,z);p.add(m);return m};
// Schild mit einer oder mehreren Zeilen: zeilen=[[text,größe(px bei 400/Einheit),y-Anteil,farbe]]
export const schild=(w,h,bg,zeilen,p,x,y,z)=>flach(w,h,cv(Math.round(w*400),Math.round(h*400),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.textAlign='center';zeilen.forEach(([t,q,yy,c])=>{g.font=`900 ${q}px Inter`;g.fillStyle=c||'#0d1017';g.fillText(t,W/2,H*yy)})}),p,x,y,z);
export const leinwand=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return{g:c.getContext('2d'),t,w,h}};
export const boden=(p,c,w=40,d=24,z=4,y=0)=>{const f=co(new T.PlaneGeometry(w,d),c,p,0,y,z,0);f.rotation.x=-Math.PI/2;return f};
export const cp=(x,y,z,a,b,c,f=40)=>{cam.fov=f;cam.position.set(x,y,z);cam.lookAt(a,b,c);cam.updateProjectionMatrix()};
// szene(N,u,t,lip) stellt alles, schild2(N,u,K) zeichnet Einblendungen mit K(x,y,text,seit,drehung,css)
export const start=(S,szene,schilder)=>{window.R=t=>{let i=0;S.forEach((q,k)=>{if(t>=q[0])i=k});const[a,N]=S[i],u=t-a;szene(N,u,t,lippen(L,t));r.render(s,cam);let h='';const K=(x,y,txt,q,rot=0,ex='')=>h+=`<div class=k style="left:${Q?960:540}px;top:${Q?y*.25:y}px;translate:-50% 0;transform:rotate(${rot}deg) scale(${pop(q/.2)});${ex}">${txt}</div>`;schilder(N,u,K);document.getElementById('o').innerHTML=h;untertitel(D,t,{m:'#ffffff',f:'#ffd23f',k:'#7fd8ff',h:'#ffd23f',o:'#e6b8ff'})};window.SS=S;window.ok=1};
export const ROT='background:#e2483d;color:#fff;',GRUEN='background:#7be08f;',GELB='background:#ffd23f;',PINK="background:#ff3d5e;color:#fff;font-size:86px;";
export {T,cl,io,mix,cv,TM,co};
