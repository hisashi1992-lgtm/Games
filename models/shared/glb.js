import * as T from './three.module.min.js';
// Strict importer for the original uncompressed GLB in this collection.
// Unsupported formats fail rather than display replacement geometry.
export async function loadGlobe(url){
 const response=await fetch(url);if(!response.ok)throw Error('GLB download failed: '+response.status);
 const b=await response.arrayBuffer(),v=new DataView(b);
 if(v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2)throw Error('Invalid GLB');
 const size=v.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,size))),bin=28+size;
 const types={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}, widths={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
 function attribute(id){const a=j.accessors[id],w=j.bufferViews[a.bufferView],Ctor=types[a.componentType],n=widths[a.type];if(a.sparse||w.byteStride||!Ctor||!n)throw Error('Unsupported GLB accessor');return new T.BufferAttribute(new Ctor(b,bin+(w.byteOffset||0)+(a.byteOffset||0),a.count*n),n,!!a.normalized)}
 const mats=j.materials.map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1],e=m.emissiveFactor||[0,0,0],opt={color:new T.Color().setRGB(...c.slice(0,3)),opacity:c[3],transparent:m.alphaMode==='BLEND',depthWrite:m.alphaMode!=='BLEND',side:m.doubleSided?T.DoubleSide:T.FrontSide};if(m.extensions?.KHR_materials_unlit)return new T.MeshBasicMaterial(opt);return new T.MeshStandardMaterial({...opt,metalness:p.metallicFactor??1,roughness:p.roughnessFactor??1,emissive:new T.Color().setRGB(...e),emissiveIntensity:m.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1})});
 const map={POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',COLOR_0:'color'};
 const nodes=j.nodes.map(n=>{const group=new T.Group();group.name=n.name||'';if(n.matrix){group.matrix.fromArray(n.matrix);group.matrix.decompose(group.position,group.quaternion,group.scale)}else{if(n.translation)group.position.fromArray(n.translation);if(n.rotation)group.quaternion.fromArray(n.rotation);if(n.scale)group.scale.fromArray(n.scale)}if(n.mesh!==undefined){for(const p of j.meshes[n.mesh].primitives){if((p.mode??4)!==4)throw Error('Unsupported GLB primitive');const g=new T.BufferGeometry();for(const [k,id]of Object.entries(p.attributes)){if(map[k])g.setAttribute(map[k],attribute(id))}if(p.indices!==undefined)g.setIndex(attribute(p.indices));if(!g.attributes.normal)g.computeVertexNormals();const m=mats[p.material].clone();m.vertexColors=!!g.attributes.color;group.add(new T.Mesh(g,m))}}return group});
 j.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>nodes[i].add(nodes[c])));const root=new T.Group();for(const i of j.scenes[j.scene??0].nodes)root.add(nodes[i]);return root;
}