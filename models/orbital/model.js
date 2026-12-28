import * as T from '../shared/three.module.min.js';
export async function build(){const g=new T.Group();
  const tl = new T.TextureLoader(),
    uniforms = { time: { value: 0 } },
    maps = {};
  const ready = Promise.all(
    ['earth', 'clouds', 'lights', 'lines'].map(async (k) => {
      let s = await tl.loadAsync(new URL('./maps/' + k + '.webp',import.meta.url).href);
      s.wrapS = T.RepeatWrapping;
      s.anisotropy = 2;
      maps[k] = s;
      uniforms[k].value = s;
    }),
  );
  for (let key of ['earth', 'clouds', 'lights', 'lines']) uniforms[key] = { value: null };
  const surface = new T.Mesh(
    new T.SphereGeometry(1, 144, 100).rotateY(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 uv0;varying vec3 N,P;
 void main(){uv0=uv;N=normalMatrix*normal;vec4 pos=modelViewMatrix*vec4(position,1.);P=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `uniform sampler2D earth,clouds,lights,lines;uniform float time;varying vec2 uv0;varying vec3 N,P;
 void main(){
  vec3 n=normalize(N),v=normalize(P),sun=normalize(vec3(-.82,.73,.37));
  float inc=dot(n,sun),day=smoothstep(-.23,.38,inc),limb=1.-max(dot(n,v),0.);
  vec3 s=texture2D(earth,uv0).rgb;
  float sea=1.-smoothstep(-.03,.12,s.g-s.b+.096);
  vec3 water=s*vec3(.46,.82,1.04)+vec3(.018,.123,.21);
  vec3 land=(s-vec3(.22)) * 1.17+vec3(.22,.275,.254);
  vec3 base=mix(land,water,sea);
  float spec=pow(max(dot(reflect(-sun,n),v),0.),13.);
  base+=sea*spec*vec3(.11,.21,.24);
  vec2 q=uv0+vec2(time*.00014,0.);
  float cl=texture2D(clouds,q).r;
  float shadow=texture2D(clouds,q+vec2(-.0014,.001)).r;
  float city=texture2D(lights,uv0).r;
  float line=texture2D(lines,uv0).r;
  vec3 c=base*mix(.20,1.16,day)*(.88+.16*max(0.,inc));
  c+=vec3(.006,.027,.071)*(1.-day);
  c+=vec3(1.,.63,.20)*(2.0-day*1.98)*pow(city,.74);
  c=c*(1.-shadow*.28*day);
  c=mix(c,vec3(.90,.965,1.)*(.16+.92*day),cl*.76);
  c+=vec3(.54,.76,.92)*line*.39;
  c+=(1.-.68*day)*vec3(.032,.19,.38)*pow(limb,1.5)+vec3(.12,.44,.69)*pow(limb,4.)*.63;
  c=mix(c,vec3(.56,.89,1.),pow(limb,14.)*.76);
  gl_FragColor=vec4(c,1.);
 }`,
    }),
  );
  g.add(surface);

await ready;return g;
}