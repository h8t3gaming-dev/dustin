import {cam,he,su,T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
import {opa} from "../figuren.js";import {waschbaer} from "../waschbaer.js";
const KEV=()=>{const n=nulli({haut:0xb48be6,pulli:0x5fb84a,hose:0x34476b,schuh:0xffd23f});[1,2,3].forEach(i=>n.K.children[i].visible=false);const b=co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,n.K,0,.62,-.02,.022);b.scale.set(1.03,1.12,.95);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,n.K,0,.84,-.02,.014).rotation.x=Math.PI/2+.12;ku(.13,0xffffff,n.K,0,1.31,0,.016);const p=grp(.3,.28,.42,n.K);p.rotation.set(-.55,.3,.5);kb(.36,.13,.05,0xf2c79a,p,0,0,0,.05,.012);kb(.12,.12,.06,0xffe6c8,p,0,0,.01,.02,0);return n};
const KS=[1.28,.8,1.2],KH=1.72;
const raum=(a,b,f,z=-3.4)=>{s.background=new T.Color(a);wand(s,26,14,a,b,0,6,z);boden(s,f,30,20,3);kb(26,.35,.1,0xffffff,s,0,.17,z+.1,.02,.02)};
const quad=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(W,H,f),transparent:true}));
const wolke=(x,y,z=-12)=>[0,1,2].forEach(i=>ei(.9-.15*i,.5,.4,0xffffff,s,x+i*.9-.9,y+(i==1?.3:0),z,0));
const staub=(n=6)=>[...Array(n)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xe9edf5,transparent:true,opacity:.8}));s.add(q);return q});

const nb=(c,o)=>new T.MeshBasicMaterial({color:c,...(o||{})}),nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.5,z+d,x,y+h,z],PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const SETS=[];const set=(x,c,b,z=-3.6,c2=0,lei=1)=>{const g=grp(x,0,0);const w=new T.Mesh(new T.PlaneGeometry(40,30),nb(c));w.position.set(0,9,z);g.add(w);if(c2)for(let i=-7;i<8;i++)flach(.7,30,c2,g,i*1.6,9,z+.02);boden(g,b,40,22,3);if(lei)kb(40,.35,.1,0xffffff,g,0,.17,z+.08,.02,.02);g.userData.c=c;SETS.push(g);return g};
const an=(X,N)=>SETS.forEach(q=>{const v=q.position.x==X[N];q.visible=v;if(v)s.background=new T.Color(q.userData.c)});
const HF=[0xf07fb0,0x8fcf6a,0xf5d158,0xff9a6a,0x6ac0ff,0xd9a0e8],PF=[0x3f8f86,0x8b5fb8,0x34476b,0x2f6fd0,0xe2703d,0x5fb84a];const leute=n=>[...Array(n)].map((_,i)=>{const q=nulli({haut:HF[i%6],pulli:PF[(i*5+1)%6]});s.add(q.G);return q});
const LL=[];const zeig=(n,x,z,l='platt',r=0)=>{n.G.visible=true;n.G.position.set(x,0,z);n.G.rotation.y=r;n._l=l};const ges=(L,t)=>L.forEach((n,i)=>{if(n.G.visible)n.gesicht({laune:n._l||'platt',t:t+i,o:n._o||0,w:0,lx:0,ly:0})});const weg=L=>L.forEach(n=>{n.G.visible=false;n.G.rotation.set(0,0,0);n.haltung('steh');n._o=0;n.K.rotation.set(0,0,0)});
const cap=(n,c)=>{const g=grp(0,.98,.0,n.K);co(new T.SphereGeometry(.5,24,12,0,PI*2,0,PI*.5),c,g,0,-.12,0,.02);kb(.7,.07,.42,c,g,0,-.1,.46,.03,.014);return g};
const vor=[...Array(40)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.15,.09),nb([0xff3d9e,0x3fe0ff,0xffe04a,0x5fff8a,0xc08aff][i%5],{side:2}));s.add(q);q.visible=false;return q});const konf=(x,t,y=8)=>vor.forEach((q,i)=>{const v=(t*.4+i*.618)%1;q.visible=true;q.position.set(x-2.2+((i*.77)%4.4),y*(1-v),.4+((i*.53)%1)*1.6);q.rotation.set(t*4+i,t*3+i,i)});
const bart=(n,c=0xf2f2f2)=>{const g=grp(0,-.18,.42,n.K);const k=co(new T.ConeGeometry(.42,1.7,18),c,g,0,-.72,.06,.02);k.rotation.x=PI;k.scale.z=.45;[-.17,.17].forEach(x=>{const e=ei(.22,.08,.1,c,g,x,.1,.12,.012);e.rotation.z=x>0?-.25:.25});return g};



