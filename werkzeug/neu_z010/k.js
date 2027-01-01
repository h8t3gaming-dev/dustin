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

import {papagei} from '../figuren.js';
const VO=set(0,0xa9dcb4,0xc9a46a,-3.8,0x9dd3aa),QU=set(40,0xd9e8f4,0xaebccd,-3.6,0xcfe0ef),WE=set(80,0xa9dcf2,0x8cc968,-16,0,0,0),FL=set(120,0xbfe6c4,0xc9a46a,-4.6,0xb2dcb8),GT=set(160,0xe8ddf2,0xa89cb8,-3.6,0xdfd2ec);
const gitter=(g,z,h=9)=>{for(let i=-9;i<10;i++)zy(.035,.035,h,0x6a7388,g,i*.62,h/2,z,0);[2.6,5.6].forEach(y=>kb(13,.08,.08,0x6a7388,g,0,y,z,0,0))};gitter(VO,-3.3);gitter(FL,-4.2,11);
const ast=(g,y,z,w=7)=>{const q=zy(.11,.13,w,0x8a5a36,g,0,y,z,.022);q.rotation.z=PI/2;return q};
ast(VO,1.15,0);[[-2.6,0],[2.7,.4]].forEach(([x,r])=>{for(let i=0;i<5;i++){const q=ei(.18,.5,.07,0x4fa35a,VO,x+.3*sin(i*2),5.2-i*.42,-3.0,.016);q.rotation.z=r+.9*cos(i*2)}});
ast(QU,1.15,0);schild(2.9,.62,'#ffd23f',[['QUARANTÄNE',150,.72]],QU,0,4.75,-3.5);kb(1.1,1.5,.4,0xffffff,QU,-1.7,6.6,-3.3,.05,.022);kb(.5,.16,.03,0xe2483d,QU,-1.7,6.6,-3.08,0,0);kb(.16,.5,.03,0xe2483d,QU,-1.7,6.6,-3.07,0,0);kb(1.0,.3,.7,0xe2703d,QU,2.0,.2,1.2,.08,.02);
/* Besucherweg */
{[[-3.4,-8,1.2],[3.2,-9,1.3],[-1.2,-12,1.4],[1.4,-13,1.5]].forEach(([x,z,k])=>{const g=grp(x,0,z,WE);zy(.18,.25,1.8,0x8a5a3a,g,0,.9,0,.02);[[0,2.7,1.15],[-.7,2.1,.8],[.7,2.15,.8]].forEach(([a,b,r])=>ku(r,0x4fa04f,g,a,b,0,.026));g.scale.setScalar(k)});const w=flach(7,5,0xe6cf9a,WE,0,.02,0);w.rotation.x=-PI/2;[-1,0,1].forEach(i=>ei(.9,.45,.4,0xffffff,WE,i*.9+1.2,9.3,-15,0))}
const ST=grp(81.15,0,0);zy(.1,.12,1.2,0x8a5a36,ST,0,.6,0,.02);const sq=zy(.1,.1,1.5,0x8a5a36,ST,0,1.15,0,.02);sq.rotation.z=PI/2;zy(.5,.55,.1,0x8a5a36,ST,0,.05,0,.02);
/* getrennt: fünf Abteile */
const AB=[...Array(5)].map((_,i)=>{const g=grp(160-2.1+(i%3)*2.1+(i>2?1.05:0),i>2?3.55:.35,-1.6);kb(1.95,.12,1.7,0x8a5fb0,g,0,0,0,.02,.02);kb(1.95,3.0,.1,0xf7f0ff,g,0,1.5,-.8,.02,.02);[-.97,.97].forEach(x=>kb(.09,3.0,1.7,0x8a5fb0,g,x,1.5,0,.02,.02));kb(1.95,.1,1.7,0x8a5fb0,g,0,3.05,0,.02,.02);return g});
/* Schwarm */
[[1.15,0,7],[3.3,-1.7,8],[5.3,-2.7,9]].forEach(([y,z,w])=>ast(FL,y,z,w));
const mini=(p,x,y,z,k)=>{const g=grp(x,y,z,p);ei(.42,.62,.4,0x8f98ab,g,0,.6,0,.03);const q=ei(.17,.36,.08,0xe2382f,g,0,-.1,-.3,.016);q.rotation.x=.3;const h=grp(0,1.3,0,g);ei(.42,.42,.38,0x8f98ab,h,0,0,0,.03);[-1,1].forEach(s=>{ei(.19,.19,.06,0xe9edf4,h,s*.18,.08,.31,0);ei(.1,.11,.03,0xffffff,h,s*.17,.1,.37,.008);ei(.05,.055,.02,0x0d1017,h,s*.17,.1,.4,0)});const b=ei(.17,.18,.22,0x39415a,h,0,-.13,.33,.016);const o=ei(.09,.09,.05,0x7a1f24,h,0,-.14,.54,0);o.visible=false;g.scale.setScalar(k);g.h=h;g.o=o;g.y0=y;return g};
const MI=[];[[3.3,-1.7,6,1.12,.95],[5.3,-2.7,7,1.02,.9]].forEach(([y,z,n,d,k])=>{for(let i=0;i<n;i++)MI.push(mini(FL,(i-(n-1)/2)*d,y+.08,z,k))});const MV=[-2.55,2.55].map(x=>mini(FL,x,1.22,0,1.0));
const blase=(w=1.9)=>quad(w,w*.56,640,358,(g,W,H)=>{g.fillStyle='#0d1017';g.beginPath();g.roundRect(4,4,W-8,290,70);g.fill();g.beginPath();g.moveTo(230,280);g.lineTo(300,354);g.lineTo(350,280);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(20,20,W-40,258,56);g.fill();g.beginPath();g.moveTo(252,270);g.lineTo(300,330);g.lineTo(330,270);g.fill();g.font='900 150px Inter';g.textAlign='center';g.fillStyle='#e2483d';g.fillText('#§%&!',W/2,202)});const BL=[...Array(9)].map(()=>{const q=blase();q.visible=false;s.add(q);return q});const bub=(i,x,y,z,k=1,u=1)=>{const q=BL[i];q.visible=true;q.position.set(x,y,z);q.scale.setScalar(k*io(cl(u/.15)))};
const WS=grp(0,0,0,s);zy(.09,.09,3.2,0x8a5a36,WS,0,1.6,-.1,.018);kb(3.3,2.5,.12,0xffd23f,WS,0,3.3,0,.08,.03);schild(3.0,2.2,'#ffd23f',[['ACHTUNG',210,.28,'#e2483d'],['DIESE VÖGEL',148,.55],['FLUCHEN',210,.85]],WS,0,3.3,.08);
const TA=grp(0,0,0,s);kb(3.0,2.2,.12,0x8a5a36,TA,0,3.5,0,.05,.03);schild(2.75,1.95,'#2f5a48',[['PLAN:',130,.24,'#ffd23f'],['8 + 92',230,.58,'#ffffff'],['= ALLE BRAV',140,.88,'#ffffff']],TA,0,3.5,.08);
const TB=grp(0,0,0,s);kb(3.0,1.9,.12,0x8a5a36,TB,0,3.4,0,.05,.03);schild(2.75,1.65,'#2f5a48',[['WORT DES TAGES:',104,.3,'#ffd23f'],['#§%&!',250,.8,'#ffffff']],TB,0,3.4,.08);
const d=papagei(),h=papagei({fell:0x9aa4b8});s.add(d.G);s.add(h.G);const V=[0x868fa3,0x9aa4b8,0x8f98ab,0x7f889c,0xa2abbd,0x8a93a6].map(c=>{const q=papagei({fell:c});s.add(q.G);return q});
const FI=grp(0,1.16,.5,h.R);[-1,1].forEach(q=>{const k=co(new T.ConeGeometry(.15,.3,14),0xe2483d,FI,q*.17,0,0,.016);k.rotation.z=q*PI/2;k.scale.z=.5});ku(.08,0xe2483d,FI,0,0,.02,.012);
const SO=grp(0,.64,.55,d.K);[-1,1].forEach(q=>kb(.38,.26,.07,0x14161f,SO,q*.22,0,0,.08,.014));kb(.2,.06,.06,0x14161f,SO,0,.06,0,0,0);const TR=ei(.06,.1,.03,0x7fd8ff,d.K,.3,.4,.52,.008);const ZS=grp(0,0,0,d.R);kb(.05,1.1,.05,0xc98d4e,ZS,.95,1.75,.2,0,.01);
const o=oma();s.add(o.G);const OB=kb(.7,.3,.04,0x0d1017,o.K,0,.27,.62,0,0);
const p=nulli({haut:0xf0b088,pulli:0x3f8a4a,hose:0x5a5040});s.add(p.G);cap(p,0x3f8a4a);const q=nulli({haut:0xf2c49a,pulli:0x3f8a4a,hose:0x5a5040});s.add(q.G);cap(q,0x3f8a4a);const ki=nulli({haut:0xf5d158,pulli:0xe85a9b,hose:0x3f86d8});s.add(ki.G);cap(ki,0x3f86d8);
const RO=grp(0,0,0,s);kb(4.6,4.2,.1,0xe2483d,RO,0,0,0,.03,.026);for(let i=0;i<5;i++)kb(4.6,.06,.04,0xb8342c,RO,0,-1.6+i*.8,.06,0,0);schild(3.0,.9,'#ffffff',[['GESCHLOSSEN',150,.62,'#e2483d']],RO,0,.1,.1);
const S=[[0,'raus'],[at(0,.36),'sehen'],[at(0,.66),'besch'],[at(1,0)-.05,'guck'],[at(3,0)-.05,'eng'],[at(3,.64),'quar'],[at(4,0)-.05,'lang'],[at(5,0)-.05,'flucht'],[at(5,.28),'lacht'],[at(5,.6),'noch'],[at(6,0)-.05,'piep2'],[at(7,0)-.05,'haha'],[at(8,0)-.05,'pfleg'],[at(8,.68),'fehler'],[at(9,0)-.05,'komm'],[at(10,0)-.05,'suess'],[at(11,0)-.05,'hallo'],[at(13,0)-.05,'selber'],[at(15,0)-.05,'witz'],[at(16,0)-.05,'trenn'],[at(16,.62),'kind'],[at(17,0)-.05,'angef'],[at(18,0)-.05,'acht'],[at(18,.58),'warn'],[at(19,0)-.05,'ruhm'],[at(20,0)-.05,'plan'],[at(21,0)-.05,'setzt'],[at(21,.62),'manier'],[at(22,0)-.05,'guten'],[at(23,0)-.05,'hoert'],[at(23,.5),'wort'],[at(24,0)-.05,'chef'],[at(24,.48),'hundert'],[at(25,0)-.05,'gutend'],[at(27,0)-.05,'stolz'],[at(28,0)-.05,'folge'],[at(29,0)-.05,'ende']];
const X={};S.forEach(([,n],i)=>X[n]=i<4?0:i<14?40:i<19?80:i<22?160:120);['plan','chef'].forEach(n=>X[n]=160);
const sitzt=(n,x,z=0,k=.8,y=1.24)=>{n.G.visible=true;n.G.position.set(x,y,z);n.G.scale.setScalar(k);n.hand(0,-.6,.3,.15);n.hand(1,.6,.3,.15)};const vr=(x,ls,k=.8,ab=1.28)=>V.slice(0,ls.length).forEach((n,i)=>{if(ls[i]==null)return;zeig(n,0,0,ls[i]);sitzt(n,x+(i-(ls.length-1)/2)*ab,0,k)});
const schwarm=(t,auf=0,sch=0)=>{[...MI,...MV].forEach((g,i)=>{g.visible=true;g.position.y=g.y0+.05*abs(sin(t*(3+auf*7)+i));g.h.rotation.z=.1*sin(t*2+i*1.7);g.o.visible=!!auf&&sin(t*16+i*2)>-.2})};
const pn=(d0,y=1.24)=>(x,k=.8)=>[x,y+1.62*k+.25,d0,x,y+1.5*k-.15,0];const pc=pn(4.4);
film(S,{d:{n:d,p:[0,1.24,0],l:'froh'},h:{n:h,p:[0,1.24,0],l:'froh'},o:{n:o,p:[80,0,.4],l:'froh'},p:{n:p,p:[40,0,.6],l:'platt'},q:{n:q,p:[40,0,.6],l:'froh'},i:{n:ki,p:[80,0,.6],l:'froh'}},{
 raus:{c:[0,3.4,9.8,0,2.5,0],nur:'d',l:{d:'wut'},t:['WAHRE GESCHICHTE','g',72],tv:-.4,w:.06,x:(u,t)=>{vr(0,['wut','froh',null,'skeptisch','wut'],.62,.86);sitzt(d,0,.15,.78);d.hand(1,1,1.9+.2*sin(t*14),.2);bub(0,-.95,3.95+.05*sin(t*9),.3,.85);bub(1,1.0,4.3+.05*sin(t*8),.2,.75,u-.25)}},
 sehen:{c:[0,3.9,9.6,0,2.6,0],nur:'d',l:{d:'platt'},x:(u,t)=>{sitzt(d,0);const y=mix(7.5,2.9,io(cl(u/.35)));RO.visible=true;RO.position.set(0,y,.9)}},
 besch:{c:[80.45,3.5,9.6,80.45,2.6,0],nur:'do',l:{d:'wut',o:'schreck'},blick:{o:[.9,.1],d:[-.9,.1]},w:.1,x:(u,t)=>{st(t);bub(0,80.5,4.5,.5,1.1,u);bub(1,81.3,5.35,.3,.8,u-.3);o.hand(0,-.5,2.0,.6);o.hand(1,.5,2.0,.6)}},
 guck:{c:pc(0),nur:'d',l:{d:'wut'},w:.05,x:(u,t)=>{sitzt(d,0);d.hand(1,1.0,1.6+.1*sin(t*16),.5)}},
 eng:{c:[40,3.4,9.8,40,2.5,0],nur:'x',t:['ENGLAND, 2020','y',86],tv:0,x:(u,t)=>{vr(40,['platt','skeptisch','schreck','froh','platt'],.62,.86);V.slice(0,5).forEach((n,i)=>{const e=cl((u-i*.14)/.3);n.G.position.y=1.24+4*(1-e*e);if(e<1){n.hand(0,-1,1.6+.8*sin(t*30),.1);n.hand(1,1,1.6+.8*sin(t*30),.1)}})}},
 quar:{c:[40,3.3,9.0,40,2.7,0],nur:'x',x:(u,t)=>{vr(40,['platt','zu','skeptisch','platt','zu'],.62,.86)}},
 lang:{c:pc(40),nur:'d',l:{d:'platt'},blick:{d:[.7,.5]},x:()=>sitzt(d,40)},
 flucht:{c:[40,2.9,6.0,40,2.15,0],nur:'dh',l:{d:'wut',h:'skeptisch'},blick:{h:[-.9,0]},x:(u,t)=>{sitzt(d,39.35);sitzt(h,40.7);d.K.rotation.y=.35;bub(0,39.65,3.6,.4,.58,u)}},
 lacht:{c:pc(40.7),nur:'h',l:{h:'zu'},x:(u,t)=>{sitzt(h,40.7);h.K.rotation.z=.14*sin(t*16);h.G.position.y+=.05*abs(sin(t*16));h.hand(0,-.2,.9,.5);h.hand(1,.2,.9,.5)}},
 noch:{c:pc(39.35),nur:'d',l:{d:'froh'},blick:{d:[.9,.1]},x:()=>sitzt(d,39.35)},
 piep2:{c:pc(39.35),nur:'d',l:{d:'wut'},w:.12,x:()=>{sitzt(d,39.35)}},
 haha:{c:[40,3.1,8.4,40,2.4,0],nur:'dh',l:{d:'froh',h:'zu'},x:(u,t)=>{vr(40,['zu',null,null,'zu'],.64,.92);sitzt(d,39.54,0,.64);sitzt(h,40.46,0,.64);[h,V[0],V[3]].forEach((n,i)=>{n.K.rotation.z=.16*sin(t*15+i);n.G.position.y+=.07*abs(sin(t*13+i))})}},
 pfleg:{c:[40,3.6,10.8,40,2.5,0],nur:'dpq',l:{d:'froh',p:'zu',q:'froh'},x:(u,t)=>{sitzt(d,40,-.1);[[p,38.65],[q,41.35]].forEach(([n,x],i)=>{n.G.position.set(x,.06*abs(sin(t*11+i)),.7);n.G.rotation.z=.07*sin(t*9+i);n.hand(0,-.2,1.05,.55);n.hand(1,.2,1.05,.55)});bub(0,40.1,4.2,.3,.85,u-.2)}},
 fehler:{c:nah(40,.7,4.0),nur:'p',l:{p:'platt'},t:['FEHLER','r',130],tv:.05,x:()=>p.G.position.set(40,0,.7)},
 komm:{c:[79.75,3.6,11.2,79.75,2.5,0],nur:'doi',l:{d:'skeptisch',o:'froh',i:'froh'},blick:{d:[-.9,0]},x:(u,t)=>{st(t);const x=mix(76.2,78.9,io(cl(u/1.3)));o.G.position.set(x+.35,0,.5);ki.G.position.set(x-.85,0,1.1);ki.G.scale.setScalar(.6);if(u<1.3){o.haltung('geh',t);ki.haltung('geh',t)}o.hand(0,-.85,2.1+.1*sin(t*12),.35)}},
 suess:{c:nah(80,.5,4.0),nur:'o',l:{o:'froh'},blick:{o:[.6,.1]},x:()=>{o.G.position.set(80,0,.5);o.hand(0,-.4,1.6,.6);o.hand(1,.4,1.6,.6)}},
 hallo:{c:pc(81.15),nur:'d',l:{d:'froh'},blick:{d:[-.4,0]},x:(u,t)=>{st(t);d.hand(1,1.0,1.9+.2*sin(t*12),.2)}},
 selber:{c:nah(80,.5,3.7),nur:'o',l:{o:'wut'},w:.1,x:(u,t)=>{o.G.position.set(80,0,.5);o.hand(1,.85,2.1+.1*sin(t*18),.4)}},
 witz:{c:[79.75,3.8,11.2,79.75,2.8,0],nur:'doi',l:{d:'wut',o:'wut',i:'schreck'},blick:{d:[-.9,.1],o:[.9,.1],i:[.5,.5]},t:['KEIN WITZ','r',110],tv:.05,x:(u,t)=>{st(t);o.G.position.set(79.35,0,.3);ki.G.position.set(78.0,0,1.2);ki.G.scale.setScalar(.6);ki.hand(0,-.5,2.15,.2);ki.hand(1,.5,2.15,.2);o.hand(1,.9,2.0+.15*sin(t*16),.3);d.hand(0,-1,1.8+.2*sin(t*17),.2);[0,1,2,3].forEach(i=>{const v=(u*.8+i*.25)%1,l=i%2;bub(i,l?mix(81.0,79.6,v):mix(79.5,80.9,v),4.3+1.1*sin(v*PI)+.3*l,.7+.1*i,.62)})}},
 trenn:{c:[160,4.0,11.4,160,3.2,0],nur:'x',t:['GETRENNT','r',110],tv:.1,x:(u,t)=>{abt(t)}},
 kind:{c:[159.6,2.5,6.0,159.6,1.5,1],nur:'i',l:{i:'schreck'},x:()=>{ki.G.position.set(159.6,0,1);ki.G.scale.setScalar(.75);ki.hand(0,-.5,2.15,.2);ki.hand(1,.5,2.15,.2)}},
 angef:{c:[160,2.35,4.1,160,1.45,-1.2],nur:'d',l:{d:'platt'},x:()=>{AB.forEach(g=>g.visible=true);sitzt(d,160,-1.25,.8,.42)}},
 acht:{c:[120,3.9,9.8,120,3.0,0],nur:'dh',l:{d:'wut',h:'froh'},t:['8 PAPAGEIEN','y',92],tv:.1,x:(u,t)=>{vr(120,['wut','froh','skeptisch','wut'],.66,1.05);V.slice(4,6).forEach((n,i)=>{zeig(n,0,0,i?'froh':'wut');sitzt(n,120-1.1+i*2.2,-1.7,.8,3.4)});sitzt(d,120,-1.7,.85,3.4);sitzt(h,122.3*0+120-2.55,-1.7,.01,3.4);V[6];[0,1,2].forEach(i=>bub(i,118.9+i*1.1,5.9+.15*sin(t*7+i),-1,.6,u-.1*i))}},
 warn:{c:[120,3.5,9.2,120,2.9,0],nur:'x',w:.08,x:()=>{WS.visible=true;WS.position.set(120,0,.6)}},
 ruhm:{c:pc(120),nur:'d',l:{d:'froh'},x:(u,t)=>{sitzt(d,120);SO.visible=true;SO.position.y=mix(1.5,.64,io(cl(u/.25)))}},
 plan:{c:[160,3.6,8.6,160,2.8,0],nur:'p',l:{p:'froh'},x:()=>{TA.visible=true;TA.position.set(160.35,.45,-1.2);p.G.position.set(158.75,0,.3);p.hand(1,.95,2.1,.3,-.6,1)}},
 setzt:{c:[120,4.4,11.6,120,3.4,0],nur:'d',l:{d:'skeptisch'},t:['8 + 92','y',130],tv:.3,x:(u,t)=>{schwarm(t);sitzt(d,120,0,.85);zeig(V[0],0,0,'wut');sitzt(V[0],118.8,0,.8);zeig(V[1],0,0,'froh');sitzt(V[1],121.2,0,.8)}},
 manier:{c:[120,5.0,8.2,120,4.5,-2],nur:'x',x:(u,t)=>schwarm(t)},
 guten:{c:pc(120),nur:'h',l:{h:'froh'},x:(u,t)=>{sitzt(h,120);FI.visible=true;h.K.rotation.x=.18*abs(sin(t*5));h.hand(1,.1,.9,.5)}},
 hoert:{c:[120,3.9,9.2,120,3.0,0],nur:'dh',l:{d:'froh',h:'froh'},x:(u,t)=>{TB.visible=true;TB.position.set(120.3,.75,-.9);sitzt(d,118.85,.5,.85);ZS.visible=true;d.hand(1,1.0,1.9,.15);sitzt(h,121.2,.6,.62);FI.visible=true;zeig(V[0],0,0,'froh');sitzt(V[0],120.2,.6,.62)}},
 wort:{c:[120.3,4.3,5.9,120.3,3.75,-.9],nur:'x',w:.06,x:()=>{TB.visible=true;TB.position.set(120.3,.75,-.9)}},
 chef:{c:nah(160,.5,4.1),nur:'p',l:{p:'platt'},blick:{p:[.3,-.3]},x:()=>{p.G.position.set(160,0,.5);p.hand(1,.25,2.9,.5)}},
 hundert:{c:[120,4.3,11.2,120,3.5,0],nur:'d',l:{d:'zu'},w:.15,wd:1,x:(u,t)=>{schwarm(t,1);sitzt(d,120,0,.85);d.hand(0,-1,1.9+.1*sin(t*6),.2);d.hand(1,1,1.9+.1*sin(t*6),.2);BL.forEach((_,i)=>bub(i,117.9+(i%3)*2.1,3.0+Math.floor(i/3)*1.75+.12*sin(t*8+i),.4-(i>2?1.2:0)+(i<3?.3:0),i>2?.62:.0001,u-.05*i))}},
 gutend:{c:pc(120),nur:'h',l:{h:'froh'},x:(u,t)=>{sitzt(h,120);FI.visible=true}},
 stolz:{c:pc(120),nur:'d',l:{d:'zu'},x:(u)=>{sitzt(d,120);d.hand(1,.15,1.0,.5);TR.visible=true;TR.position.y=.42-.14*cl(u)}},
 folge:{c:[120,3.9,9.8,120,2.9,0],nur:'dh',l:{d:'froh',h:'froh'},x:fin},ende:{c:[120,3.5,7.6,120,2.55,0],nur:'dh',l:{d:'froh',h:'wut'},x:fin}
},{jedes:(N,u,t)=>{an(X,N);AB.forEach(g=>g.visible=X[N]==160&&N=='trenn');ST.visible=X[N]==80;[WS,TA,TB,FI,SO,TR,ZS,OB,RO,...BL].forEach(q=>q.visible=false);[...MI,...MV].forEach(q=>q.visible=false);weg(V);const c=D.find(x=>x.txt=='*PIEP*'&&t>=x.a-.02&&t<=x.b+.04),w=c&&c.sp;d.zensur(w=='d');h.zensur(w=='h');OB.visible=w=='o'},nach:(N,u,t)=>ges(V,t)});
function st(t){ST.visible=true;sitzt(d,81.15,0)}
function abt(t){AB.forEach((g,i)=>{g.visible=true;const n=V[i];zeig(n,0,0,['wut','platt','skeptisch','platt','wut'][i]);sitzt(n,g.position.x,g.position.z+.25,.78,g.position.y+.08)})}
function fin(u,t){schwarm(t,0);sitzt(d,119.3,.2,.9);sitzt(h,120.75,.2,.9);FI.visible=true;d.hand(0,-1,1.9+.15*sin(t*12),.2);h.hand(1,1,1.9+.15*sin(t*12),.2)}
