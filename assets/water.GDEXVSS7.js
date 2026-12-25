import{b as U,c as $,d as J}from"./chunk.6JFJCYU4.js";var oe=40075016686e-3,ne=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_z;
layout(location=0) in vec2 a_m;
out vec2 v_m;
void main() { v_m = a_m; gl_Position = u_matrix * vec4(a_m, u_z, 1.0); }`,ae=`#version 300 es
precision highp float;
in vec2 v_m;
uniform vec3 u_cam; uniform float u_time;
out vec4 o;
${$}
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
  vec3 deep = u_night > .5 ? vec3(.02, .05, .09) : vec3(.20, .33, .42);
  vec3 col = mix(deep, cmSky(R), clamp(fres * 1.05 + .16, 0., 1.));
  // 碎光：太阳反射方向附近，一粒粒的亮点。再加一片柔和的亮带。
  float sun = max(dot(R, u_sun), 0.);
  col += u_sunCol * (pow(sun, 260.) * 5. * (a1 + a2) + pow(sun, 22.) * .22) * (u_night > .5 ? 0. : 1.);
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`;function ie(r,i,R){let p=(c,f)=>{let u=r.createShader(c);if(r.shaderSource(u,f),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS))throw new Error("水面的着色器编译不过："+r.getShaderInfoLog(u));return u},n=r.createProgram();if(r.attachShader(n,p(r.VERTEX_SHADER,i)),r.attachShader(n,p(r.FRAGMENT_SHADER,R)),r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS))throw new Error("水面的着色器链接不过："+r.getProgramInfoLog(n));let _={},l=r.getProgramParameter(n,r.ACTIVE_UNIFORMS);for(let c=0;c<l;c++){let f=r.getActiveUniform(n,c);_[f.name]=r.getUniformLocation(n,f.name)}return{p:n,u:_}}function me(r){let{map:i}=r,[R,p,n,_]=r.bounds,l=.6,c=m=>(m+180)/360,f=m=>{let h=m*Math.PI/180;return(1-Math.log(Math.tan(h)+1/Math.cos(h))/Math.PI)/2},u=(p+_)/2,d=oe*Math.cos(u*Math.PI/180),y=c((R+n)/2),P=f(u),V=(c(R-l)-y)*d,N=(c(n+l)-y)*d,z=(f(_+l)-P)*d,k=(f(p-l)-P)*d,e=null,a=null,x=null,M=null,D=U(r.city,{night:!!r.night}),B=!1,O=0,q=0,L=0,C=1,A={},G=()=>{L=performance.now()+1e3};i.on("move",G);let g=new Float32Array(16),H={id:r.id||"cm-water",type:"custom",renderingMode:"2d",onAdd(m,h){e=h,a=ie(e,ne,ae),x=e.createVertexArray(),e.bindVertexArray(x),M=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferData(e.ARRAY_BUFFER,new Float32Array([V,z,N,z,V,k,N,k]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){B=!0,i.off("move",G),x&&(e.deleteVertexArray(x),e.deleteBuffer(M)),a&&(e.deleteProgram(a.p),a=null)},render(m,h){if(B||!a)return;let E=performance.now(),Q=E<L&&C>0;Q&&(O+=Math.min(.05,(E-(q||E))/1e3)),q=E;let o=h.modelViewProjectionMatrix,s=512*2**i.getZoom(),W=s/d;for(let t=0;t<4;t++)g[t]=o[t]*W,g[4+t]=o[4+t]*W,g[8+t]=o[8+t],g[12+t]=o[t]*s*y+o[4+t]*s*P+o[12+t];let Y=[[o[0]*s,o[4]*s,o[8]],[o[1]*s,o[5]*s,o[9]],[o[3]*s,o[7]*s,o[11]]],ee=[-o[12],-o[13],-o[15]],j=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),te=j(Y)||1,S=[0,1,2].map(t=>j(Y.map((b,re)=>{let Z=b.slice();return Z[t]=ee[re],Z}))/te),T=i.getLayersOrder?i.getLayersOrder():[],K=T.indexOf(H.id),w=1/65536,X=e.getParameter(e.DEPTH_RANGE)[0],F=(1-X)/((K+1)*w),v=Math.round(F);if(K<0||v<1||Math.abs(F-v)>.02){A.skip=[X,F];return}A.skip=null,A.NS=v;let I=[];for(let t of r.fills||[]){let b=T.indexOf(t);b>=0&&i.getLayoutProperty(t,"visibility")!=="none"&&I.push(1-((1+b)*v+1)*w)}if(r.background){let t=T.indexOf("bg");t>=0&&I.push(1-(1+t)*v*w)}if(e.useProgram(a.p),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.enable(e.DEPTH_TEST),e.depthMask(!1),e.depthFunc(e.EQUAL),e.uniformMatrix4fv(a.u.u_matrix,!1,g),e.uniform3f(a.u.u_cam,(S[0]-y)*d,(S[1]-P)*d,S[2]),e.uniform1f(a.u.u_time,O),J(e,a.u,D,S[2]),e.bindVertexArray(x),i.getTerrain?.())e.uniform1f(a.u.u_z,-.4),e.depthFunc(e.LEQUAL),e.depthRange(0,1-(T.length+2)*v*w),e.drawArrays(e.TRIANGLE_STRIP,0,4);else{e.uniform1f(a.u.u_z,0);for(let t of I)e.depthRange(t,t),e.drawArrays(e.TRIANGLE_STRIP,0,4)}e.bindVertexArray(null),e.depthFunc(e.LEQUAL),Q&&i.triggerRepaint()}};return{layer:H,state:A,setNight(m){D=U(r.city,{night:m}),i.triggerRepaint()},setDetail(m){C=m},live(){L=Math.max(L,performance.now()+60)}}}export{me as createWater};
