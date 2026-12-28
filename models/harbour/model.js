import * as T from '../shared/three.module.min.js';
import {textures,atlas,ATLAS_H,tiles} from './art.js';
import {Batch} from './batch.js';
import {figureRenderer,visitor,outfit} from './figures.js';
import {cab,bike} from './drive.js';
import {tree,lamp,bench} from './props.js';
import {shop} from './shop.js';
let map;
function atlasMap(){if(!map){textures();map=new T.CanvasTexture(atlas.canvas);map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4}return map}
function convert(b,texture){const root=new T.Group(),sets=new Map;for(let i=0;i<b.len;i++){const p=b.faces[i],tile=p[9];if(!tile)continue;const alpha=p[13],key=String(alpha);if(!sets.has(key))sets.set(key,{pos:[],uv:[],color:[],alpha});const q=sets.get(key);const color=new T.Color().setRGB(p[10]/255,p[11]/255,p[12]/255,T.SRGBColorSpace);for(const [x,y] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,-.5],[.5,.5],[-.5,.5]]){q.pos.push(p[0]+p[3]*x+p[6]*y,p[1]+p[4]*x+p[7]*y,p[2]+p[5]*x+p[8]*y);q.uv.push((tile.x+(x+.5)*tile.w)/4096,(tile.y+(y+.5)*tile.h)/ATLAS_H);q.color.push(color.r,color.g,color.b)}}for(const q of sets.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.uv,2));g.setAttribute('color',new T.Float32BufferAttribute(q.color,3));g.computeVertexNormals();const mat=new T.MeshBasicMaterial({map:texture,vertexColors:true,side:T.DoubleSide,alphaTest:.035,transparent:q.alpha<1,opacity:q.alpha,depthWrite:q.alpha>=1});root.add(new T.Mesh(g,mat))}return root}
export function build(m){const texture=atlasMap(),b=new Batch(true);
if(m.mode==='person'){const root=new T.Group();visitor(b,outfit({x:0,z:0,s:1,phase:0,angle:0,pose:m.pose||'relax'},m.id),1,0,1);figureRenderer(root,texture,{value:new T.Vector4(1,0,0,0)})(b);return root}
if(m.mode==='shop')shop(b,m.id);else if(m.mode==='taxi')cab(b,0,0,true,false);else if(m.mode==='bike')bike(b,0,false,false);else if(m.mode==='tree')tree(b,0,0,6,m.id===1);else if(m.mode==='lamp')lamp(b,0,0);else if(m.mode==='bench')bench(b,0,0);return convert(b,texture)}
