import {seed} from './art.js';
const metal=0x928178,black=0x21161d;
export function shop(b,a){const idx=0,k=-1,i=a,u=0,r=seed(820+idx);
  // The projecting neon lightboxes are visible in both walking directions.
  const s=k*5.21,y=9+r()*2.6;
  b.box(u,11.4,8.03*k,6.93,22.6,2.07,black);
  b.front(u,13.8,6.88*k,-k*6.9,15.6,'wall'+(i%2),0xf8dabc);
  const display=['cafeFront','curtain','cafeFront','grilleHK','postersHK','glass','grilleHK','cafeFront'][a];
  b.front(u,2.18,k*6.81,-k*6.87,4.19,display,a===5?0xffc3ab:0xffffff);
  b.box(u-3.41,2.02,k*6.65,.166,3.92,.39,0x52434a,0x96746e);
  b.box(u+1.4,1.883,k*6.603,1.61,3.55,.14,0x22212a);
  b.front(u+1.4,1.88,k*6.52,-k*1.49,3.39,'curtain',a%2?0xa1bcd5:0xe9ac84);
  b.box(u+1.12,1.52,k*6.47,.068,.55,.057,0xe5bc75);
  b.front(u+.26,3.76,k*5.98,-k*3.75,.052,'white',0xffef9a);
  b.box(u,1.04,k*6.51,6.84,.065,.15,0xb89774);
  b.front(u,4.97,k*6.75,-k*6.79,1.45,'shop'+a);
  b.box(u,3.87,k*6.03,6.94,.17,1.73,0x623233,0xbc5541,0x6b3736);
  b.front(u,3.81,k*5.14,-k*6.91,.22,'white',0xe5ab50);
  b.box(u,y,s,.29,6.71,2.29,black);
  for(let sign of [-1,1])b.side(u+.16*sign,y,s,2.18*sign,6.52,'sign'+a);
  for(let j of [7,11])b.box(u,j,6.33*k,.17,.153,1.65,metal);
  const col=[0xff3858,0x2bffe6,0xfc2572,0xff8438,0x4646ff,0x1acaac,0xff3324,0x4acaff][a];
  b.floor(u,.151,k*4.76,5.8,6.33,'lit',col,.48);
  if(a!==1&&a!==6&&a!==4)for(let j=0;j<3;j++){
   b.front(u-2.15+j*2.15,3.35,k*5.44,-k*.46,.74,'lampHK')
  }
  if(a===0||a===3||a===7)b.front(u-1.35,1.72,k*6.38,-k*.72,.98,'menuHK')
}
