import {TAU,seed} from './art.js';
const gold=0xd1a068,light=0xffdda2,steel=0x2f3644,rock=0xb6a497;
function tree(b,x,z,h=6,palm=false,amber=false){
 b.box(x,.27,z,2.45,.54,2.42,0x534d4e,0x827270,0x49453c);
 b.box(x,.55,z,2.26,.16,2.23,0x264039);
 b.floor(x,.013,z,5.2,5.4,'shade',0xffffff,.73);
 b.box(x,h/2,z,.22,h,.24,0x564235,0x423332);
 b.box(x+.126,h*.5,z,.025,h-.6,.07,0x967153);
 for(let j=0;j<3;j++){
  let a=j*1.047,w=palm?6.1:7.2;
  b.q(x,h-.1,z,w*Math.cos(a),0,w*Math.sin(a),0,palm?-3.8:-6.8,0,palm?'palm':amber?'autumn':'tree',0xfff6d9);
 }
 b.floor(x,.578,z,1.83,1.97,'halo',0xffb144,.66);
 b.floor(x+1,.041,z+1.27,7.2,6.9,'shade',0xffffff,.8)
}
function lamp(b,x,z){
 b.box(x,.35,z,.21,.73,.21,steel);
 b.box(x,2.27,z,.084,4.54,.084,0x443e41,0x716265);
 b.box(x-.045,2.44,z,.025,4.06,.027,gold);
 b.box(x+.47,4.52,z,1.11,.1,.18,0x695748,0xc9a27a);
 b.box(x+.65,4.45,z,.72,.041,.135,0xffefd1);
 b.front(x+.69,4.45,z+.08,1.9,1.61,'halo',0xffb458,.72);
 b.side(x+.54,4.45,z,1.79,1.66,'halo',0xffb458,.7);
 b.floor(x+1,.014,z,5,8,'lit',0xff9951,.52);
}
function bench(b,x,z){
 for(let j=-2;j<=2;j++){
   b.box(x+.119*j,.49,z,.101,.076,2.69,0x894726,0x753c2a,0xb57349);
   if(j>=0)b.box(x-.26-j*.027,.626+j*.132,z,.108,.112,2.68,0x8a472e,0x995237,0xc18256)
 }
 for(let k of [-1,1])b.box(x,.23,z+1.05*k,.47,.46,.095,steel);
 b.floor(x,.024,z,3,4.74,'shade',0xffffff,.73)
}

export {tree,lamp,bench};