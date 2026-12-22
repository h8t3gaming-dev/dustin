import {T,cl,io,mix,cv,kasten,renderer,licht,lippen} from '../figur.js';import {TM,co,nulli} from '../comic.js';
const r=renderer(1.12);r.toneMapping=T.NoToneMapping;const D=await(await fetch('t.json')).json(),L=await(await fetch('lip.json')).json(),A=D.map(x=>x.a),E=D.map(x=>x.b),at=(i,q)=>A[i]+q*(E[i]-A[i]);
const s=new T.Scene();s.background=new T.Color(0x1c2444);const cam=new T.PerspectiveCamera(40,9/16,.05,120);
const he=new T.HemisphereLight(0xffffff,0x8a8ab0,1.5);s.add(he);const su=licht(s,0xfff1dc,1.6,-4,7,8,9);
const kb=(w,h,d,c,p,x,y,z,ra=.05,th=.02)=>co(kasten(w,h,d,ra),c,p,x,y,z,th),zy=(a,b,h,c,p,x,y,z,th=.018)=>co(new T.CylinderGeometry(a,b,h,28),c,p,x,y,z,th),ku=(q,c,p,x,y,z,th=.018)=>co(new T.SphereGeometry(q,24,18),c,p,x,y,z,th),kr=(q,c,p,x,y,z)=>{const m=new T.Mesh(new T.CircleGeometry(q,24),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m},tf=(w,h,W,H,f,p,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(W,H,f)}));m.position.set(x,y,z);p.add(m);return m};
/* Kino bei Nacht */
const K=new T.Group();s.add(K);co(new T.PlaneGeometry(24,14),0x7a3a4e,K,0,5,-3,0);const bo=co(new T.PlaneGeometry(24,16),0x8d97b5,K,0,0,3,0);bo.rotation.x=-Math.PI/2;
kb(3.8,3.2,.2,0x2a1a28,K,0,1.6,-2.95,.03);[-.95,.95].forEach(x=>{kb(1.7,2.9,.1,0xffd98a,K,x,1.5,-2.8,.03);kb(.08,.8,.1,0xf0c04a,K,x*.22,1.4,-2.7,.02,.01)});
kb(5.6,1.5,.7,0xf4f0e4,K,0,4.35,-2.6,.06,.028);tf(5.2,1.15,1300,288,g=>{g.fillStyle='#fffbe8';g.fillRect(0,0,1300,288);g.fillStyle='#d1302c';g.font='900 190px Inter';g.textAlign='center';g.fillText('KINO',650,215)},K,0,4.35,-2.24);
const bl=[...Array(24)].map((_,i)=>{const o=i<12;return kr(.09,0xffe28a,K,-2.6+(i%12)*.473,o?5.18:3.54,-2.2)});
[[-3.1],[3.1]].forEach(([x],i)=>{kb(1.3,1.9,.12,0x23283a,K,x,2.2,-2.9,.03);tf(1.14,1.72,342,516,g=>{g.fillStyle=i?'#3f7fc4':'#f0a83c';g.fillRect(0,0,342,516);g.fillStyle='#fff';g.font='900 54px Inter';g.textAlign='center';(i?['DER','LANGE','ABEND']:['WARTEN','TEIL 3']).forEach((z,j)=>g.fillText(z,171,190+j*70))},K,x,2.2,-2.83)});
const sn=[...Array(120)].map((_,i)=>{const m=kr(.03+.02*(i%3),0xffffff,s,0,0,0);m.userData=[(i*37%100)/100*9-4.5,(i*53%100)/100,(i*71%100)/100*5-2];return m});
/* Taube */
const taube=()=>{const G=new T.Group();const b=ku(.3,0x8f98ab,G,0,.24,0,.014);b.scale.set(1.25,.9,.85);const k=ku(.18,0x6f7a92,G,.3,.56,.02,.014);zy(.12,.17,.22,0x4fa08a,G,.24,.4,.01,.012);const s1=co(new T.ConeGeometry(.055,.16,12),0xf0a83c,G,.5,.54,.03,.01);s1.rotation.z=-1.57;const e=kr(.065,0xffffff,G,.33,.6,.195);kr(.032,0x0d1017,G,.345,.6,.205);const f=ku(.22,0x6f7a92,G,-.08,.26,.17,.012);f.scale.set(1.2,.6,.4);const t=kb(.3,.06,.24,0x6f7a92,G,-.42,.22,0,.02,.012);t.rotation.z=.25;return G};
const TA=taube(),TB=[0,1,2].map(()=>{const m=taube();m.scale.setScalar(.5);s.add(m);return m});s.add(TA);
/* Bad */
const B=new T.Group();B.position.set(40,0,0);s.add(B);const ft=cv(512,512,g=>{g.fillStyle='#7cc4d6';g.fillRect(0,0,512,512);g.strokeStyle='#a4dbe8';g.lineWidth=10;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,512);g.moveTo(0,i*64);g.lineTo(512,i*64);g.stroke()}});co(new T.PlaneGeometry(14,12),new T.MeshToonMaterial({map:ft}),B,0,4,-2.2,0);const bb=co(new T.PlaneGeometry(16,12),0xe8e0d0,B,0,0,2,0);bb.rotation.x=-Math.PI/2;
const wa=co(kasten(4.6,1.35,1.9,.35),0xffffff,B,0,.85,.5,.03);kb(4.9,.2,2.15,0xf4f8fa,B,0,1.52,.5,.08,.024);[-1.8,1.8].forEach(x=>ku(.2,0xf0c04a,B,x,.18,1.1,.014));for(let i=0;i<34;i++){const a=i*2.4;ku(.2+.1*(i%3),0xffffff,B,-2+((i*37)%40)/10,1.66+.07*(i%3),.5+.75*Math.sin(a),.012)}
const EN=new T.Group();B.add(EN);{const b=ku(.3,0xffd23f,EN,0,.2,0,.016);b.scale.set(1.2,.8,1);ku(.21,0xffd23f,EN,.2,.52,0,.016);const q=co(new T.ConeGeometry(.08,.18,12),0xf07a2a,EN,.45,.48,0,.012);q.rotation.z=-1.57;kr(.05,0x0d1017,EN,.25,.58,.2);const f=ku(.16,0xf0b82a,EN,-.08,.22,.26,.012);f.scale.set(1.2,.7,.4)}
const n=nulli(),k=nulli({haut:0xf07f8f,pulli:0xf07f8f}),bm=nulli({haut:0xf07f8f,pulli:0xf4f4f0,hose:0xf07f8f});s.add(n.G,k.G,bm.G);
/* Badekappe, Bademantel */
[k,bm].forEach(f=>{const h=co(new T.SphereGeometry(.66,28,16,0,7,0,1.25),0x8b5fb8,f.K,0,.62,0,.02);h.scale.set(.98,1.13,.98);for(let i=0;i<7;i++)kr(.06,0xffffff,f.K,-.36+.12*i,1.02+.1*Math.sin(i),.44+.02*Math.sin(i))});
{const g=co(new T.TorusGeometry(.53,.08,10,30),0x8bb8e8,bm.G,0,.86,0,.014);g.rotation.x=Math.PI/2}
/* Mütze aus Schnee */
const SM=co(new T.SphereGeometry(.6,24,14,0,7,0,1.15),0xffffff,n.K,0,.72,0,.018);const TEL=[n,k].map(f=>kb(.26,.5,.06,0x23283a,f.G,0,0,0,.05,.012));const WO=[0,1].map(()=>{const m=new T.Mesh(new T.CircleGeometry(.3,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true}));s.add(m);return m});
const S=[[0,'kino'],[at(0,.42),'warte'],[at(0,.68),'chat'],[at(1,0)-.05,'bad'],[at(1,.6),'bad2'],[at(2,0)-.05,'ruf'],[at(3,0)-.05,'kev1'],[at(4,0)-.05,'ecke'],[at(4,.5),'ente'],[at(5,0)-.05,'film'],[at(5,.42),'schnee'],[at(5,.6),'taube'],[at(6,0)-.05,'stau'],[at(7,0)-.05,'auto'],[at(7,.42),'schein'],[at(8,0)-.05,'zehn'],[at(8,.55),'kinder'],[at(9,0)-.05,'kommt'],[at(9,.42),'mantel'],[at(9,.8),'mantel2'],[at(10,0)-.05,'frueh'],[E[10]+.05,'blick'],[at(11,0)-.05,'folge'],[at(11,.6),'folge2'],[E[11]+.2,'ende']];
const cp=(x,y,z,a,b,q,f=40)=>{cam.fov=f;cam.position.set(x,y,z);cam.lookAt(a,b,q);cam.updateProjectionMatrix()};
window.R3=t=>{let i=0;S.forEach((q,j)=>{if(t>=q[0])i=j});const[s0,N]=S[i],u=t-s0,{o,w}=lippen(L,t),d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.05),sp=d>=0?D[d].sp:'',ko=sp=='k'?o:0;
 const g={laune:'platt',t,o:0,w:.4},q={laune:'froh',t:t+1,o:ko,w},bad=['bad','bad2','kev1','ente','stau'].includes(N),sch=t>=at(5,.3)&&!bad;K.visible=!bad;B.visible=bad;
 n.G.visible=!bad;k.G.visible=bad;bm.G.visible=false;TA.visible=false;TB.forEach(m=>m.visible=false);SM.visible=t>=at(5,.4);SM.scale.set(1,t>=at(8,0)?1.35:.95,1);TEL.forEach(m=>m.visible=false);WO.forEach(m=>m.visible=false);
 sn.forEach(m=>{m.visible=sch;const[a,b,c]=m.userData;const y=7.5*(1-((b+t*.16)%1));m.position.set(a+.25*Math.sin(t*1.5+b*9),y,c)});bl.forEach((m,j)=>m.material.color.setHex((j+Math.floor(t*4))%2?0xfff0b0:0xd98a2a));
 n.haltung('steh');n.G.position.set(0,0,.3);n.G.rotation.set(0,0,0);n.K.rotation.set(0,0,.03*Math.sin(t*2));n.hand(0,-.62,.95,.15);n.hand(1,.62,.95,.15);
 k.haltung('steh');k.G.position.set(40,.55,.35);k.G.rotation.set(0,0,0);k.K.rotation.set(0,0,.04*Math.sin(t*2.2));k.hand(0,-.75,1.35,.5,.3);k.hand(1,.75,1.35,.5,-.3);EN.position.set(1.25,1.8+.04*Math.sin(t*3),1.0);EN.rotation.set(0,-.3,.08*Math.sin(t*2.5));
 const tel=(f,j)=>{f.hand(1,.72,1.95,.3,.1);TEL[j].visible=true;TEL[j].position.set(.66,2.02,.42);TEL[j].rotation.set(0,.5,.15)};
 const tau=(viele)=>{TA.visible=true;const e=new T.Vector3(.02,1.42+(t>=at(8,0)?.1:0),0);n.K.localToWorld(e);n.G.updateMatrixWorld(true);TA.position.copy(e).add(new T.Vector3(0,.0,.05));TA.rotation.z=.05*Math.sin(t*5);if(viele)TB.forEach((m,j)=>{m.visible=true;m.position.set(n.G.position.x+[-.62,.5,.66][j],[2.95,3.0,1.42][j]-(j==2?0:.08),n.G.position.z+[.12,.1,.12][j]);m.rotation.z=.1*Math.sin(t*7+j*2)})};
 n.G.updateMatrixWorld(true);
 if(N=='kino'){g.laune='froh';cp(0,2.6,8.4-.5*u,0,2.7,-1,44)}
 else if(N=='warte'){g.laune='froh';n.hand(1,.72,2.25+.12*Math.sin(t*12),.35,-.25*Math.sin(t*12));cp(0,2.5,4.8-.3*u,0,2.1,0)}
 else if(N=='chat'){g.laune='froh';g.ly=-.6;n.hand(1,.35,1.45,.75,0);TEL[0].visible=true;TEL[0].position.set(.3,1.6,.95);TEL[0].rotation.set(-.4,0,0);cp(0,2.5,4.4-.2*u,0,2.25,0)}
 else if(N=='bad'){cp(40,2.7,7.4-.5*u,40,1.95,0,42)}
 else if(N=='bad2'){k.hand(0,-.75,1.9,.4,.5);k.hand(1,.75,1.9,.4,-.5);q.laune='froh';cp(40,2.8,4.9-.3*u,40,2.35,0)}
 else if(N=='ruf'){tel(n,0);g.laune='skeptisch';g.lx=.6;cp(.1,2.5,4.2-.3*u,.1,2.15,0)}
 else if(N=='kev1'){tel(k,1);cp(40.1,2.9,4.4-.3*u,40.1,2.5,0)}
 else if(N=='ecke'){tel(n,0);g.laune='skeptisch';cp(.05,2.5,3.2-.25*u,.05,2.2,0)}
 else if(N=='ente'){k.G.visible=true;const z=1+.1*Math.max(0,Math.sin(t*16));EN.scale.set(z,2-z,1);EN.position.y+=.28;cp(41.35,2.5,4.4-.3*u,41.35,1.85,1,38)}
 else if(N=='film'){cp(0,2.6,7.4-.3*u,0,2.4,-1,44)}
 else if(N=='schnee'){g.ly=.7;cp(0,2.5,3.8-.2*u,0,2.2,0)}
 else if(N=='taube'){tau();g.laune='platt';g.ly=.9;cp(0,2.8,4.6-.3*u,0,2.45,0)}
 else if(N=='stau'){q.laune='wut';EN.position.set(40.0-40,2.0+.05*Math.sin(t*20),1.35);EN.rotation.y=-1.2;k.hand(0,-.38,1.55,.85,.3);k.hand(1,.38,1.55,.85,-.3);cp(40,2.9,4.9-.3*u,40,2.4,0)}
 else if(N=='auto'){tau();g.laune='platt';tel(n,0);cp(0,2.7,4.4-.2*u,0,2.4,0)}
 else if(N=='schein'){tau();g.laune='wut';cp(0,2.7,3.5-.2*u,0,2.45,0)}
 else if(N=='zehn'){tau();cp(0,2.6,7.0-.3*u,0,2.4,0,42)}
 else if(N=='kinder'){tau(true);g.laune='platt';g.ly=.8;cp(0,2.8,4.4-.25*u,0,2.5,0)}
 else if(N=='kommt'||N=='mantel'||N=='mantel2'||N=='frueh'){bm.G.visible=true;bm.haltung('steh');if(N=='kommt'){n.G.position.x=-.75;tau(true);n.G.rotation.y=.3;g.lx=.8;bm.haltung('geh',t);bm.G.position.set(mix(3.2,.85,cl(u/1.1)),0,.2);bm.G.rotation.y=-.8;bm.hand(1,.72,2.2,.35,0);bm.gesicht(q);cp(.05,2.5,7.6,.05,2.1,0,42)}else{n.G.visible=false;bm.G.position.set(0,0,.2);bm.G.rotation.y=0;bm.K.rotation.set(0,0,.05*Math.sin(t*2.4));if(N=='frueh'){bm.hand(0,-.75,1.75,.4,.6);bm.hand(1,.75,1.75,.4,-.6)}else{bm.hand(0,-.62,.95,.15);bm.hand(1,.72,2.25+.1*Math.sin(t*12),.35,0)}bm.gesicht(q);N=='mantel'?cp(0,2.3,6.2-.3*u,0,1.75,0,42):cp(0,2.5,3.9-.3*u,0,2.1,0)}}
 else if(N=='blick'){tau(true);g.laune='wut';cp(0,2.7,3.6-.3*u,0,2.5,0)}
 else{bm.G.visible=true;bm.haltung('steh');n.G.position.x=-.75;bm.G.position.set(.8,0,.2);n.G.updateMatrixWorld(true);tau(true);if(N=='folge'){g.laune='froh';g.o=o;g.w=w}else{g.laune=N=='ende'?'wut':'froh';g.o=N=='ende'?0:o;g.w=w;g.lx=N=='ende'?.8:0}q.laune='froh';bm.K.rotation.set(0,0,.05*Math.sin(t*2.4));bm.hand(0,-.62,.95,.15);bm.hand(1,.72,2.25+.1*Math.sin(t*12),.35,0);bm.gesicht(q);N=='folge'?cp(-.55,2.6,4.9-.3*u,-.55,2.3,0):cp(.02,2.6,7.4-.2*u,.02,2.15,0,42)}
 if(N!='ente')EN.scale.setScalar(1);n.gesicht(g);k.gesicht(q);r.render(s,cam);return[N,u]};
