import{a as J}from"./chunk.IEQDLCTB.js";import{a as g}from"./chunk.S2MY7SSB.js";import{j as ne,n as te}from"./chunk.XDJLK2EW.js";import"./chunk.NHPWXC67.js";var oe=1.6,ce=.85,j=44,ie=48,pe=[[[-1,0,0],[1,0,0],0,1,0],[[1,.3,1],[1,.3,-1],1,0,2],[[-1,.3,-1],[-1,.3,1],-1,0,2],[[1,.3,-1],[-1,.3,-1],0,-1,3],[[1,0,1],[1,.3,1],0,1,1],[[-1,.3,1],[-1,0,1],0,1,1],[[1,0,0],[1,0,1],-1,0,1],[[-1,0,1],[-1,0,0],1,0,1]],he=new Float32Array(pe.flatMap(([e,B,p,P,x])=>[[0,e],[0,B],[1,B],[0,e],[1,B],[1,e]].flatMap(([z,O])=>[z,...O,p,P,x]))),fe=24,me=48,ue=`#version 300 es
precision highp float;
layout(location=0) in vec4 a_v; layout(location=1) in vec3 a_n; layout(location=2) in vec4 a_p; layout(location=3) in vec4 a_q; layout(location=4) in vec4 a_P; layout(location=5) in vec4 a_Q;
#ifdef HILLS
layout(location=6) in vec2 a_g; layout(location=7) in vec2 a_G; uniform float u_flat; // 左边、右边脚下的地面多高。u_flat：地形关着，减掉地面的高
#endif
uniform mat4 u_m;
#ifndef DEPTH
out vec3 v_p; out vec3 v_n; out vec4 v_s; flat out ivec3 v_k; // v_s：离中线几米、里程、这一点比路面高多少、半宽。v_k：标记、车道数、哪一面
#endif
void main() {
  if (a_q.w < 0.) { gl_Position = vec4(0., 0., 2., 1.); return; }
  int k = int(a_q.w + .5); float rail = float(a_v.y < 0. ? k & 1 : (k >> 1) & 1); vec4 p = mix(a_p, a_P, a_v.x); vec2 n = mix(a_q.xy, a_Q.xy, a_v.x);
#ifdef HILLS
  vec2 g = mix(a_g, a_G, a_v.x); float low = p.z - mix(g.x, g.y, a_v.y * .5 + .5), h = a_v.w > .5 ? ${ce} * rail : a_v.w < -.5 ? -((k & 4) != 0 ? max(low + .8, .3) : clamp(low + .5, .3, SLAB)) : 0.; p.z -= u_flat * (g.x + g.y) * .5;
#else
  float h = a_v.w > .5 ? ${ce} * rail : a_v.w < -.5 ? ((k & 4) != 0 ? -p.z : -min(${oe}, p.z)) : 0.;
#endif
  vec3 c = vec3(p.xy + n * a_v.y * (p.w + a_v.z * rail), p.z + h); gl_Position = u_m * vec4(c, 1.);
#ifndef DEPTH
  v_p = c; v_n = vec3(normalize(a_q.xy + a_Q.xy) * a_n.x, a_n.y); v_s = vec4(a_v.y * p.w, mix(a_q.z, a_Q.z, a_v.x), h, p.w); v_k = ivec3(k & 15, k >> 4, int(a_n.z + .5));
#endif
}`,xe=`#version 300 es
precision highp float;
layout(location=0) in vec4 a_v; layout(location=2) in vec4 a_p; layout(location=3) in vec4 a_q; layout(location=4) in vec4 a_P; layout(location=5) in vec4 a_Q; layout(location=6) in vec2 a_g; layout(location=7) in vec2 a_G;
uniform mat4 u_m; uniform float u_flat; uniform vec3 u_cam; out vec3 v_p; out vec3 v_n; out vec4 v_s; out float v_a; flat out ivec3 v_k;
void main() {
  if (a_q.w < 0.) { gl_Position = vec4(0., 0., 2., 1.); return; } int k = int(a_q.w + .5); vec4 p = mix(a_p, a_P, a_v.x); vec2 n = mix(a_q.xy, a_Q.xy, a_v.x), g = mix(a_g, a_G, a_v.x);
  vec3 c = vec3(p.xy + n * a_v.y * p.w, mix(a_v.y < 0. ? g.x : g.y, 0., u_flat) + .06), d = u_cam - c; float far = length(d); gl_Position = u_m * vec4(c, 1.); vec4 q = u_m * vec4(c + d * min(.5, (1.1 + .006 * far) / far), 1.); gl_Position.z = q.z / q.w * gl_Position.w;
  v_p = c; v_n = vec3(0., 0., 1.); v_s = vec4(a_v.y * p.w, mix(a_q.z, a_Q.z, a_v.x), 0., p.w); v_k = ivec3(k & 11, k >> 4, 0); v_a = (k & 4) == 0 ? 1. : a_q.z < .01 ? a_v.x : 1. - a_v.x;
}`,le=`
uniform vec3 u_cam; uniform float u_back, u_lit; out vec4 o;
float h2(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
// 一格一格的线、单独一条线，在这个像素里各占几成：远了自己变淡，不闪
float pulse(float x, float a, float b, float w) { float p = x - .5 * w, q = x + .5 * w; return ((floor(q) - floor(p)) * (b - a) + clamp(fract(q), a, b) - clamp(fract(p), a, b)) / max(w, 1e-5); }
float line(float x, float c, float w, float px) { return max(0., min(x + px * .5, c + w * .5) - max(x - px * .5, c - w * .5)) / px; }
vec3 stone(float s, float h, float ps) { return vec3(.69, .68, .645) * (1. + (soft(vec2(s * .35, h * 1.4)) - .5) * .16) * (1. - .28 * pulse(s / 6., .0, .012, ps / 6.)); }
// 桥的外侧：上面一条混凝土板边，下面是钢梁，一道道竖的加劲肋。s 沿桥几米，h 比路面高多少
vec3 edge(float s, float h, float ps, vec3 steel) { float near = 1. - smoothstep(.06, .5, ps); return mix(steel * (.72 + .28 * smoothstep(-.42, -1.1, h)) * (1. - .22 * near * pulse(s / 2.1, 0., .07, ps / 2.1)) * (1. + .22 * smoothstep(-1.44, -1.5, h)), stone(s, h, ps), smoothstep(-.42, -.34, h)); }
const vec3 STEEL = vec3(.37, .405, .40);
#ifdef CONCRETE
// 加州的高架是混凝土箱梁：外侧一道护栏，板边底下往里收、暗一截，每隔几米一条模板缝
vec3 box(float s, float h, float ps) { return stone(s, h, ps) * (.97 - .30 * smoothstep(-.30, -.46, h)) * (1. - .16 * line(h, -.02, .07, max(fwidth(h), 1e-3))); }
#endif
// 高线公园的花草：矮灌木、发黄的长草、零星的花
vec3 garden(vec2 p, float near) {
  float a = soft(p * vec2(.16, .42)), b = soft(p * 1.3 + 31.), c = soft(p * 4.3);
  vec3 g = mix(vec3(.155, .215, .085), vec3(.37, .345, .185), smoothstep(.34, .72, a)) * (.66 + .62 * b) * (1. + (c - .5) * .5 * near);
  return mix(g, vec3(.43, .27, .36), .55 * smoothstep(.74, .84, soft(p * .7 + 9.)) * smoothstep(.4, .7, c));
}
void show(vec3 col, vec3 p) { col = cmFog(col, distance(p, u_cam)); o = u_back > 0. ? vec4(col * u_back, 1.) : vec4(cmTone(col) * cmCloud(p, u_cam), 1.); }`,_e=`#version 300 es
precision highp float;
${ne}${le}
in vec3 v_p; in vec3 v_n; in vec4 v_s; flat in ivec3 v_k;
#ifdef LAY
in float v_a;
#endif
void main() {
  float u = v_s.x, s = v_s.y, h = v_s.z, W = v_s.w, ps = max(fwidth(s), 1e-3), near = 1. - smoothstep(.06, .5, ps); vec3 N = normalize(v_n), alb; int part = v_k.z, k = v_k.x;
  if (part == 0 && v_k.y == 0) { // 高线公园（车道数记 0）：两边花草，中间一条慢慢弯的水泥条步道，草里露着旧铁轨
    float pu = max(fwidth(u), 1e-3), c = W * (.30 * sin(s / 31.) + .12 * sin(s / 11.3 + 2.)), r = -c * .8, half_ = 1.5 + .45 * sin(s / 47.), e = abs(u - c) - half_ - .5 * (soft(vec2(s * .8, u * 1.7)) - .5);
    alb = garden(vec2(s, u), near); alb = mix(alb, vec3(.36, .29, .24), .85 * min(1., line(u, r - .72, .10, pu) + line(u, r + .72, .10, pu)));
    alb = mix(vec3(.60, .585, .55) * (1. + (soft(vec2(s * .7, u * 3.)) - .5) * .12) * (1. - .30 * near * pulse(u / .31, 0., .09, pu / .31)), alb, smoothstep(-.12, .12 + pu, e));
  } else if (part == 0) {
    float pu = max(fwidth(u), 1e-3), n = float(v_k.y & 15), lw = min(3.65, (2. * W - .9) / n), a = -W + (2. * W - lw * n) * .38, b = a + lw * n, x = (u - a) / lw, q = fract(x) - .5, pale = 0.;
#ifdef CONCRETE
    pale = float(v_k.y >> 4) / 7.; // 水泥路面有多白，数据里按照片给的
#endif
    alb = mix(vec3(.425, .43, .438), vec3(.655, .645, .615), pale) * (1. + (soft(vec2(u * .9, s * .045)) - .5) * .17 + (soft(vec2(u, s) * 2.7) - .5) * .12 * near);
    if (u > a && u < b) { float t = (abs(q) - .25) * 8.; alb *= (1. - (.085 + .05 * pale) * exp(-t * t)) * (1. - .05 * exp(-q * q * 70.)) * (1. - .05 * pale); } // 车轮压的两道、中间滴的油
#ifdef LAY
    alb *= 1. - .16 * pale * near * pulse(s / 4.6, 0., .016, ps / 4.6); alb *= 1. + (h2(vec2(floor(s / 4.6), floor(x) + 7.)) - .5) * .07 * pale * near; // 地上的水泥路面一块块浇的，缝密一点，每块深浅差一点
#else
    alb *= 1. - .34 * pulse(s / 32., .4955, .5045, ps / 32.);                                                                     // 伸缩缝
#endif
    vec3 white = vec3(.84, .84, .82), gold = vec3(.84, .63, .16); float worn = .78 + .22 * soft(vec2(u * 3., s * .8));
    if (n > 1.5) { float c = clamp(floor(x + .5), 1., n - 1.); bool mid = (k & 8) != 0 && c == floor(n * .5 + .25); alb = mix(alb, mid ? gold : white, worn * (mid ? line(u, a + c * lw - .16, .13, pu) + line(u, a + c * lw + .16, .13, pu) : line(u, a + c * lw, .17, pu) * pulse(s / 12.2, 0., .25, ps / 12.2))); }
    if ((k & 1) != 0) alb = mix(alb, (k & 8) != 0 ? white : gold, worn * line(u, a - .08, .17, pu)); if ((k & 2) != 0) alb = mix(alb, white, worn * line(u, b + .08, .17, pu));
#ifndef LAY
    alb *= mix(1., .80, smoothstep(W - .7, W, abs(u)) * near);                                                                 // 护栏根上积的灰
#endif
  } else if (part == 3) alb = vec3(.30, .31, .32) * (1. - .35 * pulse(u / 2.4, .3, .7, max(fwidth(u), 1e-3) / 2.4));         // 底下一道道的梁
  else if (v_k.y == 0) alb = part == 1 ? vec3(.20, .21, .205) : edge(s, h, ps, vec3(.235, .26, .245)); // 黑栏杆，深色钢梁
  else alb = part == 1 ? stone(s, h, ps) : (k & 4) != 0 ? stone(s, h, ps) * (1. - .10 * pulse(h / 1.5, 0., .05, max(fwidth(h), 1e-3) / 1.5)) : 
#ifdef CONCRETE
    box(s, h, ps);
  if (part == 3) alb = vec3(.44, .43, .41) * (1. - .22 * pulse(s / 32., 0., .05, ps / 32.)) * (.93 + .14 * soft(vec2(u * .5, s * .08)));
#else
    edge(s, h, ps, STEEL);
#endif
  vec3 col = alb * (cmLight(N) + .02); if (part == 2) col = mix(col, alb * u_ambHi, .10);
  if (u_lit > 0. && part < 2) { float d = (fract(s / ${j}.) - .5) * ${j}.; col += alb * vec3(1., .74, .44) * u_lit * (.30 + .85 * exp(-d * d / 110.)); } // 路灯照亮一段一段
  show(col, v_p);
#ifdef LAY
  o.a = v_a * clamp((W - abs(u)) / max(fwidth(u), .6), 0., 1.);
#endif
}`,de=`#version 300 es
precision highp float;
layout(location=0) in vec3 a_p; layout(location=1) in vec4 a_n; layout(location=2) in vec2 a_t; uniform mat4 u_m; out vec3 v_p; out vec3 v_n; out vec2 v_t; flat out int v_c;
void main() { v_p = a_p; v_n = a_n.xyz; v_t = a_t; v_c = int(a_n.w * 127. + .5); gl_Position = u_m * vec4(a_p, 1.); }`,Ae=`#version 300 es
precision highp float;
${ne}${le}
in vec3 v_p; in vec3 v_n; in vec2 v_t; flat in int v_c;
void main() {
  vec3 N = normalize(v_n), alb; float px = max(fwidth(v_p.x), fwidth(v_p.y)), near = 1. - smoothstep(.06, .5, px), n = soft(v_p.xy * .11) * .6 + soft(v_p.xy * .9) * .4;
  if (N.z > .5) {
    alb = (v_c == 0 ? vec3(.50, .50, .49) : v_c == 1 ? vec3(.40, .37, .34) : vec3(.66, .645, .61)) * (1. + (n - .5) * .22 + (soft(v_p.xy * 3.1) - .5) * .14 * near);
    if (v_c == 3) alb = garden(v_p.xy, near); // 高线公园宽出步道那一条的地方
  } else if (N.z < -.5) alb = vec3(.30, .31, .32);
  else alb = v_c >= 2 ? stone(v_t.x, v_t.y, max(fwidth(v_t.x), 1e-3)) : edge(v_t.x, v_t.y, max(fwidth(v_t.x), 1e-3), v_c == 1 ? vec3(.33, .33, .31) : STEEL);
  vec3 col = alb * (cmLight(N) + .02); if (u_lit > 0. && v_c == 0 && N.z > .5) col += alb * vec3(1., .74, .44) * u_lit * .42; show(col, v_p);
}`,be=`#version 300 es
precision highp float;
layout(location=0) in vec4 a_v; layout(location=2) in vec4 a_p; layout(location=3) in vec4 a_q; layout(location=4) in vec4 a_P; layout(location=5) in vec4 a_Q; uniform mat4 u_m; out vec3 v_e;
#ifdef HILLS
layout(location=6) in vec2 a_g; layout(location=7) in vec2 a_G; uniform float u_flat; uniform vec3 u_cam;
#endif
void main() {
  if (a_q.w < 0.) { gl_Position = vec4(0., 0., 2., 1.); return; } vec4 p = mix(a_p, a_P, a_v.x); vec2 n = mix(a_q.xy, a_Q.xy, a_v.x);
#ifdef HILLS
  // 地形的网格比数据粗，差个几十厘米：往镜头这边让一点再比深浅，不被小坡埋掉
  vec2 g = mix(a_g, a_G, a_v.x); float up = p.z - (g.x + g.y) * .5, w = p.w + 2. + max(up, 0.) * .12; v_e = vec3(a_v.y * w, w, up);
  vec3 c = vec3(p.xy + n * a_v.y * w, mix(mix(g.x, g.y, a_v.y * w / (2. * p.w) + .5), 0., u_flat) + .1), d = u_cam - c; float far = length(d); gl_Position = u_m * vec4(c, 1.);
  vec4 q = u_m * vec4(c + d * min(.5, (1.1 + .006 * far) / far), 1.); gl_Position.z = q.z / q.w * gl_Position.w;
#else
  float w = p.w + 2. + p.z * .12; v_e = vec3(a_v.y * w, w, p.z); gl_Position = u_m * vec4(p.xy + n * a_v.y * w, .12, 1.);
#endif
}`,ye=`#version 300 es
precision mediump float; uniform float u_k; in vec3 v_e; out vec4 o;
void main() { float soft = 2.5 + v_e.z * .2, e = smoothstep(0., soft, v_e.y - abs(v_e.x)), k = u_k * e * smoothstep(1., 5., v_e.z) * mix(.56, .09, smoothstep(8., 30., v_e.z)); o = vec4(vec3(1.) - k * vec3(1., .96, .88), 1.); }`,Ee=`#version 300 es
precision highp float;
uniform mat4 u_m; uniform vec3 u_c[9]; uniform vec4 u_t; out vec2 v_uv;
#ifdef HILLS
uniform vec3 u_cam;
#endif
void main() { int i = gl_VertexID >> 1; float side = float(gl_VertexID & 1) * 2. - 1.; vec2 d = normalize(u_c[min(i + 1, 8)].xy - u_c[max(i - 1, 0)].xy); v_uv = vec2(float(i) / 8. * u_t.z, mix(u_t.x, u_t.y, side * .5 + .5)); vec3 c = vec3(u_c[i].xy + vec2(-d.y, d.x) * side * u_t.w, u_c[i].z + .1); gl_Position = u_m * vec4(c, 1.);
#ifdef HILLS
  vec3 e = u_cam - c; float far = length(e); vec4 q = u_m * vec4(c + e * min(.5, (1.1 + .006 * far) / far), 1.); gl_Position.z = q.z / q.w * gl_Position.w; // 同 LAY_V：地形网格粗，往镜头让一点
#else
  gl_Position.z -= gl_Position.w * 2e-6;
#endif
}`,we=`#version 300 es
precision mediump float; uniform sampler2D u_tex; uniform float u_a; in vec2 v_uv; out vec4 o;
void main() { vec2 t = texture(u_tex, v_uv).rg; o = vec4(mix(vec3(.094, .11, .133), vec3(.953, .961, .965), t.r), max(t.r, t.g * .55) * u_a); }`,Me=[1500,750,380,190],ae=44,re=64,Te=e=>e<15.5?9.5+(e-12)*.857:e<17?12.5+(e-15.5)*3:17+(e-17)*4.5;function Re(e,B){let p=document.createElement("canvas"),P=p.width=1024;p.height=re*B.length;let x=p.getContext("2d"),z=ae*.055;x.fillStyle="#000",x.fillRect(0,0,P,p.height),x.font=`600 ${ae}px -apple-system, "Helvetica Neue", Arial, sans-serif`,x.textBaseline="middle",x.lineJoin="round",x.lineWidth=7;let O=B.map((R,H)=>{let D=[],S=10;for(let r of R)D.push([r,S]),S+=x.measureText(r).width+z;let v=Math.min(1,(P-4)/(S+10));x.setTransform(v,0,0,1,0,(H+.5)*re),x.strokeStyle="#0f0";for(let[r,U]of D)x.strokeText(r,U,1);x.fillStyle="#ff0";for(let[r,U]of D)x.fillText(r,U,1);return x.setTransform(1,0,0,1,0,0),[(S+10)/ae,(S+10)*v/P]}),W=e.createTexture(),C=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),G=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL),V=e.getExtension("EXT_texture_filter_anisotropic");e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,W),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RG8,e.RG,e.UNSIGNED_BYTE,p),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(let R of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,R,e.CLAMP_TO_EDGE);return V&&e.texParameterf(e.TEXTURE_2D,V.TEXTURE_MAX_ANISOTROPY_EXT,8),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G),e.bindTexture(e.TEXTURE_2D,null),{tex:W,wide:O,rows:B.length}}function Pe(e){let B=e.rot*Math.PI/180,p=Math.cos(B),P=Math.sin(B),[x,z,O,W,C,G]=["h","x","y","z","w","f"].map(o=>g(e[o])),V=z.length,R=new Float32Array(V*8),H=[],D=[],S=[],v=[],r=e.g?new Float32Array(V*2):null,U=[],Q=r&&g(e.g),q=0,X=0,t=0,a=0,s=0,h=0;for(let o=0;o<x.length;o+=2){let l=x[o],m=x[o+1]&1?8:0,n=x[o+1]>1,c=[],A=0,N=0,k=0,b=0,w=0;for(let i=0;i<l;i++,t++)q+=z[t],X+=O[t],A+=W[t],N+=C[t],c.push([(q*p-X*P)/4,(q*P+X*p)/4,A/20,N/20]),r&&(r[t*2]=(b+=Q[t*2])/4,r[t*2+1]=(w+=Q[t*2+1])/4,n&&(c.at(-1)[2]=(r[t*2]+r[t*2+1])/2));v.push([t-l,l]);let M=i=>{let F=c[i+1][0]-c[i][0],u=c[i+1][1]-c[i][1],T=Math.hypot(F,u)||1;return[-u/T,F/T,T]};for(let i=0,F=(t-l)*8;i<l;i++,F+=8){let u=M(Math.max(0,i-1)),T=M(Math.min(l-2,i)),E=u[0]+T[0],I=u[1]+T[1],$=2/Math.max(1,E*E+I*I);if(i<l-1&&(s||(h=G[a++],s=G[a++]),s--),i&&(k+=u[2]),R.set([...c[i],E*$,I*$,k,i<l-1?(h&7)+m+16*(h>>3):-1],F),i<l-1)for(let Y=Math.ceil((k-j/2)/j)*j+j/2;Y<k+T[2];Y+=j){let ee=(Y-k)/T[2],K=c[i].map((Z,ve)=>Z+(c[i+1][ve]-Z)*ee),se=r?(r[F/4]+r[F/4+1])/2:0;if(!(!n&&K[2]-se<1))for(let Z of[1,-1])h&(Z>0?2:1)&&(Z>0||!n&&K[3]>5.4||!(h&2))&&(S.push(K[0]+T[0]*Z*(K[3]+.15),K[1]+T[1]*Z*(K[3]+.15),K[2]+8.6,0),U.push(se))}}for(let i=t-l;i<t-1;i+=ie){let F=Math.min(t-1,i+ie),u={a:i,b:F,lo:[1e9,1e9,0],hi:[-1e9,-1e9,0]};for(let I=i;I<=F;I++){let $=I*8;for(let Y=0;Y<3;Y++)u.lo[Y]=Math.min(u.lo[Y],R[$+Y]),u.hi[Y]=Math.max(u.hi[Y],R[$+Y])}let T=n?D:H,E=T.at(-1);if(E&&E.b===i-(i===t-l)&&F-E.a<ie*2&&Math.max(E.hi[0],u.hi[0])-Math.min(E.lo[0],u.lo[0])<700&&Math.max(E.hi[1],u.hi[1])-Math.min(E.lo[1],u.lo[1])<700){E.b=F;for(let I=0;I<3;I++)E.lo[I]=Math.min(E.lo[I],u.lo[I]),E.hi[I]=Math.max(E.hi[I],u.hi[I])}else T.push(u)}}let _=g(e.b||""),y=new Map,d=e.look==="concrete"?1.8:1.15;q=X=0;for(let o=0;o<_.length;o+=8){q+=_[o],X+=_[o+1];let l=(q*p-X*P)/2,m=(q*P+X*p)/2,n=_[o+2]/10,c=_[o+3]*Math.PI/180+B,A=Math.cos(c),N=Math.sin(c),k=`${Math.floor(l/1200)},${Math.floor(m/1200)}`,b=y.get(k);if(b||(y.set(k,b=[]),b.land=[]),r){let u=Math.min(_[o+5],_[o+7])/2+1.2;b.land.push(u,u,u)}let w=_[o+4]/5,M=_[o+6]/5,i=Math.min(w,M)-.8,F=Math.max(w,M)+.8;b.push(l+A*i,m+N*i,n-.6,l+A*F,m+N*F,n-.6,1.3,1.2,c+Math.PI/2,12);for(let[u,T]of[[w,_[o+5]/2],[M,_[o+7]/2]])b.push(l+A*u,m+N*u,T,l+A*u,m+N*u,n-1.1,d,d,c,12)}let L=g(e.n||""),f=[];for(let o=0;o<L.length;o+=4){let[l,m]=v[L[o+1]],n=R[(l+m-1)*8+6],c=Math.max(0,L[o+2]-200),A=Math.min(n,L[o+2]+200),N=[],k=[],b=l,w=5;for(let M=c;M<=A;M+=10){for(;b<l+m-2&&R[b*8+14]<M;)b++;let i=b*8,F=(M-R[i+6])/(R[i+14]-R[i+6]||1);for(let u=0;u<3;u++)N.push(R[i+u]+(R[i+8+u]-R[i+u])*F);r&&k.push((r[b*2]+r[b*2+1])/2),Math.abs(M-L[o+2])<6&&(w=R[i+3])}f.push({name:L[o],s:L[o+2]-c,L:(N.length/3-1)*10,half:w,gap:Me[L[o+3]],P:N,low:k})}return{v:R,total:V,chunks:H,laid:D,lamps:new Float32Array(S),cells:y,spots:f,land:r,lampLand:U}}function Le(e){let B=e.rot*Math.PI/180,p=Math.cos(B),P=Math.sin(B),[x,z,O,W,C]=["h","x","y","z","t"].map(t=>g(e.p[t])),G=[],V=[],R=0,H=0,D=0,S=0,v=[],r=(t,a,s,h,_,y,d,L,f)=>(v.push(t,a,s,h,_,y,d,L,f),v.length/9-1);for(let t=0;t<x.length;){let a=x[t++],s=Array.from({length:x[t++]},()=>x[t++]),h=x[t++],_=[],y=G.length,d={lo:[1e9,1e9,0],hi:[-1e9,-1e9,0]},L=0,f=0;for(let n=s.reduce((c,A)=>c+A,0);n--;D++){R+=z[D],H+=O[D],L+=W[D];let c=[(R*p-H*P)/4,(R*P+H*p)/4,L/20];_.push(c);for(let A=0;A<3;A++)d.lo[A]=Math.min(d.lo[A],c[A]),d.hi[A]=Math.max(d.hi[A],c[A])}let o=_.map(n=>r(n[0],n[1],n[2],0,0,1,a,0,0)),l=_.map(n=>r(n[0],n[1],Math.max(0,n[2]-oe),0,0,-1,a,0,0));for(let n=0;n<h;n++){f+=C[S++];let c=f+C[S++],A=f+C[S++];G.push(o[f],o[c],o[A],l[f],l[A],l[c])}for(let n=0,c=0;n<s.length;c+=s[n++]){let A=0;for(let b=0;b<s[n];b++){let w=_[c+b],M=_[c+(b+1)%s[n]];A+=w[0]*M[1]-M[0]*w[1]}let N=(A>0?1:-1)*(n?-1:1),k=0;for(let b=0;b<s[n];b++){let w=_[c+b],M=_[c+(b+1)%s[n]],i=Math.hypot(M[0]-w[0],M[1]-w[1])||1,F=(M[1]-w[1])/i*N,u=-(M[0]-w[0])/i*N;if(w[2]<.3&&M[2]<.3){k+=i;continue}let T=[[w,k,0],[M,k+i,0],[M,k+i,1],[w,k,1]].map(([E,I,$])=>{let Y=$?Math.min(oe,E[2]):0;return r(E[0],E[1],E[2]-Y,F,u,0,a,I,-Y)});G.push(T[0],T[1],T[2],T[0],T[2],T[3]),k+=i}}let m=V.at(-1);if(d.a=y,d.b=G.length,m&&Math.max(m.hi[0],d.hi[0])-Math.min(m.lo[0],d.lo[0])<900&&Math.max(m.hi[1],d.hi[1])-Math.min(m.lo[1],d.lo[1])<900){m.b=d.b;for(let n=0;n<3;n++)m.lo[n]=Math.min(m.lo[n],d.lo[n]),m.hi[n]=Math.max(m.hi[n],d.hi[n])}else V.push(d)}let U=v.length/9,Q=new ArrayBuffer(U*24),q=new Float32Array(Q),X=new Int8Array(Q);for(let t=0;t<U;t++){let a=t*9;q[t*6]=v[a],q[t*6+1]=v[a+1],q[t*6+2]=v[a+2];for(let s=0;s<3;s++)X[t*24+12+s]=Math.round(v[a+3+s]*127);X[t*24+15]=v[a+6],q[t*6+4]=v[a+7],q[t*6+5]=v[a+8]}return{buf:Q,idx:new Uint32Array(G),chunks:V,n:U}}function Ue(e,B){let p=Pe(B),P=!!p.land,x=(t,...a)=>t.replace(`
`,`
${[P&&`#define HILLS
#define SLAB ${(B.thick||oe).toFixed(2)}`,B.look==="concrete"&&"#define CONCRETE",...a].filter(Boolean).map(s=>`${s}
`).join("")}`),z=J(e,x(ue),x(_e)),O=J(e,x(ue,"#define DEPTH"),`#version 300 es
precision mediump float;
void main() {}`),W=J(e,x(be),ye),C=p.laid.length?J(e,xe,x(_e,"#define LAY")):null,G=P?e.createBuffer():null,V=e.createBuffer(),R=e.createBuffer(),H=e.createVertexArray();e.bindBuffer(e.ARRAY_BUFFER,V),e.bufferData(e.ARRAY_BUFFER,he,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferData(e.ARRAY_BUFFER,p.v,e.STATIC_DRAW),p.v=null,P&&(e.bindBuffer(e.ARRAY_BUFFER,G),e.bufferData(e.ARRAY_BUFFER,p.land,e.STATIC_DRAW),p.land=null),e.bindVertexArray(H),e.bindBuffer(e.ARRAY_BUFFER,V);for(let[t,a,s]of[[0,4,0],[1,3,16]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,a,e.FLOAT,!1,28,s);for(let t=2;t<(P?8:6);t++)e.enableVertexAttribArray(t),e.vertexAttribDivisor(t,1);e.bindVertexArray(null);let D=B.p?Le(B):null,S={points:p.total,chunks:p.chunks.length,drawn:0,plates:D?.n||0,names:0},v=null,r=null,U=0;if(D){v={...J(e,de,Ae),v:e.createVertexArray(),b:e.createBuffer(),i:e.createBuffer()},e.bindVertexArray(v.v),e.bindBuffer(e.ARRAY_BUFFER,v.b),e.bufferData(e.ARRAY_BUFFER,D.buf,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,v.i),e.bufferData(e.ELEMENT_ARRAY_BUFFER,D.idx,e.STATIC_DRAW);for(let[t,a,s,h,_]of[[0,3,e.FLOAT,!1,0],[1,4,e.BYTE,!0,12],[2,2,e.FLOAT,!1,16]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,a,s,h,24,_);e.bindVertexArray(null),D.buf=D.idx=null}function Q(t,a,s,h=p.chunks){let _=[];for(let y of h){let d=Math.max(y.lo[0]-a[0],0,a[0]-y.hi[0]),L=Math.max(y.lo[1]-a[1],0,a[1]-y.hi[1]),f=Math.hypot(d,L,Math.max(0,a[2]-y.hi[2]));if(f>s)continue;let o=31;for(let n=0;n<8&&o;n++){let c=n&1?y.hi[0]+12:y.lo[0]-12,A=n&2?y.hi[1]+12:y.lo[1]-12,N=n&4?y.hi[2]+1:0,k=t[0]*c+t[4]*A+t[8]*N+t[12],b=t[1]*c+t[5]*A+t[9]*N+t[13],w=t[3]*c+t[7]*A+t[11]*N+t[15];o&=k<-w|(k>w)<<1|(b<-w)<<2|(b>w)<<3|(w<0)<<4}if(o)continue;let l=f<1100,m=_.at(-1);m&&m.b===y.a&&m.fine===l?m.b=y.b:_.push({a:y.a,b:y.b,fine:l})}return _}let q=(t,a)=>{for(let s of t){e.bindBuffer(e.ARRAY_BUFFER,R);for(let h=0;h<4;h++)e.vertexAttribPointer(2+h,4,e.FLOAT,!1,32,s.a*32+h*16);if(P){e.bindBuffer(e.ARRAY_BUFFER,G);for(let h=0;h<2;h++)e.vertexAttribPointer(6+h,2,e.FLOAT,!1,8,s.a*8+h*8)}e.drawArraysInstanced(e.TRIANGLES,0,a||(s.fine?me:fe),s.b-s.a)}},X=(t,a,s)=>{e.bindVertexArray(v.v);for(let h of Q(t,a,s,D.chunks))e.drawElements(e.TRIANGLES,h.b-h.a,e.UNSIGNED_INT,h.a*4)};return{state:S,lamps:p.lamps,cells:p.cells,lampLand:p.lampLand,setGround(t){U=t||!P?0:1},draw(t,a,s,h,_,y){if(C&&!_){let L=Q(t,a,3e4,p.laid);S.laid=L.reduce((f,o)=>f+o.b-o.a,0),L.length&&(e.bindVertexArray(H),e.useProgram(C.p),te(e,C.u,s,h),e.uniformMatrix4fv(C.u.u_m,!1,t),e.uniform3f(C.u.u_cam,a[0],a[1],a[2]),e.uniform1f(C.u.u_back,0),e.uniform1f(C.u.u_lit,y),e.uniform1f(C.u.u_flat,U),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.depthMask(!1),q(L,6),e.depthMask(!0),e.disable(e.BLEND))}let d=Q(t,a,_?9e3:3e4);S.drawn=d.reduce((L,f)=>L+f.b-f.a,0),e.bindVertexArray(H),!_&&d.length&&(e.useProgram(W.p),e.uniformMatrix4fv(W.u.u_m,!1,t),e.uniform1f(W.u.u_k,1-.55*s.night),P&&(e.uniform1f(W.u.u_flat,U),e.uniform3f(W.u.u_cam,a[0],a[1],a[2])),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ZERO,e.SRC_COLOR),e.depthMask(!1),q(d,6),e.depthMask(!0),e.disable(e.BLEND)),d.length&&(e.useProgram(z.p),te(e,z.u,s,h),e.uniformMatrix4fv(z.u.u_m,!1,t),e.uniform3f(z.u.u_cam,a[0],a[1],a[2]),e.uniform1f(z.u.u_back,_),e.uniform1f(z.u.u_lit,y),P&&e.uniform1f(z.u.u_flat,U),q(d,_?fe:0)),v&&!U&&(e.useProgram(v.p),te(e,v.u,s,h),e.uniformMatrix4fv(v.u.u_m,!1,t),e.uniform3f(v.u.u_cam,a[0],a[1],a[2]),e.uniform1f(v.u.u_back,_),e.uniform1f(v.u.u_lit,y),X(t,a,_?9e3:3e4)),e.bindVertexArray(null)},names(t,{z:a,mpp:s,w:h,h:_,cam:y}){if(S.names=0,!p.spots.length||a<14.5)return;if(P&&!U!=!p.sunk){p.sunk=!!U;for(let f of p.spots)f.low.forEach((o,l)=>{f.P[l*3+2]+=U?-o:o})}let d=(f,o,l)=>{let m=t[3]*f+t[7]*o+t[11]*l+t[15];return m>0&&[(t[0]*f+t[4]*o+t[8]*l+t[12])/m*h/2,(t[1]*f+t[5]*o+t[9]*l+t[13])/m*_/2]},L=new Float32Array(27);for(let f of p.spots){let o=Math.round(f.s/10)*3,[l,m,n]=[f.P[o],f.P[o+1],f.P[o+2]],c=d(l,m,n);if(!c||Math.abs(c[0])>h*.7||Math.abs(c[1])>_*.7)continue;let A=d(l+1,m,n),N=d(l,m+1,n),k=Math.max(Math.hypot(A[0]-c[0],A[1]-c[1]),Math.hypot(N[0]-c[0],N[1]-c[1])),b=Math.min(Te(a)*s,f.half*2.1),w=Math.min(1,(b*k-6.5)/2);if(w<=0||f.gap*k<300)continue;r||(r={...J(e,x(Ee),we),...Re(e,B.names)});let M=r.wide[f.name][0]*b;if(M>f.L-6)continue;let i=Math.min(f.L-3-M,Math.max(3,f.s-M/2)),F=E=>{let I=(i+M*E/8)/10,$=Math.min(f.P.length/3-2,Math.floor(I))*3,Y=I-$/3;return[0,1,2].map(ee=>f.P[$+ee]+(f.P[$+3+ee]-f.P[$+ee])*Y)},u=d(...F(0)),T=d(...F(8));if(!(!u||!T)){(Math.abs(T[0]-u[0])>.12*Math.abs(T[1]-u[1])||f.turn===void 0)&&(f.turn=T[0]<u[0]);for(let E=0;E<9;E++)L.set(F(f.turn?8-E:E),E*3);S.names++||(e.useProgram(r.p),e.bindVertexArray(null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r.tex),e.uniform1i(r.u.u_tex,0),e.uniformMatrix4fv(r.u.u_m,!1,t),r.u.u_cam&&e.uniform3f(r.u.u_cam,y[0],y[1],y[2]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1)),e.uniform3fv(r.u.u_c,L),e.uniform4f(r.u.u_t,f.name/r.rows,(f.name+1)/r.rows,r.wide[f.name][1],b*re/ae/2),e.uniform1f(r.u.u_a,w),e.drawArrays(e.TRIANGLE_STRIP,0,18)}}S.names&&(e.depthMask(!0),e.disable(e.BLEND),e.bindTexture(e.TEXTURE_2D,null))},depth(t,a){let s=Q(t,a,9e3);e.disable(e.CULL_FACE),s.length&&(e.bindVertexArray(H),e.useProgram(O.p),e.uniformMatrix4fv(O.u.u_m,!1,t),P&&e.uniform1f(O.u.u_flat,U),q(s,fe)),v&&!U&&(e.useProgram(v.p),e.uniformMatrix4fv(v.u.u_m,!1,t),X(t,a,9e3)),e.bindVertexArray(null),e.enable(e.CULL_FACE)},remove(){for(let t of[z,O,W,C,v,r])t&&e.deleteProgram(t.p);r&&e.deleteTexture(r.tex),v&&(e.deleteBuffer(v.b),e.deleteBuffer(v.i),e.deleteVertexArray(v.v)),e.deleteBuffer(V),e.deleteBuffer(R),G&&e.deleteBuffer(G),e.deleteVertexArray(H)}}}export{Ue as createRoads,Pe as unpack};
