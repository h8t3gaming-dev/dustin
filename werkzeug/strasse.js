// Kreuzung mit Häusern, für e016/e017
import {T,cv,s,co,kb,flach,boden,grp,haus,baum,wolke} from './steuer.js';
s.background=new T.Color(0x9fdcf5);boden(s,0x4a5164,60,50,-4);[-1,1].forEach(q=>{boden(grp(q*9.6,0,0),0xb9c2cf,10,50,-4,.03);kb(.2,.14,50,0xe9eef8,s,q*4.55,.06,-4,.02,.014)});
for(let i=0;i<7;i++)kb(.75,.02,1.7,0xf4f8ff,s,-3.75+i*1.25,.01,4.4,.01,0);for(let i=0;i<6;i++)kb(.16,.02,1.5,0xf4f8ff,s,0,.01,-6-i*3,.01,0);
[[-8.6,-7,5.4,0xf2b84a],[-6.6,-13,6.4,0x5b8fd8],[8.6,-7,5.8,0xe8876a],[6.6,-13,5.6,0x7fb8a8],[-3.5,-20,7.4,0xd9a066],[0,-21,6.4,0xe2574c],[3.5,-20,8,0x8fa8d8]].forEach(([x,z,h,c])=>haus(s,x,z,3.2,h,c));[-5.6,5.6].forEach((x,i)=>baum(s,x,-3.5-i,1.15));wolke(s,-3,11,-20,1.5);wolke(s,4,12.5,-20,1.2);
export const stau=(auto,n=4)=>[...Array(n)].map((_,i)=>{const a=auto(s,[0xe2483d,0x7be08f,0xffd23f,0x8b5fd0][i],3.4);a.position.set(i%2?-.4:.5,0,-7-i*4.4);return a});
