import * as T from '../shared/three.module.min.js';import {shape,places} from './places.js';
function taper(slope) {
  const g = new T.BoxGeometry(),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (slope && p.getY(i) > 0) p.setY(i, -p.getX(i) + 0.001);
    if (!slope && p.getY(i) < 0) {
      p.setX(i, p.getX(i) * 0.81);
      p.setZ(i, p.getZ(i) * 0.81);
    }
  }
  g.computeVertexNormals();
  return g;
}

const geometry={box:new T.BoxGeometry(),glass:new T.BoxGeometry(),flare:taper(false),slope:taper(true),round:new T.CylinderGeometry(.5,.5,1,24),cap:new T.CylinderGeometry(.5,.5,1,24),cone:new T.ConeGeometry(.5,1,16),rock:new T.DodecahedronGeometry(.5,0),pyramid:new T.ConeGeometry(.71,1,4).rotateY(Math.PI/4),shell:new T.SphereGeometry(.5,28,14,0,Math.PI*2,0,Math.PI/2).scale(1,2,1).translate(0,-.5,0)};
export function build(m){const root=new T.Group(),[name,type,h]=places[m.country][m.id];const f=(kind,w,d,dy,c,y=0,x=0,z=0,tag)=>{const mesh=new T.Mesh(geometry[kind].clone(),new T.MeshLambertMaterial({color:c}));mesh.scale.set(w,dy,d);mesh.position.set(x,y+dy/2,z);if(tag==='east')mesh.rotation.y=Math.PI;root.add(mesh)};if(!shape({h,type},f,{id:m.country},0))throw Error('Original landmark is not available');return root}
