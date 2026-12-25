import{b as C,f as J,g as ee,h as te}from"./chunk.IYNLZDLI.js";import"./chunk.ZIVMY3E2.js";var ce=40075016686e-3,re=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_z;
layout(location=0) in vec2 a_m;
out vec2 v_m;
void main() { v_m = a_m; gl_Position = u_matrix * vec4(a_m, u_z, 1.0); }`,oe=`#version 300 es
precision highp float;
in vec2 v_m;
uniform vec3 u_cam; uniform float u_time;
out vec4 o;
${J}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
vec2 slope(vec2 p) { float e = .3, h = noise(p); return vec2(noise(p + vec2(e, 0.)) - h, noise(p + vec2(0., e)) - h) / e; }
void main() {
  vec3 P = vec3(v_m, 0.), Vd = normalize(u_cam - P);
  float d = length(u_cam - P);
  // 两层波：大的慢、小的快，方向不同。远了波比像素还小，按像素大小把它抹平，不闪。
  vec2 p1 = v_m / 42. + vec2(u_time * .30, u_time * .19), p2 = v_m / 11. + vec2(-u_time * .55, u_time * .34);
  float px = max(fwidth(v_m.x), fwidth(v_m.y));
  float a1 = .55 * (1. - smoothstep(8., 60., px)), a2 = .40 * (1. - smoothstep(2., 16., px));
  vec2 s = slope(p1) * a1 + slope(p2) * a2;
  vec3 N = normalize(vec3(-s * .15, 1.));
  vec3 R = reflect(-Vd, N); R.z = abs(R.z);
  float fres = .03 + .97 * pow(1. - max(dot(N, Vd), 0.), 5.);
#ifdef CLOCK
  vec3 deep = vec3(.20, .33, .42) * u_nk * mix(1., .55, u_night);
#else
  vec3 deep = u_night > .5 ? vec3(.02, .05, .09) : vec3(.20, .33, .42);
#endif
  vec3 col = mix(deep, cmSky(R), clamp(fres * 1.05 + .16, 0., 1.));
  // 碎光：太阳反射方向附近，一粒粒的亮点。再加一片柔和的亮带。
  float sun = max(dot(R, u_sun), 0.);
#ifdef CLOCK
  col += u_sunCol * (pow(sun, 260.) * 5. * (a1 + a2) + pow(sun, 22.) * .22);
#else
  col += u_sunCol * (pow(sun, 260.) * 5. * (a1 + a2) + pow(sun, 22.) * .22) * (u_night > .5 ? 0. : 1.);
#endif
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`;function ne(r,a,S){let g=(i,s)=>{let m=r.createShader(i);if(r.shaderSource(m,s),r.compileShader(m),!r.getShaderParameter(m,r.COMPILE_STATUS))throw new Error("水面的着色器编译不过："+r.getShaderInfoLog(m));return m},n=r.createProgram();if(r.attachShader(n,g(r.VERTEX_SHADER,a)),r.attachShader(n,g(r.FRAGMENT_SHADER,S)),r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS))throw new Error("水面的着色器链接不过："+r.getProgramInfoLog(n));let R={},v=r.getProgramParameter(n,r.ACTIVE_UNIFORMS);for(let i=0;i<v;i++){let s=r.getActiveUniform(n,i);R[s.name]=r.getUniformLocation(n,s.name)}return{p:n,u:R}}function se(r){let{map:a}=r,[S,g,n,R]=r.bounds,v=.6,i=c=>(c+180)/360,s=c=>{let x=c*Math.PI/180;return(1-Math.log(Math.tan(x)+1/Math.cos(x))/Math.PI)/2},m=(g+R)/2,l=ce*Math.cos(m*Math.PI/180),T=i((S+n)/2),b=s(m),z=(i(S-v)-T)*l,O=(i(n+v)-T)*l,D=(s(R+v)-b)*l,B=(s(g-v)-b)*l,e=null,p=null,y=null,P=null,N=null,U=C(r.city,{night:!!r.night}),q=!1,G=0,H=0,M=0,K=1,_={},Q=()=>{M=performance.now()+1e3};a.on("move",Q);let L=new Float32Array(16),W={id:r.id||"cm-water",type:"custom",renderingMode:"2d",onAdd(c,x){e=x,p=ne(e,re,oe),P=e.createVertexArray(),e.bindVertexArray(P),N=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,N),e.bufferData(e.ARRAY_BUFFER,new Float32Array([z,D,O,D,z,B,O,B]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){q=!0,a.off("move",Q),P&&(e.deleteVertexArray(P),e.deleteBuffer(N)),p&&(e.deleteProgram(p.p),y&&e.deleteProgram(y.p),p=y=null)},render(c,x){if(q||!p)return;let d=U.clock>=0?y||(y=ne(e,re,ee(oe))):p,F=performance.now(),Y=F<M&&K>0;Y&&(G+=Math.min(.05,(F-(H||F))/1e3)),H=F;let o=x.modelViewProjectionMatrix,f=512*2**a.getZoom(),j=f/l;for(let t=0;t<4;t++)L[t]=o[t]*j,L[4+t]=o[4+t]*j,L[8+t]=o[8+t],L[12+t]=o[t]*f*T+o[4+t]*f*b+o[12+t];let X=[[o[0]*f,o[4]*f,o[8]],[o[1]*f,o[5]*f,o[9]],[o[3]*f,o[7]*f,o[11]]],ae=[-o[12],-o[13],-o[15]],Z=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),ie=Z(X)||1,I=[0,1,2].map(t=>Z(X.map((u,E)=>{let h=u.slice();return h[t]=ae[E],h}))/ie),w=a.getLayersOrder?a.getLayersOrder():[],$=w.indexOf(W.id),A=1/65536;if($<0)return;if(!_.NS){let[t,u]=e.getParameter(e.DEPTH_RANGE),E=t===0&&u<1?(1-u)/((w.length+2)*A):(1-t)/(($+1)*A),h=Math.round(E);if(h<1||h>100||Math.abs(E-h)>.02){_.skip=[t,u,E];return}_.skip=null,_.NS=h}let V=_.NS,k=[];for(let t of r.fills||[]){let u=w.indexOf(t);u>=0&&a.getLayoutProperty(t,"visibility")!=="none"&&k.push(1-((1+u)*V+1)*A)}if(r.background){let t=w.indexOf("bg");t>=0&&k.push(1-(1+t)*V*A)}if(e.useProgram(d.p),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.enable(e.DEPTH_TEST),e.depthMask(!1),e.depthFunc(e.EQUAL),e.uniformMatrix4fv(d.u.u_matrix,!1,L),e.uniform3f(d.u.u_cam,(I[0]-T)*l,(I[1]-b)*l,I[2]),e.uniform1f(d.u.u_time,G),te(e,d.u,U,I[2]),e.bindVertexArray(P),a.getTerrain?.())e.uniform1f(d.u.u_z,-.4),e.depthFunc(e.LEQUAL),e.depthRange(0,1-(w.length+2)*V*A),e.drawArrays(e.TRIANGLE_STRIP,0,4);else{e.uniform1f(d.u.u_z,0);for(let t of k)e.depthRange(t,t),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.depthFunc(e.LEQUAL),Y&&a.triggerRepaint()}};return{layer:W,state:_,setNight(c){U=C(r.city,{night:c}),a.triggerRepaint()},setDetail(c){K=c},live(){M=Math.max(M,performance.now()+60)}}}export{se as createWater};
