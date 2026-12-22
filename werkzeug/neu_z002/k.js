import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {gesichtsteile} from '../comic.js';import {haustier} from '../figuren.js';
s.background=new T.Color(0x274a63);
/* Wohnzimmer am Abend */
const R=new T.Group();s.add(R);boden(R,0xb0713f,26,16,3);for(let i=-6;i<7;i++)flach(.035,16,0x8a5430,R,i*1.1,.006,3).rotation.x=-Math.PI/2;
{const t=cv(1024,512,g=>{g.fillStyle='#c9566a';g.fillRect(0,0,1024,512);g.fillStyle='#b9485d';for(let i=0;i<16;i+=2)g.fillRect(i*64,0,64,512)});co(new T.PlaneGeometry(24,12),new T.MeshToonMaterial({map:t}),R,0,6,-2.8,0)}kb(24,.34,.14,0xfff3e0,R,0,.17,-2.72,.03,.02);
kb(2.5,2.7,.14,0xffffff,R,-1.75,4.0,-2.7,.04,.026);flach(2.2,2.4,cv(440,480,g=>{const q=g.createLinearGradient(0,0,0,480);q.addColorStop(0,'#16264a');q.addColorStop(1,'#46639a');g.fillStyle=q;g.fillRect(0,0,440,480);g.fillStyle='#fff6d0';g.beginPath();g.arc(330,110,46,0,7);g.fill();g.fillStyle='#fff';for(let i=0;i<46;i++){g.beginPath();g.arc((i*97)%440,(i*151)%480,3+i%4,0,7);g.fill()}g.fillRect(0,430,440,50)}),R,-1.75,4.0,-2.62);kb(.09,2.4,.1,0xffffff,R,-1.75,4.0,-2.6,.02,.012);kb(2.2,.09,.1,0xffffff,R,-1.75,4.0,-2.6,.02,.012);kb(2.8,.14,.4,0xffffff,R,-1.75,2.6,-2.55,.03);
const tp=co(new T.CircleGeometry(2.9,48),0xf2dfb8,R,0,.012,.6,0);tp.rotation.x=-Math.PI/2;const tp2=co(new T.RingGeometry(2.3,2.6,48),0x3f8f6b,R,0,.018,.6,0);tp2.rotation.x=-Math.PI/2;
/* Baum, kippt um den Fuß */
const B=new T.Group();B.position.set(1.15,0,-1.2);s.add(B);zy(.55,.65,.3,0x8a3b2e,B,0,.15,0);zy(.16,.18,.7,0x7a4a2a,B,0,.6,0);
[[1.45,1.7,1.45],[1.15,1.5,2.35],[.85,1.3,3.15],[.52,1.0,3.85]].forEach(([r,h,y],i)=>co(new T.ConeGeometry(r,h,14),i%2?0x37925a:0x2c7d4c,B,0,y,0,.03));
const FA=[0xe2483d,0xffd23f,0x5bb8f0,0xff7fa8,0xffffff],ku=[];[[1.45,1.45,.85],[1.15,2.35,.75],[.85,3.15,.65]].forEach(([r,y,h],j)=>{for(let i=0;i<9-j*2;i++){const w=i/(9-j*2)*6.283+j*.5,q=.93;const m=co(new T.SphereGeometry(.13,20,16),FA[(i+j)%5],B,Math.sin(w)*r*q,y-h+.1,Math.cos(w)*r*q,.014);ku.push(m)}});
const li=[];for(let i=0;i<34;i++){const v=i/34,w=i*1.25,y=.95+v*2.9,r=mix(1.2,.32,v);const m=new T.Mesh(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:0xfff2a0}));m.position.set(Math.sin(w)*r,y,Math.cos(w)*r);B.add(m);li.push(m)}
/* Engel */
const EN=new T.Group();EN.position.set(0,4.3,.05);EN.scale.setScalar(.8);B.add(EN);co(new T.ConeGeometry(.42,.85,24),0xffffff,EN,0,.25,0,.02);const fl=q=>{const m=co(new T.SphereGeometry(1,24,16),0xfff0b8,EN,q*.48,.5,-.15,0);m.scale.set(.36,.22,.06);m.rotation.z=q*.55;const k=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0x0d1017,side:T.BackSide}));k.scale.set(1.09,1.14,1.4);m.add(k);return m};fl(-1);fl(1);
const EK=new T.Group();EK.position.set(0,.55,0);EK.scale.setScalar(.72);EN.add(EK);{const g=new T.SphereGeometry(1,32,24);g.scale(.52,.52,.46);co(g,0xffd9b8,EK,0,.5,0,.026);const h=co(new T.SphereGeometry(.545,32,20,0,6.3,0,1.05),0xf5c542,EK,0,.52,-.05,.02)}const eg=gesichtsteile(EK,(x,y,o=0)=>.46*Math.sqrt(Math.max(.02,1-(x/.52)**2-((y-.5)/.52)**2))+o,0xffd9b8);
const ring=p=>{const m=co(new T.TorusGeometry(.3,.045,10,32),0xffd23f,p,0,0,0,.014);m.rotation.x=1.25;return m};const h1=ring(EN);h1.position.set(0,1.42,0);
/* Geschenke, Sofa */
const GE=new T.Group();s.add(GE);[[.1,.35,-.5,.7,0x5b8fd8,0xffd23f],[2.0,.3,-.1,.6,0x8b5fb8,0xffffff],[-.35,.25,-1.0,.5,0xffd23f,0xe2483d]].forEach(([x,y,z,w,c,b])=>{kb(w,y*2,w,c,GE,x,y,z,.03);kb(.12,y*2+.03,w+.03,b,GE,x,y,z,.01,0);kb(w+.03,y*2+.03,.12,b,GE,x,y,z,.01,0)});
/* Tiere */
const ka=haustier({}),hu=haustier({katze:false,fell:0xe5ab5e,dunkel:0x8a5226,hell:0xfff3dc,band:0xe2483d});s.add(ka.G,hu.G);
const h2=ring(ka.K);h2.position.set(0,1.62,0);
const FL=new T.Group();ka.K.add(FL);{const m=co(new T.SphereGeometry(1,24,16),0xfff0b8,FL,0,0,0,0);m.scale.set(.3,.17,.05);const k=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0x0d1017,side:T.BackSide}));k.scale.set(1.09,1.15,1.4);m.add(k);[-.1,.06].forEach(x=>{const l=new T.Mesh(new T.PlaneGeometry(.018,.17),new T.MeshBasicMaterial({color:0xc79a3c}));l.position.set(x,-.02,.055);l.rotation.z=.5;FL.add(l)})}FL.position.set(.34,.24,.52);FL.rotation.z=-.45;
/* Girlande und Kugel auf dem Hund */
const GI=new T.Group();hu.K.add(GI);{const t=co(new T.TorusGeometry(.56,.07,10,40),0xffd23f,GI,0,.95,0,.016);t.rotation.x=1.35;for(let i=0;i<14;i++){const w=i/14*6.283;co(new T.SphereGeometry(.07,10,8),i%2?0xe2483d:0xffffff,GI,.6*Math.cos(w),.95+.1*Math.sin(w),.6*Math.sin(w),.01)}co(new T.SphereGeometry(.16,20,16),0x5bb8f0,GI,.1,1.18,.1,.016)}
const PF=co(new T.CircleGeometry(.75,40),0xf5d94a,s,.35,.03,.55,0);PF.rotation.x=-Math.PI/2;PF.scale.set(1.2,.6,1);
const st=[...Array(12)].map((_,i)=>co(new T.SphereGeometry(.28,14,10),i%2?0xe9dfd0:0xcfc3b0,s,0,0,0,.016));
const ro=[...Array(9)].map((_,i)=>co(new T.SphereGeometry(.15,18,14),FA[i%5],s,-1.9+i*.5,.15,1.3+.5*Math.sin(i*2.3),.014));
const fe=co(new T.SphereGeometry(1,16,12),0xfff0b8,s,0,0,0,0);fe.scale.set(.05,.15,.02);
const x0=E[11];
const S=[[0,'total'],[at(0,.45),'hund'],[at(1,0)-.05,'mir'],[at(2,0)-.05,'schmuck'],[at(2,.55),'stolz'],[at(3,0)-.05,'vier'],[at(4,0)-.05,'oben'],[at(4,.5),'engel'],[at(5,0)-.08,'noch'],[E[5]+.04,'angst'],[at(6,0)-.05,'sagen'],[at(7,0)-.05,'warst'],[at(8,0)-.05,'ich'],[at(9,0)-.05,'letztes'],[at(9,.5),'pinkel'],[at(10,0)-.05,'baum'],[at(11,0)-.05,'eben'],[E[11]+.1,'sprung'],[E[11]+.6,'kipp'],[E[11]+1.2,'krach'],[at(12,0)-.05,'wer'],[at(13,0)-.05,'nein'],[at(14,0)-.05,'hin'],[at(14,.55),'spitze'],[at(15,0)-.1,'welcher'],[E[15]+.05,'schluck'],[at(16,0)-.05,'folge'],[at(16,.5),'ohne'],[E[16]+.1,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'',oh=sp=='k'?o:0,ok=sp=='f'?o:0,nach=t>=at(12,0)-.05;
 const a={laune:'platt',t,o:ok,w},b={laune:'froh',t:t+1,o:oh,w},e={laune:'froh',t:.5,o:0,w:.3};
 s.background.setHex(0x274a63);ka.G.visible=hu.G.visible=true;ka.G.position.set(-.05,0,.9);hu.G.position.set(-1.35,0,.75);ka.G.rotation.set(0,0,0);hu.G.rotation.set(0,.12,0);ka.G.scale.setScalar(.92);ka.K.rotation.set(0,0,.03*Math.sin(t*2));hu.K.rotation.set(0,0,.06*Math.sin(t*5));ka.steh();hu.steh();ka.schwanz(t*3);hu.schwanz(t*16);hu.K.oh.forEach((q,i)=>q.rotation.z=(i?1:-1)*.12*Math.abs(Math.sin(t*5)));
 B.rotation.z=0;B.position.set(1.15,0,-1.2);B.visible=true;EN.visible=!nach;h2.visible=FL.visible=GI.visible=PF.visible=fe.visible=false;st.forEach(m=>m.visible=false);ro.forEach(m=>m.visible=nach);GE.visible=!nach;li.forEach((m,i)=>m.material.color.setHex((Math.floor(t*2.5)+i)%3?0xfff2a0:0xff9b3f));
 if(nach){B.position.set(1.7,.95,-1.3);B.rotation.z=1.42;GI.visible=true;hu.schwanz(0)}
 const kn=(k=0)=>cp(-.05,1.75,5.0-.25*u-k,-.05,1.35,.9),hn=(k=0)=>cp(-1.35,1.75,4.9-.25*u-k,-1.35,1.4,.75);
 if(N=='total'){b.lx=.6;b.ly=.6;hu.hand(1,.5,1.0+.05*Math.sin(t*14),.55);cp(.05,2.8,10.6-.5*u,.05,2.3,0,42)}
 else if(N=='hund'){hu.hand(0,-.42,.95+.08*Math.sin(t*14),.55);hu.hand(1,.42,.95+.08*Math.cos(t*14),.55);hn()}
 else if(N=='mir'){a.lx=0;kn(.5)}
 else if(N=='schmuck'){ka.G.visible=hu.G.visible=false;cp(1.15,2.0+1.2*u,4.6,1.15,1.6+1.3*u,-1.2)}
 else if(N=='stolz'){b.lx=.7;b.ly=.7;hn()}
 else if(N=='vier'){a.laune='skeptisch';ka.hand(1,.62,1.25,.6,-.15,u>.25);a.lx=.5;a.ly=-.1;kn(.3)}
 else if(N=='oben'){b.lx=.7;b.ly=.9;hu.hand(1,.62,1.5,.5,-.3);hu.K.rotation.x=-.12;hn()}
 else if(N=='engel'){ka.G.visible=hu.G.visible=false;cp(1.15,4.95,2.1-.3*u,1.15,4.72,-1.2)}
 else if(N=='noch'){a.laune='skeptisch';a.ly=.45;a.lx=.7;ka.K.rotation.x=-.1;kn(1.0)}
 else if(N=='angst'){ka.G.visible=hu.G.visible=false;e.laune='schreck';e.ly=-.9;e.lx=-.6;EN.position.x=.012*Math.sin(t*60);cp(1.15,4.95,1.6-.3*u,1.15,4.78,-1.2)}
 else if(N=='sagen'){b.laune='skeptisch';b.lx=.6;hu.schwanz(0);hn()}
 else if(N=='warst'){a.lx=-.8;ka.hand(0,-.75,1.05,.6,.4);kn(.2)}
 else if(N=='ich'){b.laune='schreck';hu.hand(0,-.12,.85,.62,-.4);hu.hand(1,.12,.8,.62,.4);hn(.4)}
 else if(N=='letztes'){a.laune='platt';a.lx=-.7;kn(.4)}
 else if(N=='pinkel'){ka.G.visible=false;PF.visible=true;hu.G.position.set(-.75,0,.2);hu.G.rotation.y=-.25;b.laune='platt';b.lx=-.8;b.ly=.3;hu.schwanz(0);cp(-.1,1.9,7.7-.3*u,-.1,1.6,0)}
 else if(N=='baum'){b.laune='wut';hu.hand(0,-.55,1.15+.06*Math.sin(t*20),.5,.3);hu.hand(1,.55,1.15+.06*Math.cos(t*20),.5,-.3);hn(.2)}
 else if(N=='eben'){a.lx=-.5;kn(.6)}
 else if(N=='sprung'){const k=io(u/.42);ka.G.position.set(mix(-.05,1.15,k),mix(0,2.6,k)+.7*Math.sin(k*3.14),mix(.9,.35,k));ka.G.rotation.z=-.35*Math.sin(k*3.14);ka.hand(0,-.75,1.5,.4,.3,1);ka.hand(1,.75,1.5,.4,-.3,1);a.laune='froh';a.ly=.5;b.laune='schreck';b.lx=.7;b.ly=.6;cp(.05,3.1,11.0,.05,2.6,0,42)}
 else if(N=='kipp'){const k=cl(u/.6)**2;B.rotation.z=1.42*k+.1*Math.sin(u*20)*(1-k);const q=B.rotation.z;ka.G.position.set(1.15-Math.sin(q)*2.7,Math.cos(q)*2.7+.3,.35);ka.G.rotation.z=q*.7;ka.hand(0,-.75,1.4,.4,.3,1);ka.hand(1,.75,1.4,.4,-.3,1);a.laune='platt';b.laune='schreck';b.ly=.8;b.lx=.5;b.o=.8;cp(.05,3.1,11.0,.05,2.5,0,42)}
 else if(N=='krach'){B.rotation.z=1.42;B.position.y=.95;ka.G.visible=false;hu.G.visible=false;st.forEach((m,i)=>{m.visible=true;const k=cl(u/.6);const x=-2.3+i*.42;m.position.set(x*(1+.3*k),.3+1.7*k*Math.abs(Math.sin(i*1.9+1)),.8+.3*Math.sin(i));m.scale.setScalar((1+2.2*Math.sin(Math.min(1,u/.22)*1.57))*(1-.55*k))});const q=.12*Math.exp(-u*5)*Math.sin(u*70);cp(.05+q,2.7+q,10.6,.05+q,2.2,0,42)}
 else if(N=='wer'){b.laune='schreck';a.laune='platt';a.lx=.9;a.ly=.6;b.lx=.5;ka.G.position.x=.75;hu.G.position.x=-.85;cp(-.05,2.6,10.2-.3*u,-.05,1.9,0,42)}
 else if(N=='nein'){b.laune='schreck';b.lx=.9*Math.sin(u*14);hu.K.rotation.y=.3*Math.sin(u*14);hu.hand(0,-.6,1.15+.1*Math.sin(t*26),.55,.3);hu.hand(1,.6,1.15+.1*Math.cos(t*26),.55,-.3);cp(-1.35,1.8,5.0-.25*u,-1.35,1.5,.75)}
 else if(N=='hin'){b.laune='skeptisch';b.lx=-.7;b.ly=.3;hu.K.rotation.z=.18;cp(-1.35,1.8,5.0-.25*u,-1.35,1.5,.75)}
 else if(N=='spitze'){ka.G.visible=hu.G.visible=false;ro.forEach(m=>m.visible=false);cp(-2.2,1.9,4.2-.3*u,-2.2,1.35,-1.2)}
 else{ka.G.position.x=.75;hu.G.position.x=-.85;
  if(N=='welcher'){a.laune='platt';a.o=ok*.5;FL.visible=true;FL.rotation.z=-.45+.12*Math.sin(t*22)*(sp=='f'?1:.2);cp(.75,1.8,4.0-.25*u,.75,1.45,.9)}
  else if(N=='schluck'){const k=cl((u-.12)/.18);FL.visible=k<1;FL.scale.setScalar(1-k);a.laune=k<1?'zu':'froh';a.t=.5;a.o=u>.45&&u<.62?.7:0;if(u>.45){fe.visible=true;fe.position.set(1.05+.25*Math.sin(u*6),1.55-.5*(u-.45),1.75);fe.rotation.z=Math.sin(u*7)}cp(.75,1.8,3.8-.2*u,.75,1.45,.9)}
  else if(N=='folge'){h2.visible=true;a.laune='froh';b.laune='platt';b.lx=.8;ka.hand(1,.65,1.25+.08*Math.sin(t*12),.55,-.2);cp(-.05,2.6,10.0-.3*u,-.05,1.9,0,42)}
  else if(N=='ohne'){ka.G.visible=hu.G.visible=false;ro.forEach(m=>m.visible=false);cp(-2.2,1.9,4.6-.3*u,-2.2,1.35,-1.2)}
  else{h2.visible=true;a.laune=u<.5?'platt':'froh';a.lx=u<.5?-.6:0;cp(.75,2.0,4.9-.3*u,.75,1.72,.9)}}
 FL.scale.setScalar(N=='schluck'?FL.scale.x:1);if(N!='angst')EN.position.x=0;ka.gesicht(a);hu.gesicht(b);eg(e);
},(N,u,K)=>{if(N=='total')K(110,170,'Mission: Baum',u-.1,-3,GELB);if(N=='mir')K(420,190,'Meiner.',u-.35,-3,ROT);if(N=='vier')K(300,190,'4 Sekunden',u-.25,-3,GELB);if(N=='engel')K(350,90,'Noch da ✔',u-.15,-3,GRUEN);if(N=='pinkel')K(290,190,'Letztes Jahr',u-.05,-3,GELB);if(N=='krach')K(330,300,'KRACH!',u-.02,-5,ROT+'font-size:120px;');if(N=='sprung')K(330,190,'3,9 Sek.',u-.05,3,GELB);if(N=='spitze')K(300,190,'Engel: 0',u-.05,-3,ROT);if(['folge','ohne','ende'].includes(N))K(180,N=='ende'?70:150,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
