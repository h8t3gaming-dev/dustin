import {cam,ka,T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
import {opa} from "../figuren.js";
const KEV=()=>{const n=nulli({haut:0xb48be6,pulli:0x5fb84a,hose:0x34476b,schuh:0xffd23f});[1,2,3].forEach(i=>n.K.children[i].visible=false);const b=co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,n.K,0,.62,-.02,.022);b.scale.set(1.03,1.12,.95);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,n.K,0,.84,-.02,.014).rotation.x=Math.PI/2+.12;ku(.13,0xffffff,n.K,0,1.31,0,.016);const p=grp(.3,.28,.42,n.K);p.rotation.set(-.55,.3,.5);kb(.36,.13,.05,0xf2c79a,p,0,0,0,.05,.012);kb(.12,.12,.06,0xffe6c8,p,0,0,.01,.02,0);return n};
const KS=[1.28,.8,1.2],KH=1.72;
const raum=(a,b,f,z=-3.4)=>{s.background=new T.Color(a);wand(s,26,14,a,b,0,6,z);boden(s,f,30,20,3);kb(26,.35,.1,0xffffff,s,0,.17,z+.1,.02,.02)};
const quad=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(W,H,f),transparent:true}));
const wolke=(x,y,z=-12)=>[0,1,2].forEach(i=>ei(.9-.15*i,.5,.4,0xffffff,s,x+i*.9-.9,y+(i==1?.3:0),z,0));
const staub=(n=6)=>[...Array(n)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xe9edf5,transparent:true,opacity:.8}));s.add(q);return q});
s.background=new T.Color(0x9ad4ee);boden(s,0x6fae5a,80,60,3);
/* vier Hintergründe */
const H=[0,1,2,3].map(()=>grp());const strasse=g=>{const m=new T.Mesh(new T.PlaneGeometry(5,40),new T.MeshBasicMaterial({color:0x6a7080}));m.rotation.x=-Math.PI/2;m.position.set(0,.02,-14);g.add(m);for(let i=0;i<8;i++){const q=new T.Mesh(new T.PlaneGeometry(.2,1.6),new T.MeshBasicMaterial({color:0xffffff}));q.rotation.x=-Math.PI/2;q.position.set(0,.03,-3-i*3.6);g.add(q)}};H.forEach(strasse);
const tafel=(g,x,y,z,w,h,c,L)=>{const q=grp(x,y,z,g);kb(w,h,.12,parseInt(c.slice(1),16),q,0,0,0,.06,.03);schild(w-.2,h-.2,c,L,q,0,0,.08);[-w*.35,w*.35].forEach(a=>zy(.08,.08,y,0x8a93a8,q,a,-y/2-h/2+.1,-.05,.012));return q};
{const g=H[0];[[-5,-9],[5.5,-11],[-7,-14]].forEach(([x,z])=>{zy(.2,.24,1.6,0x6b4426,g,x,.8,z,.024);ku(1.3,0x4a9a4a,g,x,2.6,z,.03)});tafel(g,1.9,6.1,-6,3.0,1.2,'#2f5fb0',[['BRÜSSEL',130,.45,'#ffffff'],['Bahnhof',110,.84,'#ffd23f']])}
{const g=H[1];[-1.2,.4].forEach(x=>{kb(1.3,5,1.2,0x5a6478,g,x-1.6,2.5,-12,.04,.03);co(new T.ConeGeometry(.72,4.2,8),0x4a5468,g,x-1.6,7.0,-12,.03)});kb(1.0,3.6,1.0,0x68728a,g,-2.0,1.8,-11.8,.04,.02);tafel(g,1.9,6.1,-6,3.0,1.2,'#ffd23f',[['KÖLN',170,.72,'#14161f']])}
{const g=H[2];[[-5,7,0x7a8aa8],[0,9.5,0x8a9ab8],[5.5,7.5,0x7484a2]].forEach(([x,h,c])=>{co(new T.ConeGeometry(4.2,h,5),c,g,x,h/2,-17,.04);co(new T.ConeGeometry(1.35,h*.32,5),0xffffff,g,x,h*.84+.04,-16.95,.03)})}
{const g=H[3];[[-4.6,0xf2c79a],[-2.3,0xe85a4a],[4.6,0x9ad4b0]].forEach(([x,c])=>{kb(2.1,4,1.5,c,g,x,2,-11,.04,.03);[1,2.4].forEach(y=>[-.5,.5].forEach(a=>flach(.5,.8,0x34476b,g,x+a,y+.3,-10.2)))});tafel(g,1.7,6.1,-6,3.4,1.2,'#2f5fb0',[['ZAGREB',170,.72,'#ffffff']])}
/* Auto von vorn offen */
const AU=grp(0,0,0);kb(4.3,1.5,.5,0xe2483d,AU,0,.85,1.6,.2,.034);kb(4.1,.3,.8,0x3a3f52,AU,0,1.62,1.35,.1,.026);[-2.05,2.05].forEach(x=>{const q=zy(.09,.09,2.7,0xe2483d,AU,x*.98,2.95,1.1,.022);q.rotation.z=x*.05});kb(4.1,.24,.9,0xe2483d,AU,0,4.3,1.0,.1,.03);kb(1.5,1.8,.35,0x8a5a4a,AU,-.75,1.9,-.55,.2,.026);const LR=grp(-.75,1.72,1.35,AU);co(new T.TorusGeometry(.52,.075,10,34),0x23283a,LR,0,0,0,.018);kb(.9,.1,.06,0x23283a,LR,0,0,0,.02,.01);LR.rotation.x=-.5;
const NG=grp(.98,2.45,1.45,AU);NG.scale.setScalar(.88);kb(1.75,1.35,.2,0x14161f,NG,0,0,0,.14,.028);const nb=flach(1.55,1.15,0x9fe8dc,NG,0,0,.105);zy(.07,.07,.5,0x23283a,NG,0,-.8,0,.014);const ng=gs(NG,0,.02,.11,1.0,0x9fe8dc);
const o=oma();s.add(o.G);o.haltung('sitz');