const LA=set(0,0x2c3866,0x3a4570,-3.8,0,0),KL=set(40,0xbfe3ea,0xe6eef2,-2.6,0,0),TS=set(80,0xdff0d8,0x9fb8a8,-3.4,0xd2e8ca),WA=set(120,0xa9dcf2,0x79b85c,-16,0,0),NJ=set(160,0xf3d9a8,0x9a6a4a,-3.6,0xeacb92);
const FC=[0x3fae6a,0xd98a2e,0xe2483d,0x5fb8e8,0xf2d24a,0x8b5fd0,0xf0f4ff];
const fla=(p,c,x,y,z,k=1)=>{const g=grp(x,y,z,p);zy(.17,.17,.6,c,g,0,.3,0,.014);zy(.065,.15,.18,c,g,0,.68,0,.012);zy(.065,.065,.24,c,g,0,.86,0,.012);zy(.08,.08,.08,0x23283a,g,0,1.0,0,.008);kb(.24,.26,.06,0xfff6dc,g,0,.3,.15,.02,.006);g.scale.setScalar(k);return g};
/* Laden */
const RG=[];[.42,1.85,3.28,4.7].forEach((y,r)=>{kb(5.4,.14,1.0,0x9a6238,LA,0,y-.08,-3.1,.02,.022);for(let i=0;i<8;i++){const q=fla(LA,r==0?0xd98a2e:FC[(i*3+r*2)%7],-2.35+i*.67,y,-3.0,.92+.1*((i*7+r)%3)/2);RG.push(q);q.r=r}});[-2.75,2.75].forEach(x=>kb(.16,6.2,1.05,0x7a4a2c,LA,x,3,-3.1,.02,.024));
const DE=grp(0,6.5,0,LA);[[-3.1,4.2],[3.1,4.2]].forEach(([x,w])=>{kb(w,.18,8,0xc8d0e6,DE,x,0,-.2,.01,.02)});kb(2.1,.18,3.2,0xc8d0e6,DE,0,0,-2.6,.01,.02);kb(2.1,.18,1.6,0xc8d0e6,DE,0,0,2.4,.01,.02);DE.children.forEach(q=>q.castShadow=false);const PL=kb(2.0,.12,1.9,0xe4e9f6,LA,0,6.5,.1,.01,.018);const LO=flach(2.1,3,0x10131f,LA,0,8.1,-.95);
const TR=[...Array(9)].map((_,i)=>{const q=kb(.35+.15*(i%3),.1,.3+.1*(i%2),0xe4e9f6,s,0,0,0,.01,.014);return q});
const HU=kb(1.0,.1,.8,0xe4e9f6,s,0,0,0,.01,.014);
const FF=[...Array(12)].map((_,i)=>fla(s,FC[i%7],0,0,0,.8));const BO=fla(s,0xd98a2e,0,0,0,.95);
const PFU=ei(1.5,.03,.6,0xd98a2e,LA,.1,.03,1.2,.0);
/* Klo */
for(let i=0;i<7;i++)for(let j=0;j<8;j++)if((i+j)%2)flach(1.0,1.0,0xaed8e0,KL,-3+i,.5+j,-2.58);
{const g=grp(1.05,0,-.9,KL);kb(1.35,1.2,.5,0xffffff,g,0,1.95,-.75,.1,.028);zy(.3,.45,.7,0xffffff,g,0,.35,0,.026);const b=ei(.72,.45,.85,0xffffff,g,0,.85,.1,.028);const d=ei(.7,.07,.82,0xf4f7ff,g,0,1.24,.1,.022);const l=kb(1.2,1.25,.12,0xf4f7ff,g,0,1.85,-.42,.3,.022);kb(.3,.12,.08,0xc8ccd6,g,-.35,2.35,-.48,.03,.01);
const r=zy(.22,.22,.4,0xffffff,KL,-.9,2.5,-2.3,.016);r.rotation.z=PI/2;kb(.4,.8,.03,0xffffff,KL,-.9,2.05,-2.1,.01,.012)}
schild(1.1,.55,'#e2483d',[['WC',170,.8,'#ffffff']],KL,-1.35,4.7,-2.5);
const PA=grp(40,0,0);for(let i=0;i<5;i++){const q=co(new T.TorusGeometry(.5+.03*(i%2),.07,8,24),0xffffff,PA,-1.0+.0*i,0,0,.012)}PA.visible=false;const PB=kb(1.7,.03,.42,0xffffff,KL,-.7,.04,1.5,.01,.012);PB.rotation.y=.2;
/* Untersuchung */
{const g=grp(0,0,0,TS);kb(3.0,.2,1.5,0xe4eaf4,g,0,1.1,0,.05,.026);[-1.25,1.25].forEach(x=>kb(.16,1.05,.16,0x8a93a8,g,x,.52,.4,.02,.016));kb(1.6,1.1,.08,0xffffff,TS,-1.4,4.9,-3.3,.03,.022);const h=[[-1.65,.0,.24],[-1.4,.18,.12],[-1.62,.25,.09],[-1.18,.1,.09]];ei(.25,.2,.03,0xff8a5a,TS,-1.4,4.75,-3.24,.01);[[-.28,.12],[-.1,.28],[.1,.28],[.28,.12]].forEach(([x,y])=>ei(.08,.11,.03,0xff8a5a,TS,-1.4+x,4.85+y,-3.24,.008));kb(1.4,2.2,.5,0xffffff,TS,1.5,4.6,-3.1,.05,.024);kb(.06,2.1,.02,0x9aa3b8,TS,1.5,4.6,-2.82,0,0)}
const KB=grp(80,2.7,1.2);kb(2.7,3.2,.12,0xb0763f,KB,0,0,0,.08,.028);flach(2.4,2.85,0xffffff,KB,0,-.08,.075);kb(.9,.3,.16,0x8a93a8,KB,0,1.55,.05,.06,.018);schild(2.2,.4,'#ffffff',[['PATIENT: WASCHBÄR',76,.7]],KB,0,1.05,.09);
const Z=[['VERLETZUNGEN:','KEINE','#2f9a5a'],['KATER:','VIELLEICHT','#e2703d'],['ENTSCHEIDUNGEN:','SCHLECHT','#e2483d']].map(([a,b,c],i)=>[schild(2.2,.34,'#ffffff',[[a,64,.75,'#5b6684']],KB,0,.62-i*.8,.09),schild(2.2,.44,'#ffffff',[[b,118,.8,c]],KB,0,.27-i*.8,.1)]);
/* Waldrand */
{[[-2.6,-7,1.3],[2.5,-6,1.15],[0,-11,1.6],[-4.2,-10,1.7],[4.3,-11,1.7],[1.4,-9,1.2],[-1.3,-9,1.1]].forEach(([x,z,k])=>{const g=grp(x,0,z,WA);zy(.18,.24,.9,0x8a5a3a,g,0,.4,0,.018);[[1.2,1.6,1.5],[.95,1.4,2.4],[.65,1.2,3.3]].forEach(([r,h,y])=>co(new T.ConeGeometry(r,h,12),0x3a8f5a,g,0,y,0,.026));g.scale.setScalar(k)});const sn=ku(.9,0xffd23f,WA,1.9,9.2,-14,0);const w=flach(1.7,9,0xe6cf9a,WA,0,.02,-2);w.rotation.x=-PI/2}
const TU=grp(120,0,-1.8);/* offene Kiste */kb(1.9,.12,1.4,0xb0763f,TU,0,.1,0,.02,.02);[-.9,.9].forEach(x=>kb(.1,1.4,1.4,0xb0763f,TU,x,.8,0,.02,.02));kb(1.9,1.4,.1,0x8a5a30,TU,0,.8,-.7,.02,.02);kb(1.9,.12,1.5,0xb0763f,TU,0,1.55,0,.02,.02);
/* Neujahr */
kb(4.6,.9,1.3,0x3f9a8a,NJ,0,.45,-1.2,.2,.03);kb(4.6,1.6,.45,0x3f9a8a,NJ,0,1.2,-1.8,.2,.03);for(let i=0;i<15;i++){const q=co(new T.ConeGeometry(.2,.42,3),FC[i%7],NJ,-2.9+i*.42,5.6-.35*sin(i/14*PI),-3.3,.012);q.rotation.x=PI}schild(2.8,.7,'#e2483d',[['PROSIT NEUJAHR',104,.72,'#ffffff']],NJ,0,4.6,-3.4);
const w=waschbaer();s.add(w.G);w.G.children.forEach(()=>0);
const HA=grp(0,1.28,.05,w.K);HA.visible=false;ei(.42,.17,.36,0x6ab8f0,HA,0,0,0,.018);zy(.14,.14,.1,0xffffff,HA,0,.18,0,.012);
const f=mama({pulli:0x3f8a4a,hose:0x5a5040});s.add(f.G);const SZ=grp(0,0,0,f.G);kb(.78,.95,.08,0xe2483d,SZ,0,.95,.53,.05,.016);const MK=grp(0,0,0,f.G);ei(.1,.13,.03,0xffd23f,MK,.22,1.25,.42,.01);
const m=nulli();s.add(m.G);const o=oma();s.add(o.G);const j=opa();s.add(j.G);const EB=[m,o,j].map((n,i)=>{const g=grp(0,1.3,.05,n.K);ei(.36,.15,.32,[0x6ab8f0,0xff8ac0,0x8fd06a][i],g,0,.1,0,.016);zy(.12,.12,.09,0xffffff,g,0,.26,0,.01);return g});
const HK=grp();ku(.16,0xbfe8ff,HK,0,0,0,.012);
const S=[[0,'guck'],[at(0,.55),'guck2'],[at(1,0)-.05,'usa'],[at(1,.5),'fall'],[at(2,0)-.05,'hallo'],[at(2,.45),'alles'],[at(3,0)-.05,'unten'],[at(3,.58),'whisky'],[at(4,0)-.05,'nurkurz'],[E[4]+.04,'chaos'],[E[4]+.9,'chaos2'],[at(5,0)-.05,'klo'],[at(6,0)-.05,'offen'],[at(7,0)-.05,'auch'],[E[7]+.05,'still'],[at(8,0)-.05,'amt'],[at(8,.55),'echt'],[at(9,0)-.05,'keine'],[at(9,.36),'kater'],[at(9,.6),'leben'],[at(10,0)-.05,'wasch'],[at(11,0)-.05,'wo'],[at(12,0)-.05,'decke'],[E[12]+.03,'oben'],[at(13,0)-.05,'frei'],[at(13,.55),'heim'],[at(14,0)-.05,'nie'],[at(15,0)-.05,'alle'],[at(16,0)-.05,'folge'],[E[16]+.05,'ende']];
const X={};S.forEach(([,n],i)=>X[n]=i<11?0:i<15?40:i<24?80:i<27?120:160);
const haeng=(y,t)=>{w.G.position.set(.05*sin(t*2),y,.1);w.G.rotation.z=PI+.06*sin(t*2.4);w.hand(0,-.7,2.3,.3);w.hand(1,.7,2.3,.3)};
const lieg=(t,sch=1)=>{w.G.position.set(41.15,.52,.75);w.G.rotation.z=PI/2;w.K.rotation.z=.05*sin(t*1.6);w.hand(0,-.55,1.9,.5);w.hand(1,.75,1.5,.45)};
const tisch=()=>{w.G.position.set(80,.6,.1);w.haltung('sitz');w.hand(0,-.45,1.0,.55);w.hand(1,.45,1.0,.55);HA.visible=true};
film(S,{d:{n:w,p:[0,0,1],l:'froh'},f:{n:f,p:[40,0,.6],l:'skeptisch'},m:{n:m,p:[158.65,0,.2],l:'platt'},o:{n:o,p:[160,0,.4],l:'platt'},j:{n:j,p:[161.35,0,.2],l:'platt'}},{
 guck:{c:[0,3.6,9.6,0,4.6,0],nur:'d',l:{d:'schreck'},t:['WAHRE GESCHICHTE','g',72],tv:-.4,x:(u,t)=>{haeng(7.6-1.0*io(cl(u/.5)),t);PL.visible=false;TR.slice(0,4).forEach((q,i)=>{q.visible=true;q.position.set(-1+i*.6,6.4-u*(7+i),.6);q.rotation.set(u*5+i,u*4,i)})},blick:{d:[.8*0,0]}},
 guck2:{c:[0,4.1,5.4,0,4.7,.1],nur:'d',l:{d:'skeptisch'},x:(u,t)=>{haeng(6.6,t);PL.visible=false},blick:{d:[.9,.2]}},
 usa:{c:[0,3.9,8.4,0,4.6,0],nur:'d',l:{d:'froh'},t:['USA, 2025','y',104],tv:0,x:(u,t)=>{haeng(6.4-.15*abs(sin(t*9)),t);PL.visible=false},blick:{d:[-.9,.3]}},
 fall:{c:[0,3.6,10.0,0,3.0,0],nur:'d',l:{d:'schreck'},w:.3,wd:2.2,x:(u,t)=>{PL.visible=false;const v=cl(u/.38);w.G.position.set(0,mix(5.6,0,v*v),.8);if(v<1){w.G.rotation.z=PI*(1-v);w.hand(0,-.95,2.4,.2);w.hand(1,.95,2.4,.2)}else{w.G.rotation.z=PI/2;w.G.position.set(1.0,.5,.9);}TR.forEach((q,i)=>{const e=Math.max(0,u-.05*i);q.visible=true;q.position.set(-1.9+i*.48,Math.max(.08,6.4-6*e*e*2.4),.2+(i%3)*.8);q.rotation.set(i,u<.8?e*6:i,i*.4)})}},
 hallo:{c:[0,3.0,7.0,0,2.2,0],nur:'d',l:{d:'froh'},x:(u,t)=>{PL.visible=false;HU.visible=true;HU.position.set(.05,2.95,.98);HU.rotation.set(.12,.3,.14);TR.forEach((q,i)=>{q.visible=true;q.position.set(-1.8+i*.45,.08,.3+(i%3)*.6);q.rotation.set(0,i,0)});w.hand(1,.85,2.2+.1*sin(t*12),.3)}},
 alles:{c:nah(0,1,4.0),nur:'d',l:{d:'froh'},x:(u,t)=>{HU.visible=true;HU.position.set(.05,2.95,.98);HU.rotation.set(.12,.3,.14);w.hand(0,-.9,1.7,.4);w.hand(1,.9,1.7,.4)}},
 unten:{c:[0,2.4,7.6,0,1.7,-1.5],nur:'d',l:{d:'froh'},x:(u,t)=>{w.G.position.set(mix(-1.6,-.5,cl(u/1.2)),0,-1.2);w.haltung('geh',t);w.hand(1,.8,1.3,.5,-.8,1)}},
 whisky:{c:[-.3,1.3,1.6,-.3,.95,-3],nur:'x',t:['WHISKY','y',120],tv:.05,x:(u,t)=>RG.forEach((q,i)=>{if(!q.r)q.rotation.z=.06*sin(t*14+i)})},
 nurkurz:{c:nah(0,1,4.0),nur:'d',l:{d:'froh'},x:(u,t)=>{BO.visible=true;BO.position.set(.5,1.35,1.75);w.hand(1,.62,1.6,.6);w.hand(0,-.4,1.2,.55)}},
 chaos:{c:[0,3.2,9.4,0,2.6,0],nur:'d',l:{d:'froh'},w:.35,wd:1.2,x:(u,t)=>wild(u,t,0)},
 chaos2:{c:[.2,2.6,7.0,0,2.4,0],nur:'d',l:{d:'zu'},w:.35,wd:1,x:(u,t)=>wild(u+1,t,1)},
 klo:{c:[39.75,3.2,9.4,39.75,1.2,0],nur:'d',l:{d:'zu'},t:['AM NÄCHSTEN MORGEN','y',70],tv:.05,x:(u,t)=>lieg(t)},
 offen:{c:nah(40,.6,4.4),nur:'f',l:{f:'skeptisch'},blick:{f:[0,-.7]},x:()=>{SZ.visible=true;f.hand(0,-.55,1.05,.32);f.hand(1,.55,1.05,.32)}},
 auch:{c:[39.05,1.25,5.4,39.05,.45,.75],nur:'d',l:{d:'platt'},x:(u,t)=>lieg(t)},
 still:{c:[39.85,3.1,9.8,39.85,1.4,0],nur:'df',l:{d:'zu',f:'schreck'},blick:{f:[.3,-.8]},punkt:1,x:(u,t)=>{lieg(t);SZ.visible=true;f.G.position.set(40.05,0,-.55)}},
 amt:{c:[80,3.6,9.2,80,2.4,0],nur:'df',l:{d:'platt',f:'skeptisch'},x:(u,t)=>{tisch();w.G.position.x=80.65;f.G.position.set(78.95,0,.8);f.hand(1,.95,2.1,.3);f.K.rotation.y=.35}},
 echt:{c:nah(80,.1,4.2,2.05,.6),nur:'d',l:{d:'schreck'},t:['KEIN WITZ','r',110],tv:.05,x:()=>tisch()},
 keine:{c:[80,2.5,7.4,80,1.75,1.2],nur:'x',x:(u)=>zett(1)},kater:{c:[80,2.5,7.4,80,1.75,1.2],nur:'x',w:.08,x:()=>zett(2)},leben:{c:[80,2.2,6.9,80,1.5,1.2],nur:'x',w:.14,x:()=>zett(3)},
 wasch:{c:nah(80,.1,3.8,2.05,.6),nur:'d',l:{d:'skeptisch'},x:()=>{tisch();w.hand(1,.25,1.35,.6)}},
 wo:{c:nah(80,1,4.1),nur:'f',l:{f:'froh'},x:()=>{f.G.position.set(80,0,1);MK.visible=true}},
 decke:{c:nah(80,.1,3.8,2.05,.6),nur:'d',l:{d:'schreck'},blick:{d:[.2,.95]},x:()=>tisch()},
 oben:{c:[80,2.3,8.6,80,2.7,0],nur:'df',l:{d:'schreck',f:'schreck'},blick:{d:[0,.95],f:[.2,.95]},punkt:1,x:()=>{tisch();w.G.position.x=80.65;f.G.position.set(78.95,0,.8);w.K.rotation.x=-.25;f.K.rotation.x=-.25}},
 frei:{c:[120,3.2,9.4,120,2.2,-1],nur:'d',l:{d:'froh'},x:(u,t)=>{TU.visible=true;w.G.position.set(120,.1*(1-cl(u)),mix(-1.6,.8,cl(u/1.4)));w.haltung('geh',t)}},
 heim:{c:[120.2,3.4,9.6,120,2.4,-1],nur:'d',l:{d:'froh'},x:(u,t)=>{w.G.position.set(120,0,mix(1.0,-4.5,cl(u/2.2)));w.G.rotation.y=PI;w.haltung('geh',t);w.hand(1,.85,2.0+.12*sin(t*12),-.2)}},
 nie:{c:nah(120,1,4.0),nur:'d',l:{d:'zu'},x:()=>{w.G.position.set(120,0,1);HA.visible=true;w.hand(1,.8,2.3,.3);w.hand(0,-.2,1.25,.55)}},
 alle:{c:[160,3.4,9.8,160,2.5,0],nur:'moj',l:{m:'zu',o:'platt',j:'zu'},t:['1. JANUAR','y',116],tv:.05,x:(u,t)=>{couch(t);}},
 folge:{c:[160,3.6,10.4,160,2.7,0],weg:'f',l:{m:'froh',o:'froh',j:'zu',d:'froh'},x:fin},ende:{c:[160,3.6,10.3,160,2.7,0],weg:'f',l:{m:'froh',o:'froh',j:'zu',d:'froh'},x:fin}
},{jedes:(N,u,t)=>{an(X,N);const n=X[N]==0;he.intensity=n?1.15:1.6;su.intensity=n?1.2:1.8;[HU,BO,KB,TU,HK,HA,SZ,PFU,...TR,...FF].forEach(q=>q.visible=false);MK.visible=X[N]==80;PL.visible=true;RG.forEach(q=>{q.visible=true;q.rotation.z=0});vor.forEach(q=>q.visible=false)}});
function zett(n){KB.visible=true;Z.forEach((z,i)=>z.forEach(q=>q.visible=i<n))}
function wild(u,t,k){PL.visible=false;const a=t*11;w.G.position.set(.5*sin(t*7),.35*abs(sin(t*10)),.9);w.G.rotation.z=.35*sin(t*8);if(k)w.G.rotation.y=t*13;w.hand(0,-.85,2.3+.2*sin(a),.3);w.hand(1,.85,2.3+.2*cos(a),.3);RG.forEach((q,i)=>{if((i*5)%3<1+k)q.visible=false;q.rotation.z=.12*sin(t*20+i)});FF.forEach((q,i)=>{const v=(u*1.3+i*.29)%1,r=.9+1.5*v;q.visible=true;q.position.set((i%2?1:-1)*(.5+r*.75),.6+(i%5)*.75+1.6*v-2.2*v*v,-.6+(i%4)*.45);q.rotation.set(t*6+i,i,t*9+i)})}
function couch(t){[m,o,j].forEach((n,i)=>{n.G.position.set(158.65+i*1.35,.35,-.55);n.haltung('sitz');n.hand(0,-.4,1.0,.5);n.hand(1,.4,1.0,.5)});m.hand(1,.5,2.2,.35);j.K.rotation.z=.18}
function fin(u,t){couch(t);w.G.position.set(160,-.55,1.9);w.G.scale.setScalar(.8);HA.visible=true;w.hand(1,.9,2.0+.12*sin(t*12),.35)}
