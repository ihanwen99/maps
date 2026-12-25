import{b as I,c as $,d as J}from"./chunk.6JFJCYU4.js";var oe=40075016686e-3,ae=`#version 300 es
precision highp float;
uniform mat4 u_matrix;
layout(location=0) in vec2 a_m;
out vec2 v_m;
void main() { v_m = a_m; gl_Position = u_matrix * vec4(a_m, 0.0, 1.0); }`,ne=`#version 300 es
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
}`;function ie(r,n,g){let v=(c,f)=>{let u=r.createShader(c);if(r.shaderSource(u,f),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS))throw new Error("水面的着色器编译不过："+r.getShaderInfoLog(u));return u},a=r.createProgram();if(r.attachShader(a,v(r.VERTEX_SHADER,n)),r.attachShader(a,v(r.FRAGMENT_SHADER,g)),r.linkProgram(a),!r.getProgramParameter(a,r.LINK_STATUS))throw new Error("水面的着色器链接不过："+r.getProgramInfoLog(a));let p={},l=r.getProgramParameter(a,r.ACTIVE_UNIFORMS);for(let c=0;c<l;c++){let f=r.getActiveUniform(a,c);p[f.name]=r.getUniformLocation(a,f.name)}return{p:a,u:p}}function se(r){let{map:n}=r,[g,v,a,p]=r.bounds,l=.6,c=s=>(s+180)/360,f=s=>{let h=s*Math.PI/180;return(1-Math.log(Math.tan(h)+1/Math.cos(h))/Math.PI)/2},u=(v+p)/2,d=oe*Math.cos(u*Math.PI/180),R=c((g+a)/2),P=f(u),U=(c(g-l)-R)*d,N=(c(a+l)-R)*d,k=(f(p+l)-P)*d,D=(f(v-l)-P)*d,e=null,i=null,_=null,w=null,B=I(r.city,{night:!!r.night}),O=!1,q=0,z=0,E=0,C=1,L={},G=()=>{E=performance.now()+1e3};n.on("move",G);let x=new Float32Array(16),H={id:r.id||"cm-water",type:"custom",renderingMode:"2d",onAdd(s,h){e=h,i=ie(e,ae,ne),_=e.createVertexArray(),e.bindVertexArray(_),w=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,w),e.bufferData(e.ARRAY_BUFFER,new Float32Array([U,k,N,k,U,D,N,D]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){O=!0,n.off("move",G),_&&(e.deleteVertexArray(_),e.deleteBuffer(w)),i&&(e.deleteProgram(i.p),i=null)},render(s,h){if(O||!i)return;let A=performance.now(),W=A<E&&C>0;W&&(q+=Math.min(.05,(A-(z||A))/1e3)),z=A;let o=h.modelViewProjectionMatrix,m=512*2**n.getZoom(),Y=m/d;for(let t=0;t<4;t++)x[t]=o[t]*Y,x[4+t]=o[4+t]*Y,x[8+t]=o[8+t],x[12+t]=o[t]*m*R+o[4+t]*m*P+o[12+t];let Q=[[o[0]*m,o[4]*m,o[8]],[o[1]*m,o[5]*m,o[9]],[o[3]*m,o[7]*m,o[11]]],ee=[-o[12],-o[13],-o[15]],j=t=>t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0]),te=j(Q)||1,S=[0,1,2].map(t=>j(Q.map((b,re)=>{let Z=b.slice();return Z[t]=ee[re],Z}))/te),M=n.getLayersOrder?n.getLayersOrder():[],K=M.indexOf(H.id),T=1/65536,X=e.getParameter(e.DEPTH_RANGE)[0],F=(1-X)/((K+1)*T),y=Math.round(F);if(K<0||y<1||Math.abs(F-y)>.02){L.skip=[X,F];return}L.skip=null,L.NS=y;let V=[];for(let t of r.fills||[]){let b=M.indexOf(t);b>=0&&n.getLayoutProperty(t,"visibility")!=="none"&&V.push(1-((1+b)*y+1)*T)}if(r.background){let t=M.indexOf("bg");t>=0&&V.push(1-(1+t)*y*T)}e.useProgram(i.p),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.enable(e.DEPTH_TEST),e.depthMask(!1),e.depthFunc(e.EQUAL),e.uniformMatrix4fv(i.u.u_matrix,!1,x),e.uniform3f(i.u.u_cam,(S[0]-R)*d,(S[1]-P)*d,S[2]),e.uniform1f(i.u.u_time,q),J(e,i.u,B,S[2]),e.bindVertexArray(_);for(let t of V)e.depthRange(t,t),e.drawArrays(e.TRIANGLE_STRIP,0,4);e.bindVertexArray(null),e.depthFunc(e.LEQUAL),W&&n.triggerRepaint()}};return{layer:H,state:L,setNight(s){B=I(r.city,{night:s}),n.triggerRepaint()},setDetail(s){C=s},live(){E=Math.max(E,performance.now()+60)}}}export{se as createWater};
