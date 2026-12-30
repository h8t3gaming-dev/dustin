K=open('kit.inc').read();K=K.replace("{cam,T,cl," if '{cam,T,cl,' in K else "{T,cl,","{cam,he,su,T,cl,",1)
K+=r'''
const nb=(c,o)=>new T.MeshBasicMaterial({color:c,...(o||{})}),nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.5,z+d,x,y+h,z],PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const SETS=[];const set=(x,c,b,z=-3.6,c2=0,lei=1)=>{const g=grp(x,0,0);const w=new T.Mesh(new T.PlaneGeometry(40,30),nb(c));w.position.set(0,9,z);g.add(w);if(c2)for(let i=-7;i<8;i++)flach(.7,30,c2,g,i*1.6,9,z+.02);boden(g,b,40,22,3);if(lei)kb(40,.35,.1,0xffffff,g,0,.17,z+.08,.02,.02);g.userData.c=c;SETS.push(g);return g};
const an=(X,N)=>SETS.forEach(q=>{const v=q.position.x==X[N];q.visible=v;if(v)s.background=new T.Color(q.userData.c)});
const HF=[0xf07fb0,0x8fcf6a,0xf5d158,0xff9a6a,0x6ac0ff,0xd9a0e8],PF=[0x3f8f86,0x8b5fb8,0x34476b,0x2f6fd0,0xe2703d,0x5fb84a];const leute=n=>[...Array(n)].map((_,i)=>{const q=nulli({haut:HF[i%6],pulli:PF[(i*5+1)%6]});s.add(q.G);return q});
const LL=[];const zeig=(n,x,z,l='platt',r=0)=>{n.G.visible=true;n.G.position.set(x,0,z);n.G.rotation.y=r;n._l=l};const ges=(L,t)=>L.forEach((n,i)=>{if(n.G.visible)n.gesicht({laune:n._l||'platt',t:t+i,o:n._o||0,w:0,lx:0,ly:0})});const weg=L=>L.forEach(n=>{n.G.visible=false;n.G.rotation.set(0,0,0);n.haltung('steh');n._o=0;n.K.rotation.set(0,0,0)});
const cap=(n,c)=>{const g=grp(0,.98,.0,n.K);co(new T.SphereGeometry(.5,24,12,0,PI*2,0,PI*.5),c,g,0,-.12,0,.02);kb(.7,.07,.42,c,g,0,-.1,.46,.03,.014);return g};
const vor=[...Array(40)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.15,.09),nb([0xff3d9e,0x3fe0ff,0xffe04a,0x5fff8a,0xc08aff][i%5],{side:2}));s.add(q);q.visible=false;return q});const konf=(x,t,y=8)=>vor.forEach((q,i)=>{const v=(t*.4+i*.618)%1;q.visible=true;q.position.set(x-2.2+((i*.77)%4.4),y*(1-v),.4+((i*.53)%1)*1.6);q.rotation.set(t*4+i,t*3+i,i)});
const bart=(n,c=0xf2f2f2)=>{const g=grp(0,-.18,.42,n.K);const k=co(new T.ConeGeometry(.42,1.7,18),c,g,0,-.72,.06,.02);k.rotation.x=PI;k.scale.z=.45;[-.17,.17].forEach(x=>{const e=ei(.22,.08,.1,c,g,x,.1,.12,.012);e.rotation.z=x>0?-.25:.25});return g};
'''