/* Zapfsäule, Nacht */
const PU=grp(-2.35,0,-1.2);
const ZP=grp(1.6,0,-5);kb(1.7,5.2,1.1,0xffd23f,ZP,0,2.6,0,.12,.034);kb(1.3,1.1,.1,0x14161f,ZP,0,4.3,.55,.05,.02);schild(1.2,.9,'#14161f',[['TANKEN',110,.42,'#ffd23f'],['95,40 €',100,.8,'#ffffff']],ZP,0,4.3,.62);kb(.3,1.3,.3,0xe2483d,ZP,1.05,3.0,.2,.06,.024);kb(7,1.1,3,0xe2483d,ZP,-1.2,7.9,0,.06,.03);schild(3.6,.8,'#e2483d',[['TANKSTELLE',170,.68,'#ffffff']],ZP,-1.4,7.9,1.56);
const NA=new T.Mesh(new T.PlaneGeometry(60,40),new T.MeshBasicMaterial({color:0x0a1440,transparent:true,opacity:.55}));NA.position.set(0,5,-1.8);s.add(NA);const MO=ku(.8,0xffe9a8,s,1.6,7.0,-1.6,0);
const ZZ=[0,1,2].map(i=>{const q=quad(.7,.7,160,160,g=>{g.font='900 140px Inter';g.textAlign='center';g.lineWidth=20;g.strokeStyle='#0d1017';g.fillStyle='#fff';g.strokeText('Z',80,130);g.fillText('Z',80,130)});s.add(q);return q});
const BA=grp(1.7,0,-2.6);zy(.35,.4,7,0x8a5a36,BA,0,3.5,0,.03);[[-.8,6.6],[.8,6.8],[0,7.6]].forEach(([x,y])=>ku(1.1,0x4a9a4a,BA,x,y,0,.03));const BL=[...Array(7)].map((_,i)=>ei(.13,.07,.1,0x5fb84a,s,0,0,0,.012));
/* Polizei x=40 */
const PO=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(26,14),new T.MeshBasicMaterial({color:0xc6d3e4}));w.position.set(0,6,-4);PO.add(w)}{const g=grp(0,4.6,-3.6,PO);kb(3.4,1.1,.12,0x2f5fb0,g,0,0,0,.05,.026);schild(3.2,.92,'#2f5fb0',[['POLIZEI',170,.66,'#ffffff']],g,0,0,.08)}const j=opa();s.add(j.G);kappe(j,0x2f5fb0,0x23283a);kb(3.6,1.5,.9,0x8a5a3a,PO,0,.75,1.3,.05,.028);kb(3.8,.14,1.1,0xb87f48,PO,0,1.55,1.3,.04,.022);
const HO=grp();{const q=co(new T.CapsuleGeometry(.09,.5,6,12),0xe2483d,HO,0,0,0,.018);[-.3,.3].forEach(y=>ei(.14,.14,.17,0xe2483d,HO,0,y,.07,.014))}
/* Karte */
const LX=x=>100+(x-10)*1.338,LY=y=>60+(y-48)*2;
const KJ=await fetch('/karte.json').then(r=>r.json());
const FB={Belgium:'#ffd23f',Germany:'#8fd06a',Austria:'#f58f7a',Slovenia:'#7fc4f5',Croatia:'#c79af0'};
const k0=[-4,22,40,57];const KA=new T.Mesh(new T.PlaneGeometry(26*1.338,34),new T.MeshBasicMaterial({map:cv(3480,3400,(g,W,H)=>{g.fillStyle='#5fb7e6';g.fillRect(0,0,W,H);const px=x=>(x-k0[0])/26*W,py=y=>(57-y)/17*H;const zg=(c,f)=>{g.beginPath();c.r.forEach(r=>{r.forEach(([x,y],i)=>i?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y)));g.closePath()});g.fillStyle=f;g.fill();g.lineWidth=9;g.lineJoin='round';g.strokeStyle='#0d1017';g.stroke()};KJ.filter(c=>!FB[c.n]).forEach(c=>zg(c,'#efe6cf'));KJ.filter(c=>FB[c.n]).forEach(c=>zg(c,FB[c.n]));g.textAlign='center';g.fillStyle='rgba(13,16,23,.8)';[['DEUTSCHLAND',10.2,51.6,110],['ÖSTERREICH',13.6,47.62,74],['SLOWENIEN',14.75,45.95,36],['KROATIEN',16.3,45.35,56],['FRANKREICH',3.4,48.0,100],['ITALIEN',11.2,45.0,90],['POLEN',18,51.8,110],['SCHWEIZ',8.1,46.75,58],['TSCHECHIEN',15.2,49.75,74],['UNGARN',19,47,80]].forEach(([t,x,y,q])=>{g.font=`900 ${q}px Inter`;g.fillText(t,px(x),py(y))})})}));
KA.position.set(LX(9),LY(48.5),0);s.add(KA);KA.material.map.anisotropy=8;
const RP=[[4.16,50.31],[5.1,50.45],[5.6,50.63],[6.08,50.78],[6.96,50.94],[7.7,50.5],[8.68,50.11],[9.95,49.8],[11.08,49.45],[12.1,49.0],[13.46,48.57],[14.1,48.15],[14.6,47.5],[15.44,47.05],[15.65,46.55],[15.98,45.81]].map(([x,y])=>new T.Vector3(LX(x),LY(y),.05));
const RC=new T.CatmullRomCurve3(RP,false,'catmullrom',.4),ANZ=150,PK=RC.getSpacedPoints(ANZ),dotg=new T.CircleGeometry(.1,16);
const RD=PK.map((p,i)=>{const g=new T.Group();const u=new T.Mesh(dotg,new T.MeshBasicMaterial({color:0x0d1017}));u.scale.setScalar(1.5);const v=new T.Mesh(dotg,new T.MeshBasicMaterial({color:0xe2483d}));v.position.z=.02;g.add(u,v);g.position.set(p.x,p.y,.03);s.add(g);return g});
const nah=(x,y)=>{let b=0,d=1e9;PK.forEach((p,i)=>{const q=Math.hypot(p.x-LX(x),p.y-LY(y));if(q<d){d=q;b=i}});return b/ANZ};
const AC=nah(6.08,50.78),KO=nah(6.96,50.94),FR=nah(8.68,50.11);
/* gewünschte Strecke, grün */
const GR=[...Array(9)].map((_,i)=>{const q=new T.Mesh(dotg,new T.MeshBasicMaterial({color:0x1f9d4d}));q.position.set(LX(4.16+.2*i/8),LY(50.31+.55*i/8),.05);s.add(q);return q});
const pin=(t,x,y,c,dx=0,dy=1)=>{const g=grp(LX(x),LY(y),.1);const w=t.length*.33+.4;co(new T.ConeGeometry(.12,.5,12),0xe2483d,g,0,.25,0,.02).rotation.x=Math.PI;ku(.17,0xe2483d,g,0,.5,0,.02);const l=grp(dx,dy>0?1.05:-.45,0,g);kb(w,.62,.05,c,l,0,0,0,.02,.03);schild(w-.06,.54,'#'+c.toString(16).padStart(6,'0'),[[t,150,.78,c==0xffffff?'#0d1017':'#ffffff']],l,0,0,.04);return g};
const P={st:pin('START',4.16,50.31,0x1f9d4d,.5,-1),br:pin('BRÜSSEL',4.36,50.86,0xffffff),aa:pin('AACHEN',6.08,50.78,0xffffff,-.75),ko:pin('KÖLN',6.96,50.94,0xffffff,.3),fr:pin('FRANKFURT',8.68,50.11,0xffffff),za:pin('ZAGREB',15.98,45.81,0xe2483d,-.6,-1)};
const TA=grp(0,0,.3);kb(.95,.34,.2,0xe2483d,TA,0,.22,0,.08,.03);kb(.52,.3,.18,0xe2483d,TA,-.04,.5,0,.09,.03);kb(.2,.18,.2,0xcdeefa,TA,.08,.5,.01,.03,0);kb(.18,.18,.2,0xcdeefa,TA,-.16,.5,.01,.03,0);[-.28,.28].forEach(x=>{zy(.13,.13,.24,0x23283a,TA,x,.08,.02,.02).rotation.x=Math.PI/2});
const m=nulli();s.add(m.G);
function karte(q,d,pins,f,ty=0,ziel,pk=1){ /* q Fortschritt, d Abstand */
 const p=ziel||RC.getPointAt(cl(q)),z=d/12;cam.position.set(p.x+(f||0),p.y+ty,d);cam.lookAt(p.x+(f||0),p.y+ty,0);const c=RC.getPointAt(cl(q));TA.visible=true;TA.position.set(c.x,c.y,.3);TA.scale.setScalar(z);RD.forEach((g,i)=>{g.visible=i/ANZ<=q&&i%(d>25?3:d>14?2:1)==0;g.scale.setScalar(z*.9)});Object.entries(P).forEach(([n,g])=>{g.visible=pins.includes(n);g.scale.setScalar(z*pk)})}
