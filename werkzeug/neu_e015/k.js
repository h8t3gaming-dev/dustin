import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,ku,ei,gs,grp,wer,ka,reset,B,kappe,arbeiter,wand} from '../steuer.js';
s.background=new T.Color(0x9ecfe0);
wand(s,26,14,'#a6d8e6','#98cddd');boden(s,0xb57b4a,26,14,2.5);kb(26,.35,.1,0xffffff,s,0,.17,-2.5,.02,.02);
/* Rohr mit Gesicht (Muffe) */
const R=grp(0,4.9,-1.7);const RO=0x9aa6c0;{const m=zy(.36,.36,14,RO,R,0,0,0,.028);m.rotation.z=Math.PI/2}[-1.05,1.05].forEach(x=>{const m=zy(.5,.5,.28,0x7b86a2,R,x,0,0,.024);m.rotation.z=Math.PI/2});{const m=zy(.62,.62,1.85,0xb8c2d8,R,0,0,0,.028);m.rotation.z=Math.PI/2}const RK=grp(0,0,0,R),rg=gs(RK,0,.02,.66,.95,0xb8c2d8);const TA=grp(.62,-.02,0,R);[0,1,2].forEach(i=>{const m=zy(.66,.66,.34,[0xffd23f,0xf2c02e,0xffd23f][i],TA,0,.0,0,.02);m.rotation.z=Math.PI/2+.16*(i-1);m.position.x=.1*(i-1)});
/* Fernseher */
const TV=grp(0,0,-1.5);kb(2.6,.8,1.0,0x7a4a2a,TV,0,.4,0,.05,.026);kb(2.7,1.7,.2,0x14161f,TV,0,1.85,0,.08,.03);const BI=flach(2.45,1.45,0x5b8fd8,TV,0,1.85,.12),B2=flach(2.45,1.45,cv(490,290,g=>{for(let y=0;y<29;y++)for(let x=0;x<49;x++){const q=(x*73+y*149+x*y*7)%255;g.fillStyle=`rgb(${q},${q},${q})`;g.fillRect(x*10,y*10,10,10)}}),TV,0,1.85,.13);
const n=nulli();s.add(n.G);const h=arbeiter({haut:0xe8a078,pulli:0xe9b53f,hose:0x3f5f9a});kappe(h,0xe2483d,0xb52f2a);{const L=[-.22,.22].map(x=>kb(.13,.72,.06,0x3f5f9a,h.G,x,1.24,.4,.02,.012));[-1,1].forEach(q=>{const m=co(new T.CapsuleGeometry(.05,.16,6,12),0x5a3a20,h.K,q*.12,.42,.51,.012);m.rotation.z=Math.PI/2+q*.25})}
const KF=grp();{kb(1.0,.55,.5,0xe2483d,KF,0,.28,0,.05,.024);const m=co(new T.TorusGeometry(.22,.04,8,20,Math.PI),0x23283a,KF,0,.56,0,.012)}
const BE=grp();zy(.17,.13,.36,0xffffff,BE,0,0,0,.018);zy(.14,.14,.02,0x5a3320,BE,0,.18,0,0);const RL=grp();{const m=co(new T.TorusGeometry(.2,.09,12,28),0xffd23f,RL,0,0,0,.018)}
const RE=grp();kb(1.5,2.0,.05,0xfffaf0,RE,0,0,-.03,.02,.02);flach(1.42,1.9,cv(568,760,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,568,760);g.fillStyle='#0d1017';g.textAlign='center';g.font='900 70px Inter';g.fillText('RECHNUNG',284,110);g.fillRect(40,140,488,7);g.font='800 52px Inter';g.fillText('Anfahrt',284,270);g.fillStyle='#e2483d';g.font='900 150px Inter';g.fillText('90 €',284,460);g.fillStyle='#7a8296';g.font='800 44px Inter';g.fillText('Strecke: 4 Meter',284,620)}),RE,0,0,0);
const TR=[...Array(3)].map(()=>{const m=ku(.1,0x4aa8ee,s,0,0,0,.014);m.scale.y=1.4;return m}),SP=[...Array(26)].map(()=>ku(.13,0x4aa8ee,s,0,0,0,.014));
const WA=new T.Mesh(new T.BoxGeometry(26,3,9),new T.MeshBasicMaterial({color:0x4aa8ee,transparent:true,opacity:.72}));WA.position.set(0,-1.5,1);s.add(WA);const EN=grp();{ei(.4,.28,.28,0xffd23f,EN,0,.2,0,.018);ku(.22,0xffd23f,EN,.25,.58,0,.018);const c=co(new T.ConeGeometry(.08,.22,8),0xff8a2a,EN,.52,.55,0,.012);c.rotation.z=-1.57;ku(.035,0x0d1017,EN,.32,.65,.2,0)}
const S=[[0,'oh'],[at(1,0)-.05,'was'],[at(2,0)-.05,'pfusch'],[at(3,0)-.05,'sie'],[E[3]+.06,'still'],[at(4,0)-.05,'sauber'],[at(5,0)-.05,'tropft'],[at(6,0)-.05,'muss'],[at(7,0)-.05,'fern'],[at(8,0)-.05,'warm'],[at(9,0)-.05,'halte'],[at(10,0)-.05,'teil'],[at(11,0)-.05,'auto'],[at(12,0)-.05,'kaffee'],[at(13,0)-.05,'wann'],[at(14,0)-.05,'donner'],[at(15,0)-.05,'welch'],[at(16,0)-.05,'ja'],[E[16]+.05,'still2'],[at(17,0)-.05,'band'],[at(18,0)-.05,'nein'],[E[18]+.04,'platz'],[at(19,0)-.05,'macht'],[at(20,0)-.05,'neben'],[at(21,0)-.05,'aussen'],[at(22,0)-.05,'folge'],[at(23,0)-.05,'bis'],[E[23]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w,lx:.6},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,lx:-.5},f={laune:'schreck',t:t+1.7,o:sp=='f'?o:0,w};
 reset(n,t);reset(h,t+1);n.G.position.set(-1.25,0,.7);h.G.position.set(1.15,0,.7);KF.visible=true;KF.position.set(2.1,0,1.2);BE.visible=RL.visible=RE.visible=EN.visible=TA.visible=false;SP.forEach(m=>m.visible=false);n.G.visible=h.G.visible=true;R.rotation.z=0;
 const nass=['platz','macht','neben','aussen','folge','bis','ende'].includes(N);WA.visible=nass;BI.visible=!nass&&!['fern'].includes(N);B2.visible=N=='fern'||nass;TA.visible=['nein',...['platz','macht','neben','aussen','folge','bis','ende']].includes(N);
 TR.forEach((m,i)=>{m.visible=!nass&&i<(N=='halte'?3:1);const q=(t*.95+i/3)%1;m.position.set((i-1)*.35*(N=='halte'?1:0),4.3-1.6*q*q,-1.1);m.visible=m.visible&&q<1});
 const mann=(z=6.8)=>ka([1.15,2.8,z,1.15,2.2,.7],u),nul=(z=6.8)=>ka([-1.25,2.8,z,-1.25,2.2,.7],u),zwei=(z=11.4)=>ka([0,3.1,z,0,2.55,0],u),rohr=(z=5.4)=>{n.G.visible=h.G.visible=false;ka([0,4.6,z,0,4.35,-1.7],u)};
 const hoehe=N=='platz'?mix(0,.5,io(cl(u/.9))):N=='macht'?.6:N=='neben'?.7:N=='aussen'?.8:1.0;if(nass){WA.position.y=-1.5+hoehe+.03*Math.sin(t*3);EN.visible=true;EN.position.set(.2+.25*Math.sin(t*.8),WA.position.y+1.42+.05*Math.sin(t*4),2.4);EN.rotation.z=.08*Math.sin(t*4);SP.forEach((m,i)=>{m.visible=true;const q=(t*1.5+i/26)%1,x=(i%7-3)*.55;m.position.set(.5+x*q*1.4,4.8+.9*q-5*q*q,-1.0+1.6*q);})}
 if(N=='oh'){k.laune='schreck';k.lx=-.3;k.ly=.9;h.hand(0,-.5,2.1,.45);ka([.3,3.6,11,.3,3.2,0],u,.5)}
 else if(N=='was'){a.laune='schreck';nul()}
 else if(N=='pfusch'){k.laune='wut';k.ly=.8;h.hand(0,-.75,2.6,.2,.2,1);ka([.7,3.3,9,.7,2.9,0],u)}
 else if(N=='sie'){a.laune='skeptisch';n.hand(1,.8,1.85,.4,-.7,1);nul(6.2)}
 else if(N=='still'){k.laune='platt';k.lx=0;mann(5.8)}
 else if(N=='sauber'){k.laune='froh';k.ly=.8;k.lx=-.3;mann(6.2)}
 else if(N=='tropft'){a.laune='wut';a.ly=.6;n.hand(1,.75,2.4,.2,-.3,1);zwei()}
 else if(N=='muss'){k.laune='platt';mann(6.2)}
 else if(N=='fern'){a.laune='schreck';ka([-.35,2.9,9.2,-.35,2.35,0],u)}
 else if(N=='warm'){k.laune='froh';mann(6)}
 else if(N=='halte'){f.laune='schreck';R.rotation.z=.02*Math.sin(t*40);rohr()}
 else if(N=='teil'){k.laune='skeptisch';k.ly=.7;h.hand(1,.25,1.85,.6);mann(6.6)}
 else if(N=='auto'){a.laune='skeptisch';nul(6.2)}
 else if(N=='kaffee'){k.laune='froh';BE.visible=true;h.hand(0,-.45,1.7,.7);BE.position.set(.68,1.85,1.45);mann(6)}
 else if(N=='wann'){a.laune='platt';nul(6)}
 else if(N=='donner'){k.laune='platt';mann(5.8)}
 else if(N=='welch'){a.laune='skeptisch';nul(5.6)}
 else if(N=='ja'){k.laune='platt';k.lx=0;mann(5.2)}
 else if(N=='still2'){a.laune='platt';a.lx=0;nul(5)}
 else if(N=='band'){k.laune='froh';RL.visible=true;h.hand(1,.8,2.2,.4);RL.position.set(1.98,2.45,1.15);RL.rotation.y=t*3;mann(6.6)}
 else if(N=='nein'){f.laune='platt';rohr(5)}
 else if(N=='platz'){a.laune=k.laune='schreck';f.laune='schreck';f.o=1;R.rotation.z=.03*Math.sin(t*50);n.hand(0,-.8,2.4,.3);n.hand(1,.8,2.4,.3);h.hand(0,-.8,2.4,.3);h.hand(1,.8,2.4,.3);ka([.05*Math.sin(t*60)*Math.exp(-u*4),3.4,12.4,0,2.9,0],0)}
 else if(N=='macht'){k.laune='froh';k.lx=0;RE.visible=true;RE.position.set(-.05,2.3,1.6);h.hand(0,-.55,1.8,.7);ka([.55,3.0,9.4,.55,2.4,.7],u)}
 else if(N=='neben'){a.laune='wut';n.hand(0,-.85,2.1+.1*Math.sin(t*18),.3);n.hand(1,.85,2.1+.1*Math.cos(t*18),.3);nul(6.4)}
 else if(N=='aussen'){k.laune='platt';mann(5.8)}
 else if(N=='folge'){a.laune='froh';a.lx=0;n.G.position.y=.25+.06*Math.sin(t*3);n.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);nul(7.8)}
 else{k.laune='froh';k.lx=0;h.G.position.y=.1;h.hand(1,.85,2.1+.12*Math.sin(t*14),.35);mann(6.6)}
 n.gesicht(a);h.gesicht(k);rg(f);
},(N,u,K)=>{const f=u-.12;if(N=='sie')K(300,90,'Letztes Jahr',f,-3,GELB);if(N=='still'||N=='still2')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='muss')K(270,90,'Das muss so!',f,-3,GRUEN+'font-size:82px');if(N=='donner')K(320,90,'Donnerstag',f,-3,GELB);if(N=='band')K(230,90,'Hält für immer',f,-3,GRUEN);if(N=='platz')K(300,90,'PLATSCH!',f,-4,ROT+'font-size:104px');if(N=='aussen')K(280,90,'Weltreise',f,-3,GELB);if(['folge','bis','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