window.R=t=>{const[N,u]=R3(t);let h='';const K=(x,y,txt,q,rot=0,ex='')=>h+=`<div class=k style="left:${x}px;top:${y}px;transform:rotate(${rot}deg) scale(${pop(q/.2)});${ex}">${txt}</div>`;const GR='background:#7be08f;',RO='background:#e2483d;color:#fff;',GE='background:#ffd23f;';
 if(N=='warte')K(400,170,'20:00',u-.05,-3,GE);if(N=='chat')K(150,150,'Kevin: bin in 5 min da 👍',u-.1,-2,'background:#d6f7c8;font-size:62px');if(N=='bad')K(330,180,'Kevin. Live.',u-.3,-3,RO);if(N=='ruf')K(400,170,'20:10',u-.05,-3,GE);if(N=='ente')K(390,190,'QUIETSCH',u-.1,-5,GE);if(N=='film')K(400,150,'20:30',u-.05,-3,GE);if(N=='stau')K(330,170,'Brumm brumm',u-.2,3);if(N=='schein')K(270,150,'Führerschein: 0',u-.2,-3,RO);if(N=='zehn')K(400,150,'22:00',u-.05,-3,GE);if(N=='kinder')K(280,150,'Glückwunsch! 🐣',u-.2,3,GR);if(N=='mantel')K(350,150,'5 Minuten ✓',u-.2,-3,GR);if(N=='blick')K(420,140,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');
 if(['folge','folge2','ende'].includes(N))K(200,150,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,'background:#ff3d5e;color:#fff;font-size:78px');
 document.getElementById('o').innerHTML=h;untertitel(D,t,{m:'#ffd23f',f:'#ff9ed0',k:'#7be08f'})};window.ok=1;