const S=[[0,'wahr'],[at(0,.47),'km'],[at(1,0)-.05,'frau'],[at(1,.38),'alter'],[at(1,.6),'ziel'],[at(2,0)-.05,'stunde'],[at(3,0)-.05,'navi'],[at(3,.55),'falsch'],[at(4,0)-.05,'schild'],[at(5,0)-.05,'weiter'],[at(6,0)-.05,'laender'],[at(7,0)-.05,'tank'],[at(7,.24),'schlaf'],[at(7,.6),'unfall'],[at(8,0)-.05,'sohn'],[at(9,0)-.05,'merkt'],[at(9,.42),'nicht'],[at(9,.62),'zagreb'],[at(9,.82),'ganz'],[at(10,0)-.05,'erkl'],[at(11,0)-.05,'abgel'],[E[11]+.03,'still'],[at(12,0)-.05,'folge'],[E[12]+.05,'ende']];
const an=n=>{const i=S.findIndex(q=>q[1]==n);return (S[i+1]?.[0]??E[E.length-1]+.8)-S[i][0]};
const HG={frau:0,alter:0,navi:0,weiter:1,merkt:3,nicht:3,zagreb:3,abgel:3,still:3};
const MP=[100.2,55.4,14];
film(S,{o:{n:o,p:[-.75,.55,.1],l:'froh',sitz:1,h:2.0},d:{g:NG,ges:ng,p:[1.05,2.5,1.45],l:'froh',h:0},j:{n:j,p:[40,0,.3],l:'schreck'},m:{n:m,p:MP,l:'froh',h:2.05}},{
 wahr:{c:'m',z:5.4,l:{m:'schreck'},g:{m:'hoch'},t:['WAHRE GESCHICHTE','g',72],tv:-.5},km:{c:'m',z:4.6,l:{m:'schreck'},t:['1.450 KM FALSCH','r',84],tv:0,w:.08},
 frau:{c:[.12,3.4,9.8,.12,3.0,0],l:{o:'froh'}},alter:{c:'o',z:4.6,l:{o:'froh'},t:['67 JAHRE','y',96],tv:0},ziel:{weg:'modj',x:(u)=>karte(0,mix(9,7.5,cl(u/2.4)),['st','br'],0,.35,new T.Vector3(LX(4.27),LY(50.58),0))},stunde:{weg:'modj',t:['1 STUNDE','g',100],tv:.1,x:(u)=>{karte(0,7.4,['st','br'],0,.35,new T.Vector3(LX(4.27),LY(50.58),0));const v=cl(u/an('stunde')*1.1);GR.forEach((q,i)=>q.visible=i/8<=v)}},
 navi:{c:'d',z:3.6,l:{d:'froh'}},falsch:{weg:'modj',t:['FALSCHE RICHTUNG','r',72],tv:.15,x:(u)=>karte(AC*.62*io(cl(u/an('falsch'))),11.5,['st','br'],-.35,-.3)},
 schild:{weg:'modj',x:(u,t)=>{const a0=S[8][0],w=[at(4,.42),at(4,.66),at(4,.82)],e=E[4];const q=t<w[0]?mix(AC*.62,AC,cl((t-a0)/(w[0]-a0))):t<w[1]?mix(AC,KO,cl((t-w[0])/(w[1]-w[0]))):mix(KO,FR,cl((t-w[1])/(w[2]-w[1]+.25)));karte(q,14,['aa','ko','fr'].filter((n,i)=>t>w[i]-.08),-1.1,-.6)}},
 weiter:{c:'o',z:4.4,l:{o:'froh'},w:.04,wd:.5},
 laender:{weg:'modj',x:(u)=>{const f=cl(u/an('laender'));karte(mix(FR,.93,io(f)),18,['fr'],0,-1.7)}},
 tank:{c:[.3,3.8,10.5,.3,3.6,0],l:{o:'froh'}},schlaf:{c:[0,3.4,8.6,0,3.1,0],l:{o:'zu',d:'zu'},x:(u)=>ZZ.forEach((q,i)=>{const f=(u*.7+i*.33)%1;q.visible=true;q.position.set(-.1+.45*f+.1*i,3.6+1.5*f,1.3);q.scale.setScalar(.5+.7*f)})},unfall:{c:[.2,3.5,9.6,.2,3.2,0],l:{o:'schreck',d:'schreck'},w:.35,wd:3.5,t:['BUMM!','r',120],tv:.02,x:(u)=>{AU.rotation.x=.1*Math.exp(-u*5);BL.forEach((q,i)=>{q.visible=true;q.position.set(-1.6+i*.6+.2*Math.sin(u*4+i),7-u*(2.2+.3*(i%3))-(i%4)*.5,1.9);q.rotation.z=u*3+i})}},
 sohn:{c:[40,2.9,8.2,40,2.35,0],l:{j:'schreck'},t:['VERMISST!','y',96],tv:.2,x:(u,t)=>{const p=j.G.position;j.hand(1,.62,1.95,.42);HO.visible=true;HO.position.set(p.x+.66,p.y+2.0,p.z+.5);HO.rotation.z=.15*Math.sin(t*20)}},
 merkt:{c:[.12,3.4,9.4,.12,3.1,0],l:{o:'froh'},t:['2 TAGE SPÄTER','y',84],tv:0},nicht:{c:'o',z:4.2,l:{o:'skeptisch'}},zagreb:{c:[.12,3.5,9.2,.12,3.3,0],l:{o:'schreck'},w:.12},ganz:{weg:'modj',t:['1.450 KM','r',110],tv:.1,x:(u)=>karte(1,47,['st','za'],0,0,new T.Vector3(LX(10.1),LY(48.4),0),.55)},
 erkl:{c:'m',z:4.8,l:{m:'skeptisch'},g:{m:'achsel'}},abgel:{c:'o',z:4.2,l:{o:'platt'}},still:{c:'o',z:3.8,l:{o:'froh'},punkt:1},folge:{c:'m',z:5.4,l:{m:'froh'},g:{m:'wink'}},ende:{c:'m',z:5.3,l:{m:'froh'},g:{m:'wink'}}
},{jedes:(N,u,t)=>{const h=N=='tank'||N=='schlaf'||N=='unfall'?-1:HG[N]??3;H.forEach((g,i)=>g.visible=i==h||(h<0&&i==2&&N!='tank'));ZP.visible=N=='tank';PU.visible=false;NA.visible=MO.visible=N=='schlaf';ZZ.forEach(q=>q.visible=false);BA.visible=N=='unfall';BL.forEach(q=>q.visible=false);HO.visible=false;AU.rotation.x=0;o.hand(0,-.42,1.45,1.05);o.hand(1,.42,1.45,1.05);LR.rotation.z=.12*Math.sin(t*3);AU.position.y=.03*Math.sin(t*14)*(['weiter','frau'].includes(N)?1:N=='schlaf'?0:.3);TA.visible=false;RD.forEach((g,i)=>{g.visible=false});GR.forEach(q=>q.visible=false);Object.values(P).forEach(g=>g.visible=false);
 if(['wahr','km','erkl','folge','ende'].includes(N)){RD.forEach((g,i)=>{g.visible=i%2==0;g.scale.setScalar(1.6)})}}});
