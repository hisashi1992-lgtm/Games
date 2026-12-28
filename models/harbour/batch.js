import {tiles} from './art.js';
export class Batch {
 constructor(gpuPeople=false){this.faces=[];this.len=0;this.gpuPeople=gpuPeople;this.parts=new Map()}
 clear(){this.len=0;for(const list of this.parts.values())list.n=0}
 q(x,y,z,a,b,c,d,e,f,tex='white',col=0xffffff,alpha=1){
  let p=this.faces[this.len++]??=new Array(14);
  p[0]=x;p[1]=y;p[2]=z;p[3]=a;p[4]=b;p[5]=c;p[6]=d;p[7]=e;p[8]=f;
  p[9]=tiles[tex];p[10]=col>>16;p[11]=(col>>8)&255;p[12]=col&255;p[13]=alpha
 }
 front(x,y,z,w,h,...rest){this.q(x,y,z,w,0,0,0,-h,0,...rest)}
 side(x,y,z,w,h,...rest){this.q(x,y,z,0,0,-w,0,-h,0,...rest)}
 floor(x,y,z,w,h,...rest){this.q(x,y,z,w,0,0,0,0,h,...rest)}
 box(x,y,z,w,h,l,col,side=col,top=col){
  this.front(x,y,z+l*.5,w,h,'white',col);this.front(x,y,z-l*.5,w,h,'white',col);
  this.side(x-w*.5,y,z,l,h,'white',side);this.side(x+w*.5,y,z,l,h,'white',side);
  this.floor(x,y+h*.5,z,w,l,'white',top);this.floor(x,y-h*.5,z,w,l,'white',side)
 }
 sprite(x,y,z,w,h,yaw,...rest){this.q(x,y,z,w*Math.cos(yaw),0,w*Math.sin(yaw),0,-h,0,...rest)}
}
