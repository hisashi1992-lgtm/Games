import {basis} from './geo.js';
const black=0x13151d,glass=0x274253,chrome=0xa4adaf,red=0xd63032,amber=0xffbd48;
function wheel(b,x,z,R,angle,near,bike=false){
 const y=R+.034,w=bike?.16:.226;
 b.box(x,y,z,w*.95,1.52*R,1.58*R,black);
 for(let k of [-1,1]){
  const u=x+k*w*.52;
  for(const [i,r,c] of [[0,1,black],[1,.66,0x646974],[2,.6,0x212431],[3,.25,chrome]])b.side(u+k*i*.003,y,z,2*R*r,2*R*r,'dot',c);
  if(near)for(let j=0;j<6;j++){
   let a=j*Math.PI/3+angle,s=Math.sin(a),t=Math.cos(a);
   b.q(u+.012*k,y+.34*R*s,z+.34*R*t,0,.42*R*s,.42*R*t,0,-.087*R*t,.087*R*s,'white',chrome)
  }
 }
 if(near)for(let j=0;j<12;j++){
   const a=j*Math.PI/6;
   b.q(x,y+Math.cos(a)*R,z+Math.sin(a)*R,w,0,0,0,-Math.sin(a)*R*.55,Math.cos(a)*R*.55,'white',0x23232a)
 }
}
function cab(b,open,spin,near,brake){
 b.floor(0,.069,0,3.67,6.82,'shade',0xffffff,.94);
 b.box(0,.512,0,1.795,.46,4.76,red,0x9f1c22,0xee3b39);
 b.box(0,.782,-1.86,1.785,.18,1.095,0xbf1e29,red,0xff463d);
 b.box(0,.816,1.78,1.775,.223,1.18,red,0xb61d2d,0xfb4b41);
 b.box(0,.724,0,1.41,.156,3.24,0x252635);
 b.box(0,1.548,.094,1.574,.113,2.01,chrome,0xe2ded5,0xf3eee3);
 for(let s of [-1,1]){
  let z=s===1?1.33:-1.186;
  b.q(0,1.193,z,1.576,0,0,0,-.636,.496*s,'white',glass,s>0&&near?.53:.78);
  b.q(0,1.42,z-.186*s,1.52,0,0,0,-.043,.031*s,'white',0x9fabaf,.5);
  b.box(.435*s,.995,.23,.51,.61,.199,0x332b2a,0x48454a);
  b.box(.435*s,1.32,.23,.318,.22,.127,0xd3c6b0);
  b.box(.43*s,1,.999,.49,.52,.17,0x514044);
  for(let f of [1,-1]){
   const n=b.len,hinge=f<0?-1.152:-.024;
   b.box(0,.716,.55,.067,.456,1.083,red,s>0?red:0xcd2530,0xec3535);
   b.side(s*.042,1.193,.55,-s*1.013,.54,'white',0x304658,.78);
   b.side(s*.046,1.39,.55,1.01,.052,'white',0xadcad5,.51);
   b.box(0,.968,.55,.065,.033,1.11,chrome);
   b.box(0,1.211,1.063,.063,.55,.073,black);
   b.box(s*.051,.864,.867,.032,.038,.181,0xeee6d8);
   if(f<0){
    b.side(s*.043,.706,.527,.546*s,.283,'cab');
    b.box(s*.115,1.025,.081,.22,.103,.145,black,0x503635)
   }
   basis(s*.883,hinge,-s*(f<0&&s<0?open:0)*1.16).place(b,n);
   b.q(s*.782,1.205,z,.05*s,0,0,0,-.64,s*.504,'white',chrome);
   wheel(b,s*.838,f*1.476,.33,spin,near)
  }
  b.box(0,.383,2.395*s,1.823,.148,.094,0xc31c28,black,red);
  b.front(0,.525,2.396*s,1.794,.039,'white',chrome);
  b.front(0,.765,2.414*s,.805,.203,'white',s>0?red:black);
  for(let k of [-1,1]){
   let col=s>0?(brake?0xffab68:0xff3139):0xfff4bb;
   b.front(k*.66,.746,s*2.425,.43,.181,'white',col);
   b.front(k*.81,.747,s*2.431,.099,.137,'white',amber);
   b.front(k*.66,.746,s*2.437,s>0&&brake?2.46:1.1,1.01,'halo',col,.76);
   b.floor(k*.63,.078,s*3.24,.96,4.7,'lit',col,.64)
  }
  b.front(0,.583,2.449*s,.582*s,.128,'taxiplate',s>0?0xffffff:0xfffffe);
  b.front(0,1.72,s*.157,.578*s,.21,'taxi')
 }
 b.box(0,1.695,0,.57,.2,.3,0xffebbd,0xffbe69);
 if(near){
  for(let k of [-1,1]){
   b.box(k*.432,1.267,1.042,.349,.232,.144,0x352632,0x352632);
   b.front(.432*k,1.271,1.117,.337,.208,'cabLace');
   b.front(.432*k,1.13,1.118,.442,.12,'cabLace');
   b.front(.432*k,1.036,1.119,.454,.07,'white',0x352631);
   b.q(k*.77,1.194,1.343,.104,0,0,0,-.634,.496,'white',0xd5d4cb)
  }
  for(let j=0;j<6;j++)b.front(0,1.359-.063*j,1.216+.049*j,1.45,.009,'white',0x9e7756,.44);
  b.box(0,.978,1.543,.366,.041,.072,brake?0xff5847:0x9b1731);
  b.box(0,1.005,-1.05,1.62,.12,.33,0x1c2228,0x31343b);
  b.front(.431,1.116,-.828,.392,.392,'dot',black);b.front(.431,1.116,-.816,.312,.312,'dot',0x3e414a);
  b.side(-.297,1.722,0,-.296,.16,'taxi');
  b.box(0,.653,2.428,1.78,.034,.023,chrome);
  b.front(0,.762,2.432,.22,.058,'white',chrome);
  b.front(0,.862,2.434,1.74,.032,'white',0xdf565b);
  b.box(0,.326,2.438,1.69,.037,.027,black);
  for(let k of [-1,1]){
   b.box(k*1.01,1.023,-1.03,.16,.125,.212,red,black,0xcb2f33);
   b.front(k*1.01,1.02,-.914,.158,.118,'white',chrome);
   b.front(k*.661,.731,2.441,.444,.028,'white',0x893436);
   b.front(k*.481,.698,2.441,.118,.046,'white',0xffe9d2);
   b.box(k*.75,.919,1.94,.041,.029,.891,0xfd655e);
   b.side(k*.902,.38,.015,2.196,.068,'white',black)
  }
 }
 b.front(0,1.733,.162,1.05,.71,'halo',amber,.32)
}
function bike(b,spin,rider,brake){
 b.floor(0,.074,0,1.64,3.38,'shade',0xffffff,.91);
 wheel(b,0,-.73,.31,spin,true,true);wheel(b,0,.73,.319,spin,true,true);
 b.box(0,.445,0,.401,.46,.91,black,0x333c4b,chrome);
 b.box(0,.721,-.23,.48,.329,.58,0x11378b,0x1960b4,0x3b93cf);
 b.box(0,.812,.337,.412,.171,.731,0x1b1a24);
 b.box(0,.825,.766,.362,.147,.22,0x163c99,black);
 b.box(0,1.073,-.476,.928,.053,.062,black);
 for(let s of [-1,1]){
  b.q(.122*s,.695,-.601,0,.728,.253,.062,0,0,'white',0xcf995a);
  b.q(.123*s,.69,-.601,0,.728,.253,0,0,.054,'white',chrome);
  b.side(.211*s,.494,.01,.374,.361,'dot',0x657080);
  b.box(.21*s,.432,.604,.094,.123,.674,0x54545e,chrome);
  b.box(.347*s,1.156,-.484,.026,.17,.032,black);
  b.box(.359*s,1.231,-.485,.135,.076,.065,black,chrome);
  b.front(.149*s,.859,.89,.075,.04,'white',amber);
  b.q(.217*s,.58,.174,.06,0,0,0,.345,.51,'white',0x248eff);
  b.side(.236*s,.746,-.222,.28,.12,'white',0xe9edf2)
 }
 b.box(0,.954,-.64,.34,.299,.272,0x2361bf,black);
 b.front(0,.945,-.786,.298,.156,'white',0xfff1c9);
 b.front(0,.804,.902,.258,.07,'white',0xff2333);
 b.front(0,.666,.902,.286,.095,'bikeplate');
 b.front(0,.794,.917,brake?1.99:.87,.84,'halo',0xff3221,.99);
 if(rider){
  b.box(0,1.166,.047,.435,.598,.27,0x252a31,0x19202c);
  b.box(0,1.59,-.05,.318,.322,.346,black,0x121622,0x474a55);
  for(let d of [-1,1]){
   b.side(.163*d,1.59,-.052,.361,.344,'dot',0x242938);
   b.side(.171*d,1.61,-.14,.214,.129,'white',0x38536a);
   b.box(.244*d,.813,.056,.13,.171,.484,0x242838);
   b.box(.242*d,.568,-.142,.13,.445,.139,0x222837);
   b.box(.242*d,.373,-.214,.134,.123,.286,black);
   b.q(.275*d,1.237,-.22,.13,0,0,0,-.307,-.512,'white',0x282e3e);
   b.q(.296*d,1.237,-.22,0,-.113,.074,0,-.307,-.512,'white',0x2b303b)
  }
  b.front(0,1.293,.19,.367,.049,'white',0xf1ac36)
 }
}


export {cab,bike};