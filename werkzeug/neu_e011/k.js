import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,mama,ku,ei,gs,grp,wolke,baum,tanne,haus,wer,ka,reset,B,kappe,arbeiter,wand,paket,wagen} from '../steuer.js';
s.background=new T.Color(0x9fdcf5);
/* Straße mit Wagen */
const V=grp();boden(V,0xaab2c2,50,30,3);[[-5.6,5.4,0xf2b84a],[-2.9,6.2,0xe8876a],[2.9,5.6,0x7fb8a8],[5.6,6.4,0x5b8fd8]].forEach(([x,h,c])=>haus(V,x,-8,2.5,h,c));const WG=wagen(V);WG.position.set(.7,0,-.6);wolke(V,-2.4,9,-11);
const GE=0xffcc1a,p=arbeiter({pulli:GE,hose:GE,haut:0xf2b48c});zy(.51,.55,.42,GE,p.K,0,1.26,0,.022);{const m=co(new T.CylinderGeometry(.44,.44,.05,26),0xe0a800,p.K,0,1.07,.34,.014);m.scale.z=.8;const c=cv(512,256,g=>{g.fillStyle='#ffcc1a';g.fillRect(0,0,512,256);g.fillStyle='#d8141c';g.font='900 215px Inter';g.textAlign='center';g.fillText('D4L',256,206)}),q=new T.Mesh(new T.CylinderGeometry(.525,.555,.34,24,1,true,-.68,1.36),new T.MeshBasicMaterial({map:c}));q.position.set(0,1.27,.004);p.K.add(q)}
const P=paket(s),P2=[...Array(5)].map((_,i)=>{const g=grp(0,0,0,s);kb(.9,.65,.7,[0xc98f55,0xb87f48][i%2],g,0,0,0,.03,.022);return g});
const SC=[...Array(9)].map((_,i)=>{const m=co(new T.ConeGeometry(.13+.03*(i%3),.34,3),[0x5bb8ff,0xffffff][i%2],s,0,0,0,.014);return m});
/* Hausaufgang */
const H=grp(40);co(new T.PlaneGeometry(14,14),new T.MeshToonMaterial({map:cv(1024,1024,g=>{g.fillStyle='#d9735c';g.fillRect(0,0,1024,1024);g.fillStyle='#e8866e';for(let y=0;y<18;y++)for(let x=0;x<10;x++)g.fillRect(x*114-(y%2?57:0)+5,y*57+5,104,47)})}),H,0,7,-2.4,0);boden(H,0xaab2c2,30,16,3);kb(3.4,.3,1.6,0xd5dbe8,H,.7,.14,-1.6,.04,.024);kb(2.5,4.4,.14,0xffffff,H,.7,2.45,-2.35,.04,.028);kb(2.1,4.1,.18,0x3f7f9a,H,.7,2.3,-2.27,.04,.024);kb(1.3,1.8,.08,0xbfeaff,H,.7,3.1,-2.16,.04,.016);ku(.12,0xffd23f,H,1.5,2.1,-2.1,.016);
const KL=grp(-1.15,2.7,-2.3,H);kb(.95,1.7,.16,0xc9d3e6,KL,0,0,0,.06,.022);for(let i=0;i<4;i++){kb(.5,.18,.05,0xffffff,KL,-.1,-.05-.22*i,.1,.02,.01);ku(.07,0xffd23f,KL,.3,-.05-.22*i,.1,.01)}for(let i=0;i<4;i++)kb(.55,.05,.03,0x3b4358,KL,0,.35+.11*i,.09,.01,0);
/* Wohnung */
const W=grp(80);wand(W,26,14,'#f4b9c4','#efaab7');boden(W,0xb57b4a,26,12,2);kb(26,.35,.1,0xffffff,W,0,.17,-2.5,.02,.02);const bi=grp(1.7,4.1,-2.5,W);kb(1.6,1.2,.1,0xffd23f,bi,0,0,0,.03,.022);flach(1.3,.9,0x7fd8ff,bi,0,0,.07);ku(.22,0xffffff,bi,.2,.1,.08,0);const f=mama({pulli:0x3fa66a});s.add(f.G);const HO=kb(.2,.75,.2,0xffffff,s,0,0,0,.08,.018);
/* Führerhaus */
const C=grp(120);co(new T.PlaneGeometry(20,14),0x9fdcf5,C,0,4,-6,0);[-5,-2,1.4,4.6].forEach((x,i)=>haus(C,x,-5,2.4,3.6+i%2,[0xf2b84a,0x7fb8a8,0xe8876a,0x5b8fd8][i]));kb(5.4,.5,.6,0x5a3f86,C,0,5.0,-1.5,.1,.03);[-2.5,2.5].forEach(x=>kb(.4,6,.5,0x5a3f86,C,x,2,-1.5,.08,.03));kb(2.0,3.2,.5,0x3b4358,C,0,1.7,-.9,.2,.028);kb(5.2,1.1,1,0x3b2f5a,C,0,.55,1.5,.1,.03);const GER=grp(120.85,2.0,1.3);kb(.95,1.35,.16,0x23283a,GER,0,0,0,.08,.022);schild(.8,.95,'#7be08f',[['OK',190,.72]],GER,0,.08,.09);
const RE=[...Array(26)].map(()=>{const m=ku(.05,0x5bb8ff,s,0,0,0,.01);m.scale.y=2.2;return m});
const S=[[0,'pakete'],[at(0,.45),'bock'],[at(1,0)-.05,'vorsicht'],[at(2,0)-.05,'auch'],[E[2]+.02,'wurf'],[at(3,0)-.05,'vase'],[at(4,0)-.1,'post'],[at(5,0)-.05,'stock'],[at(6,0)-.05,'entgegen'],[at(7,0)-.05,'nein'],[at(8,0)-.05,'schade'],[at(9,0)-.05,'aber'],[at(10,0)-.05,'berg'],[at(11,0)-.05,'wichtig'],[at(12,0)-.05,'aufgang'],[at(12,.55),'tschuess'],[at(13,0)-.05,'hallo'],[at(14,0)-.05,'regen'],[at(15,0)-.05,'zustell'],[at(16,0)-.05,'folge'],[at(17,0)-.05,'glueck'],[E[17]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w},b={laune:'platt',t:t+1.7,o:sp=='f'?o:0,w};
 reset(p,t);reset(f,t+1);f.G.visible=HO.visible=GER.visible=P.g.visible=false;[...P2,...SC,...RE].forEach(x=>x.visible=false);P.g.scale.setScalar(1);P.g.rotation.set(0,0,0);P.k.rotation.set(0,0,0);P.k.scale.set(1,1,1);
 const post=(z=8.6)=>{p.G.position.set(39.0,0,.1);p.G.rotation.y=-.12;ka([39.3,2.8,z,39.3,2.05,-.6],u)},frau=(z=6.4)=>{f.G.visible=HO.visible=true;f.G.position.set(80,0,.2);f.hand(1,.62,2.0,.35);HO.position.set(80.62,2.12,.5);HO.rotation.z=-.15;p.G.visible=false;ka([80,2.7,z,80,2.1,.2],u)},
 scherben=(x,y,z,q)=>SC.forEach((m,i)=>{m.visible=true;const an=i*.7;m.position.set(x+Math.cos(an)*q*(1+.3*(i%3)),y+Math.abs(Math.sin(an))*q*1.1,z);m.rotation.z=an+q*4}),
 kaputt=()=>{P.k.scale.set(1.08,.82,1);P.k.rotation.z=.07};
 if(N=='pakete'||N=='bock'){p.G.position.set(-1.15,0,1.4);a.lx=N=='pakete'?.8:0;a.laune='platt';P2.forEach((g,i)=>{g.visible=i<4;g.position.set(1.2+.15*Math.sin(i*2),.34+.66*i,1.3);g.rotation.y=.2*i});N=='pakete'?ka([0,3.0,12.2,0,2.4,0],u,.4):ka([-1.1,2.6,7.6,-1.1,2.05,1.4],u)}
 else if(N=='vorsicht'){P.g.visible=true;P.g.position.set(-.4,1.25,2.2);p.G.position.set(-.4,0,1.2);p.hand(0,-1.0,1.5,.9);p.hand(1,1.0,1.5,.9);k.laune='schreck';a.laune='skeptisch';a.ly=-.6;ka([-.4,2.9,8.8,-.4,2.25,1.4],u)}
 else if(N=='auch'){P.g.visible=true;P.g.position.set(-.4,.12,2.2);p.G.position.set(-.4,.12,1.0);p.hand(0,-1.0,.75,1.1);p.hand(1,1.0,.75,1.1);k.laune='schreck';k.ly=.8;ka([-.4,3.3,8.8,-.4,1.95,1.4],u)}
 else if(N=='wurf'){const q=cl((u-.12)/.42);P.g.visible=true;p.G.position.set(-1.35,0,1.5);p.G.rotation.y=.6;p.hand(0,-.4,2.0,.6);p.hand(1,.8,2.2,.5);P.g.position.set(mix(-.8,.8,q),mix(2.0,1.7,q)+1.4*Math.sin(Math.PI*q)*.8,mix(1.8,0,q));P.g.rotation.z=-7*q*(q<1?1:0);P.g.scale.setScalar(mix(1,.8,q));k.laune='schreck';if(q>=1)scherben(.8,2.3,.6,.5+1.4*cl((u-.54)/.3));const sh=q>=1?.08*Math.exp(-(u-.54)*6)*Math.sin(u*70):0;ka([.1+sh,3.1,11,.1+sh,2.4,0],0)}
 else if(N=='vase'){P.g.visible=true;P.g.position.set(.7,1.05,.9);kaputt();k.laune='zu';scherben(.7,2.35,.95,.55);SC.forEach(m=>m.position.y-=.05);p.G.visible=false;ka([.7,2.3,7.4,.7,1.35,.9],u)}
 else if(N=='post'){p.hand(0,-1.35+0,2.35,-1.2,0,1);a.laune='platt';a.lx=-.7;post(8.8)}
 else if(N=='stock'){b.laune='froh';frau()}
 else if(N=='entgegen'){a.laune='froh';p.hand(1,.8,1.9,.4);a.lx=-.4;post(7.6)}
 else if(N=='nein'){b.laune='wut';frau(6)}
 else if(N=='schade'){a.laune='platt';p.hand(0,-.95,1.6,.4);p.hand(1,.95,1.6,.4);post(7.2)}
 else if(N=='aber'){b.laune='schreck';f.hand(0,-.9,1.7+.1*Math.sin(t*14),.4);frau(6.2)}
 else if(N=='berg'){a.laune='skeptisch';a.ly=.8;post(6.8)}
 else if(N=='wichtig'){b.laune='wut';f.hand(0,-.85,1.9,.3,.2,1);frau(5.8)}
 else if(N=='aufgang'){const q=cl((u-.35)/.4);P.g.visible=true;kaputt();P.g.position.set(mix(39.0,41.0,q),mix(1.4,.05,q)+.9*Math.sin(Math.PI*q),mix(1.0,.7,q));P.g.rotation.z=-6.28*q;k.laune='schreck';a.laune='froh';p.G.position.set(38.7,0,.4);p.hand(0,-.3,1.5,.8);p.hand(1,.9,1.7,.7);ka([39.8,2.9,10.6,39.8,2.0,0],u)}
 else if(N=='tschuess'){P.g.visible=true;kaputt();P.g.position.set(41.0,.05,.7);p.G.position.set(mix(38.7,37.7,cl(u/1.6)),0,mix(.6,2.2,cl(u/1.4)));p.G.rotation.y=-.7;p.haltung('geh',t*1.6);p.hand(1,.85,2.3+.15*Math.sin(t*16),.35);a.laune='froh';k.lx=-.8;k.laune='platt';ka([39.3,2.9,11.6,39.3,1.9,.6],u)}
 else if(N=='hallo'){b.laune='schreck';frau(5.4)}
 else if(N=='regen'){P.g.visible=true;kaputt();P.g.position.set(40.6,.05,.9);p.G.visible=false;k.laune='platt';k.ly=.5;RE.forEach((m,i)=>{m.visible=true;const q=(t*1.3+i*.37)%1;m.position.set(38.7+(i*.53)%3.9,5.2-5*q,1.7)});ka([40.6,2.0,8.0,40.6,.75,.9],u)}
 else if(N=='zustell'){p.haltung('sitz');p.G.position.set(119.9,.55,-.3);GER.visible=true;p.hand(1,.75,1.5,1.1);a.lx=.6;a.ly=-.4;a.laune='froh';ka([120.2,3.0,8.2,120.2,2.5,0],u)}
 else if(N=='folge'){p.G.position.set(-.9,0,1.8);p.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);a.laune='froh';P2.forEach((g,i)=>{g.visible=i<3;g.position.set(1.3,.34+.66*i,1.5);g.rotation.y=.2*i});ka([0,2.9,11,0,2.2,0],u)}
 else{P.g.visible=true;kaputt();P.g.position.set(40.6,.05,.9);p.G.visible=false;k.laune='froh';scherben(40.6,1.35,1.0,.6);ka([40.6,2.0,7.8,40.6,.75,.9],u)}
 p.gesicht(a);f.gesicht(b);P.f(k);
},(N,u,K)=>{const f=u-.12;if(N=='pakete')K(330,90,'180 Pakete',f,-3,GELB+'font-size:86px');if(N=='wurf'&&u>.54)K(330,90,'KLIRR!',u-.54,-4,ROT+'font-size:110px');if(N=='vase')K(330,90,'1000 Teile',f,-3,ROT);if(N=='stock')K(340,90,'3. Stock',f,-3,GELB+'font-size:86px');if(N=='berg')K(200,90,'Mount Treppenhaus',f,-3,GRUEN+'font-size:70px');if(N=='tschuess')K(200,90,'Tschüüüüüss!',f,-4,GELB+'font-size:92px');if(N=='zustell')K(330,90,'Zugestellt',f,-3,GRUEN+'font-size:86px');if(['folge','glueck','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
