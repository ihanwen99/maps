import{e as xe}from"./chunk.N6DQUFQP.js";var qe={sunAzimuth:225,sunElevation:40,sunColor:[1,.97,.9],sunStrength:.44,ambientLow:[.7,.71,.74],ambientHigh:[.78,.79,.82],skyTop:[.44,.65,.89],skyHorizon:[.93,.95,.97],fog:[.91,.94,.97],fogScale:10,fogMin:9e3},Oe={sunColor:[.55,.62,.85],sunStrength:.12,ambientLow:[.14,.16,.24],ambientHigh:[.2,.23,.33],skyTop:[.02,.04,.1],skyHorizon:[.08,.12,.2],fog:[.05,.07,.12]};function Ve(s,x){let p=s*Math.PI/180,D=x*Math.PI/180;return[Math.sin(p)*Math.cos(D),-Math.cos(p)*Math.cos(D),Math.sin(D)]}function de(s,{night:x=!1}={}){let p={...qe,...s&&s.light||{},...x?Oe:{}};return p.night=!!x,p.sun=Ve(p.sunAzimuth,p.sunElevation),p}var Ye=(s,x)=>Math.max(s.fogMin,x*s.fogScale);var Ae=`
uniform vec3 u_sun; uniform vec3 u_sunCol; uniform vec3 u_ambLo; uniform vec3 u_ambHi;
uniform vec3 u_skyTop; uniform vec3 u_skyHor; uniform vec3 u_fog; uniform float u_fogDist; uniform float u_night;
// 沿 dir 方向看到的天空（dir.z 朝上）。地平线偏白，往上变蓝。朝下的方向给地平线的颜色，调用的人自己决定映什么。
vec3 cmSky(vec3 dir) { return mix(u_skyHor, u_skyTop, pow(clamp(dir.z, 0., 1.), .55)); }
// 一个面受到的漫射光（还没乘固有色）：朝上的多拿一点天光，朝太阳的加上阳光
vec3 cmLight(vec3 n) { return mix(u_ambLo, u_ambHi, n.z * .5 + .5) + u_sunCol * max(dot(n, u_sun), 0.); }
// 雾：dist 是到相机的距离，米
float cmFogAmount(float dist) { return (1. - exp(-pow(dist / u_fogDist, 2.))) * .92; }
vec3 cmFog(vec3 col, float dist) { return mix(col, u_fog, cmFogAmount(dist)); }
// 色调映射：亮部压一个软肩（白墙朝阳不过曝），暗部稍微压实（背阴面不发灰）
vec3 cmTone(vec3 c) {
  c = max(c, 0.);
  vec3 hi = .82 + (c - .82) / (1. + (c - .82) * 2.2);
  c = mix(c, hi, step(.82, c));
  return c * c * (3. - 2. * c) * .18 + c * .82;
}
`;function ze(s,x,p,D){let h=(U,A,E=1)=>{x[U]&&s.uniform3f(x[U],A[0]*E,A[1]*E,A[2]*E)};h("u_sun",p.sun),h("u_sunCol",p.sunColor,p.sunStrength),h("u_ambLo",p.ambientLow),h("u_ambHi",p.ambientHigh),h("u_skyTop",p.skyTop),h("u_skyHor",p.skyHorizon),h("u_fog",p.fog),x.u_fogDist&&s.uniform1f(x.u_fogDist,Ye(p,D)),x.u_night&&s.uniform1f(x.u_night,p.night?1:0)}var Fe=40075016686e-3,Ue=28,Ke=12,Me=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit;
layout(location=0) in vec2 a_corner;
layout(location=1) in vec4 a_ab;
layout(location=2) in vec2 a_lt;
layout(location=3) in vec2 a_u;
layout(location=4) in vec2 a_d;
layout(location=5) in vec2 a_km;
layout(location=6) in float a_bldg;
layout(location=7) in vec2 a_fs;
layout(location=8) in vec4 a_col;
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
void main() {
  v_col = a_col; v_lo = a_lt.x * 0.1; v_tuv = vec2(0.0);
  vec2 e = a_ab.zw - a_ab.xy, p = a_ab.xy + e * a_corner.x;
  float z = mix(a_lt.x, a_lt.y, a_corner.y) * 0.1, len = length(e) * u_unit;
  v_p = vec3(p * u_unit, z);
  v_uv = vec2(mix(a_u.x, a_u.y, a_corner.x) / 64.0, z); v_top = a_lt.y * 0.1;
  v_dist = vec2(min(25.5, a_d.x * 0.1 + a_corner.x * len), min(25.5, a_d.y * 0.1 + (1.0 - a_corner.x) * len));
  float gf = floor(a_km.y / 16.0);
  v_n = vec3(normalize(vec2(e.y, -e.x) + vec2(1e-6, 0.0)), 0.0);
  // 两块的墙叠在同一个平面上时（数据里共用边没对齐），让高的那块往里缩几厘米，矮的在前面，不会互相抢出雪花点
  p -= v_n.xy * (a_lt.y * 0.00002 / u_unit);
  v_par = vec4(a_km.x, a_km.y - gf * 16.0, gf, a_fs.y / 255.0);
  v_floorH = a_fs.x * 0.02; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(p, z, 1.0);
}`,Ne=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit; uniform vec3 u_uv;
layout(location=0) in vec2 a_pos;
layout(location=1) in float a_z;
layout(location=2) in float a_bldg;
layout(location=3) in vec2 a_ms;
layout(location=4) in float a_rc;
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
void main() {
  v_lo = 0.0; v_tuv = (a_pos - u_uv.xy) / u_uv.z; // 屋顶在照片切片里的位置
  float has = step(128.0, a_ms.x), mat = a_ms.x - has * 128.0;
  v_col = vec4(floor(a_rc / 2048.0) / 31.0, mod(floor(a_rc / 32.0), 64.0) / 63.0, mod(a_rc, 32.0) / 31.0, has); // 这块屋顶在航拍里的平均色
  float z = a_z * 0.1;
  v_p = vec3(a_pos * u_unit, z); v_uv = vec2(0.0, z); v_top = z; v_dist = vec2(0.0);
  v_n = vec3(0.0, 0.0, 1.0); v_par = vec4(1.0, mat, 0.0, a_ms.y / 255.0); v_floorH = 3.0; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(a_pos, z, 1.0);
}`,De=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex;
out vec4 o;
${Ae}
// 材料表，顺序和 mesh-worker.js 的 MATS 一致：砖、玻璃、石材、褐石、铸铁、混凝土、金属板、陶砖。
// 每种三个颜色，每栋楼按自己的随机数挑一个再微调。切片里给了这栋楼自己的墙色（wc）就用它的。
const vec3 WALL_A[8] = vec3[8](vec3(.663,.392,.306), vec3(.561,.663,.737), vec3(.851,.816,.749), vec3(.545,.380,.322), vec3(.855,.843,.808), vec3(.741,.722,.682), vec3(.62,.64,.66), vec3(.902,.878,.831));
const vec3 WALL_B[8] = vec3[8](vec3(.788,.682,.549), vec3(.553,.659,.627), vec3(.812,.776,.706), vec3(.60,.43,.36), vec3(.80,.79,.76), vec3(.70,.69,.66), vec3(.50,.52,.55), vec3(.86,.80,.70));
const vec3 WALL_C[8] = vec3[8](vec3(.902,.878,.831), vec3(.718,.761,.788), vec3(.886,.855,.796), vec3(.50,.36,.31), vec3(.88,.87,.84), vec3(.78,.76,.72), vec3(.72,.74,.76), vec3(.92,.90,.86));
// 一个开间里窗户占的范围：左、右、下、上（占开间宽和层高的比例）
const vec4 WIN[8] = vec4[8](vec4(.30,.70,.24,.80), vec4(.03,.97,.02,.74), vec4(.30,.70,.20,.80), vec4(.30,.70,.18,.82), vec4(.14,.86,.10,.88), vec4(.06,.94,.36,.78), vec4(.04,.96,.30,.80), vec4(.28,.72,.20,.80));
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// 周期方波在一个像素宽度里的平均值：远了自动抹平，不闪、没有摩尔纹
float pulse(float x, float a, float b, float w) {
  float x0 = x - .5 * w, x1 = x + .5 * w;
  float i0 = floor(x0) * (b - a) + clamp(fract(x0), a, b) - a;
  float i1 = floor(x1) * (b - a) + clamp(fract(x1), a, b) - a;
  return (i1 - i0) / max(w, 1e-5);
}
float box(float x, float lo, float hi, float w) { return clamp((x - lo) / w + .5, 0., 1.) * clamp((hi - x) / w + .5, 0., 1.); }
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float kind = v_par.x, seed = v_par.w; int mat = int(v_par.y + .5); float gf = v_par.z;
  vec3 N = v_n, Vd = normalize(u_cam - v_p);
  float d = length(u_cam - v_p);
  float far = smoothstep(1500., 8000., d);                     // 远处：明暗差、窗和墙的差都收掉，楼融成柔和的体块
  vec3 light = mix(cmLight(N), mix(u_ambHi, vec3(.95), .6), far * .75);
  float pickc = fract(seed * 13.7);
  vec3 wall = seed < .34 ? WALL_A[mat] : seed < .68 ? WALL_B[mat] : WALL_C[mat];
  if (mat == 1 && pickc > .88) wall = vec3(.431,.353,.282);    // 少数古铜色玻璃
  if (mat == 1 && pickc < .25) wall = vec3(.596,.639,.667);    // 中性灰玻璃
  wall *= .95 + .10 * pickc;
  if (v_col.a > .5 && kind != 1.) wall = v_col.rgb;            // 这栋楼自己量出来的墙色
  vec3 col;
  if (kind == 1.) {
    if (u_hasTex > .5) {
      // 屋顶直接取航拍照片：照片里已经有那一刻的光和影子，不再乘光照
      col = texture(u_roofTex, v_tuv).rgb;
      if (u_night > .5) col *= vec3(.20,.22,.30);
    } else if (v_col.a > .5) {
      // 照片还没到、或者远得不值得取照片：用这块屋顶在航拍里的平均色
      col = v_col.rgb;
      if (u_night > .5) col *= vec3(.20,.22,.30);
    } else {
      // 没有照片时：平的浅色，加一点柔和的斑驳
      float rs = fract(seed * 3.7);
      vec3 roof = rs < .45 ? vec3(.788,.780,.761) : rs < .8 ? vec3(.659,.651,.635) : vec3(.855,.855,.855);
      float fw = max(fwidth(v_p.x), fwidth(v_p.y));
      vec2 q = v_p.xy / 6. + seed * 50., qi = floor(q), qf = fract(q); qf = qf * qf * (3. - 2. * qf);
      float n = mix(mix(hash(qi), hash(qi + vec2(1., 0.)), qf.x), mix(hash(qi + vec2(0., 1.)), hash(qi + vec2(1., 1.)), qf.x), qf.y);
      roof *= 1. + (n - .5) * .07 * (1. - smoothstep(.8, 4., fw));
      roof = mix(roof, mix(roof, wall, .5), far);              // 远处屋顶和墙的颜色靠近，不出黑白条
      col = roof * light;
    }
  } else {
    float z = v_uv.y, fh = v_floorH, gfH = gf > .5 ? max(fh * 1.3, 4.3) : fh;
    vec2 c = vec2(v_uv.x, (z - gfH) / fh);
    vec2 w = max(fwidth(c), vec2(1e-4));
    float wz = max(fwidth(z), 1e-3);
    vec4 W = WIN[mat];
    float near = (1. - smoothstep(.12, .5, max(w.x, w.y))) * u_detail;   // 近处才画的细节：窗框、每扇窗的差别
    float win = 0., frame = 0.;
    vec2 cell = floor(c);
    if (kind == 0.) {
      float upper = clamp(c.y / w.y + .5, 0., 1.);                                // 底层以上
      float cellTop = gfH + (cell.y + W.w) * fh;
      float fits = mix(1., step(cellTop, v_top - .35), near) * smoothstep(.5, 1.0, v_top - z); // 顶上留女儿墙，不画半截窗
      float ends = smoothstep(.25, .55, min(v_dist.x, v_dist.y)) * smoothstep(1.3, 2.0, v_dist.x + v_dist.y); // 墙角留墙垛，太窄的墙不开窗
      float m = upper * fits * ends;
      win = pulse(c.x, W.x, W.y, w.x) * pulse(c.y, W.z, W.w, w.y) * m;
      float fx = .07 / max(1., 3.2 * (W.y - W.x)), fy = .05;
      frame = (pulse(c.x, W.x - fx, W.y + fx, w.x) * pulse(c.y, W.z - fy, W.w + fy * .6, w.y) * m - win) * near;
      // 底层
      if (z < gfH + wz) {
        float g = 1. - upper;
        if (gf == 1.) {        // 店面：大玻璃，上面一条招牌或雨篷
          float sw = pulse(c.x, .07, .93, w.x) * box(z, .45, gfH - 1.0, wz) * ends;
          win = mix(win, sw, g);
          float sign = box(z, gfH - .95, gfH - .30, wz) * ends * g;
          float hs = hash(vec2(cell.x, seed * 91.));
          vec3 awn = hs < .25 ? vec3(.10,.24,.16) : hs < .5 ? vec3(.45,.10,.10) : hs < .7 ? vec3(.10,.14,.28) : hs < .85 ? vec3(.12,.12,.13) : vec3(.62,.54,.40);
          wall = mix(wall, mix(wall * .55, awn, near), sign);
        } else if (gf == 2.) { // 大堂：通高玻璃，上面一条金属檐
          float lw = pulse(c.x, .05, .95, w.x) * box(z, .15, gfH - .7, wz) * ends;
          win = mix(win, lw, g);
          wall = mix(wall, vec3(.30,.31,.33), box(z, gfH - .65, gfH - .2, wz) * g);
        } else {               // 普通：和楼上一样的窗，窗台高一点
          float pw = pulse(c.x, W.x, W.y, w.x) * box(z, 1.0, fh * W.w, wz) * ends;
          win = mix(win, pw, g);
        }
      }
      // 勒脚、檐口、女儿墙
      wall *= mix(.80, 1., smoothstep(.0, .6, z));
      float topD = v_top - z;
      if (mat != 1 && mat != 6) wall *= 1. + .10 * box(topD, .45, 1.0, wz) - .12 * box(topD, .0, .40, wz);
      if (mat == 2 || mat == 7) wall *= 1. - .05 * pulse(c.y, .94, 1., w.y) * upper; // 石材每层一道线
    } else if (kind == 2.) { wall *= .92; }                      // 山墙：不开窗
    else { wall = mix(wall, vec3(.60,.60,.61), .5) * .94; }      // 屋顶机房
    // ── 玻璃：有光泽的只有它。石材、砖只有明暗。
    float h = hash(cell + seed * 91.), h2 = hash(cell.yx + seed * 17.);
    // 每块玻璃的朝向差一点点：反光各不相同，镜头一动亮光跟着走
    vec3 T = vec3(-N.y, N.x, 0.);
    vec3 Ng = normalize(N + (T * (h - .5) * .07 + vec3(0., 0., 1.) * (h2 - .5) * .05) * near);
    vec3 R = reflect(-Vd, Ng);
    float up = clamp(z / 150., 0., 1.);
    // 反射里看到什么：仰角高于「对面楼的轮廓线」的是天，低于的是对面的楼和街。越高的楼层轮廓线越低。
    float skyline = mix(.38, -.15, up);
    vec3 city = mix(vec3(.34,.37,.41), vec3(.58,.62,.67), up) * (u_night > .5 ? .25 : 1.);
    vec3 refl = mix(city, cmSky(R), smoothstep(skyline - .12, skyline + .16, R.z));
    refl *= 1. + (h - .5) * .22 * near;                          // 每块玻璃亮度差一点
    float fres = .06 + .94 * pow(1. - max(dot(Ng, Vd), 0.), 5.);
    float k = clamp(fres * 1.1 + (mat == 1 ? .50 : .30), 0., .96);
    // 窗里：有的房间拉着帘子偏亮，有的是暗的
    vec3 inside = mix(vec3(.10,.12,.15), vec3(.50,.47,.41), mix(.28, h * h, near));
    vec3 glass = mix(inside, refl, k);
    if (mat == 1) glass = mix(glass, glass * wall * 1.6, .5);   // 幕墙的玻璃带着这栋楼自己的色调
    glass *= 1. - .30 * near * smoothstep(W.w - .16, W.w, fract(c.y)) * step(0., c.y);        // 窗洞上沿的阴影
    glass += u_sunCol * 2.6 * pow(max(dot(R, u_sun), 0.), 160.) * (1. - far);                   // 太阳在玻璃上的亮点
    // ── 墙：墙脚、退台根部压暗（按高度算，不做屏幕空间的遮蔽）
    float ao = mix(.74, 1., smoothstep(0., 14., z)) * mix(.86, 1., smoothstep(0., 5., z - v_lo + step(v_lo, .05) * 99.));
    vec3 wl = wall * light * mix(ao, 1., far);
    vec3 fr = (mat == 1 || mat == 6) ? vec3(.16,.17,.19) : (mat == 0 || mat == 3) ? wall * 1.25 + .08 : wall * .62;
    wl = mix(wl, fr * light, clamp(frame, 0., 1.));
    if (u_night > .5) {
      float lit = mix(.42, step(.58, h), near);
      glass = mix(vec3(.02,.03,.05), vec3(1.,.80,.50) * (.55 + .45 * h2), lit) + refl * .05;
    }
    col = mix(wl, glass, clamp(win, 0., 1.) * (1. - far * .45));
  }
  if (v_bldg == u_selected) col = mix(col, vec3(1.,.48,.10), .62);
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`,Se=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function J(s,x,p){let D=(E,b)=>{let z=s.createShader(E);if(s.shaderSource(z,b),s.compileShader(z),!s.getShaderParameter(z,s.COMPILE_STATUS))throw new Error("着色器编译不过："+s.getShaderInfoLog(z));return z},h=s.createProgram();if(s.attachShader(h,D(s.VERTEX_SHADER,x)),s.attachShader(h,D(s.FRAGMENT_SHADER,p)),s.linkProgram(h),!s.getProgramParameter(h,s.LINK_STATUS))throw new Error("着色器链接不过："+s.getProgramInfoLog(h));let U={},A=s.getProgramParameter(h,s.ACTIVE_UNIFORMS);for(let E=0;E<A;E++){let b=s.getActiveUniform(h,E);U[b.name]=s.getUniformLocation(h,b.name)}return{p:h,u:U}}function Je(s){let{map:x,cityId:p,sourceKey:D,source:h}=s,U=h.minzoom??12,A=h.maxzoom??15,E=h.bounds||s.bounds,b=new Map,z=(t,r,i)=>`${t}/${r}/${i}`,ee=matchMedia("(pointer: coarse)").matches,pe=(ee?110:260)*1048576,he=ee?15e5:32e5,e=null,te=null,oe=null,F=null,I=[],$=null,Ie=0,q=0,O=0,M=0,L=1,j=1,ye=!1,ae=null,C=null,B=!1,S=[],Q=0,V=new Map,P={tiles:0,tris:0,loading:0,mb:0},ge=de(s.city,{night:!1}),we=1,Y=s.roofSource||null,W=new Map,Ee=ee?36:110,re=0,K=0,Le=(t,r,i)=>{let l=z(t,r,i),o=W.get(l);return o||(o={z:t,x:r,y:i,state:"new",used:0},W.set(l,o)),o};async function Pe(t){t.state="loading",re++;try{let{data:r}=await xe(p,Y.key,t.z,t.x,t.y);if(B)return;if(!r){t.state="empty";return}let i=await createImageBitmap(new Blob([r]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(B)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,i),i.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",K++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{re--,B||x.triggerRepaint()}}function Te(t,r,i){let l=Le(t,r,i);if(l.used=M,l.state==="ready")return l;(l.state==="new"||l.state==="error"&&performance.now()>l.retryAt)&&re<3&&Pe(l);for(let o=t-1;o>=(Y.source.minzoom??0);o--){let f=W.get(z(o,r>>t-o,i>>t-o));if(f&&f.state==="ready")return f.used=M,f}return null}let ne=t=>(t+180)/360,ie=t=>{let r=t*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2},le=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,ce=ne(E[0]),fe=ne(E[2]),se=ie(E[3]),ue=ie(E[1]);async function Be(){if(!$){$=await import("./mesh-worker.HXRE4QZK.js");try{let t=(navigator.hardwareConcurrency||4)>4?2:1;for(let r=0;r<t;r++){let i=new Worker($.selfUrl,{type:"module"});i.onmessage=l=>{let o=V.get(l.data.id);o&&(V.delete(l.data.id),o(l.data))},i.onerror=()=>{I=I.filter(l=>l!==i);for(let[l,o]of V)V.delete(l),o({error:"Worker 起不来"})},I.push(i)}}catch{I=[]}}}function He(t,r){return I.length?new Promise(i=>{let l=++Ie;V.set(l,i),I[l%I.length].postMessage({id:l,bytes:t,opts:r},[t])}):Promise.resolve().then(()=>$.buildTile(new Uint8Array(t),r)||{empty:!0})}async function _e(t){t.state="loading",q++;try{await Be();let{data:r}=await xe(p,D,t.z,t.x,t.y);if(B)return;if(!r){t.state="empty";return}let i=le((t.y+.5)/2**t.z),l=Fe*Math.cos(i*Math.PI/180)/2**t.z,o=await He(r.slice(0),{layer:"buildings",unit:l/4096});if(B)return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=l/o.extent;let f=(v,_,n)=>v.forEach(([d,g,y,a])=>{e.enableVertexAttribArray(d),e.vertexAttribPointer(d,g,y,!1,_,a),e.vertexAttribDivisor(d,n)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,oe),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),f([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22]],Ue,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,Ue,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),f([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10]],Ke,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,O+=t.bytes,t.sel=ae!=null?ve(t,ae):-1,t.state="ready"}catch(r){t.state="error",t.retryAt=performance.now()+4e3,s.onError?.(r)}finally{q--,B||x.triggerRepaint()}}function ve(t,r){return t.ids||(t.ids=new Map,t.buildings.forEach((i,l)=>{i.id!=null&&t.ids.set(i.id,l)})),t.ids.get(r)??-1}function be(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),O-=t.bytes),t.wvao=null,t.state="gone"}let me=(t,r,i)=>{let l=z(t,r,i),o=b.get(l);return o||(o={z:t,x:r,y:i,state:"new",used:0},b.set(l,o)),o};function ke(t){let r=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],i=[-t[12],-t[13],-t[15]],l=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=l(r);return o?[0,1,2].map(f=>l(r.map((v,_)=>{let n=v.slice();return n[f]=i[_],n}))/o):[.5,.5,.1]}function We(t,r,i){let l=[],o=Fe*Math.cos(le(Math.min(1,Math.max(0,r[1])))*Math.PI/180),f=(n,d,g,y,a)=>{let c=0,u=0,m=0,w=0,R=0;for(let T=0;T<8;T++){let H=T&1?g:n,N=T&2?y:d,G=T&4?a:0,k=t[0]*H+t[4]*N+t[8]*G+t[12],X=t[1]*H+t[5]*N+t[9]*G+t[13],Z=t[3]*H+t[7]*N+t[11]*G+t[15];Z<=0&&R++,k<-Z&&c++,k>Z&&u++,X<-Z&&m++,X>Z&&w++}return R===8||c===8||u===8||m===8||w===8},v=(n,d,g)=>{let y=1/2**n,a=d*y,c=g*y,u=a+y,m=c+y;if(u<ce||a>fe||m<se||c>ue||f(a,c,u,m,600))return;let w=Math.max(a-r[0],0,r[0]-u),R=Math.max(c-r[1],0,r[1]-m),T=Math.hypot(w*o,R*o,r[2]),H=y*o/Math.max(T,1)*i;if(n<A&&H>760*L){for(let N=0;N<4;N++)v(n+1,d*2+(N&1),g*2+(N>>1));return}l.push({t:me(n,d,g),d:T})},_=2**U;for(let n=Math.floor(ce*_);n<=Math.floor(fe*_);n++)for(let d=Math.floor(se*_);d<=Math.floor(ue*_);d++)v(U,n,d);return l}function Ce(t,r,i){let l=1/2**r.z,o=l/r.extent,f=r.x*l,v=r.y*l;for(let _=0;_<4;_++)i[_]=t[_]*o,i[4+_]=t[4+_]*o,i[8+_]=t[8+_],i[12+_]=t[_]*f+t[4+_]*v+t[12+_];return i}let Ge=new Float32Array(16);function Re(t,r,i,l){let o=0;for(let f of["wall","roof"]){let v=te[f+(i?"Pick":"")];e.useProgram(v.p),l?.(v);for(let _=0;_<S.length;_++){let{t:n,clip:d}=S[_];if(e.uniformMatrix4fv(v.u.u_matrix,!1,Ce(t,n,Ge)),e.uniform1f(v.u.u_unit,n.unit),i)e.uniform1f(v.u.u_slot,_+1);else{let w=n.unit*n.extent*2**n.z;e.uniform3f(v.u.u_cam,(r[0]-n.x/2**n.z)*w,(r[1]-n.y/2**n.z)*w,r[2]),e.uniform1f(v.u.u_selected,n.sel??-1)}if(e.uniform4f(v.u.u_clip,d[0]*n.unit,d[1]*n.unit,d[2]*n.unit,d[3]*n.unit),f==="wall"){e.bindVertexArray(n.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n.nWalls),o+=n.nWalls*2;continue}if(e.bindVertexArray(n.rvao),o+=n.count/3,i||!Y||n.z<A-2){i||e.uniform1f(v.u.u_hasTex,0),e.drawElements(e.TRIANGLES,n.count,e.UNSIGNED_INT,0);continue}let g=Y.source.minzoom??0,y=Y.source.maxzoom??16,a=Math.max(g,Math.min(y,n.z+(n.z>=A?1:0))),c=a-n.z,u=c>0?2**c:1,m=n.extent/u;for(let w=0;w<u;w++)for(let R=0;R<u;R++){let T=Math.max(d[0],w*m),H=Math.max(d[1],R*m),N=Math.min(d[2],(w+1)*m),G=Math.min(d[3],(R+1)*m);if(u>1&&(N<=T||G<=H))continue;let k=c>0?Te(a,n.x*u+w,n.y*u+R):Te(a,n.x>>-c,n.y>>-c);if(k){let X=2**(n.z-k.z);e.uniform3f(v.u.u_uv,(k.x*X-n.x)*n.extent,(k.y*X-n.y)*n.extent,n.extent*X),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,k.tex),e.uniform1i(v.u.u_roofTex,0),e.uniform1f(v.u.u_hasTex,1)}else e.uniform1f(v.u.u_hasTex,0);u>1&&e.uniform4f(v.u.u_clip,T*n.unit,H*n.unit,N*n.unit,G*n.unit),e.drawElements(e.TRIANGLES,n.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function Xe(t,r,i){F||(F={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,F.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,F.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let l=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,F.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let v=x.getCanvas().clientWidth,_=x.getCanvas().clientHeight,n=t.x/v*2-1,d=1-t.y/_*2,g=new Array(16);for(let a=0;a<4;a++){let c=r[a*4],u=r[a*4+1],m=r[a*4+3];g[a*4]=v*(c-n*m),g[a*4+1]=_*(u-d*m),g[a*4+2]=r[a*4+2],g[a*4+3]=m}Re(g,i,!0);let y=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,y),e.bindFramebuffer(e.FRAMEBUFFER,l),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),y[2]>0&&S[y[2]-1]){let a=S[y[2]-1].t,c=a.buildings[y[0]+y[1]*256];if(c)return{tile:a,building:c}}return null}return{layer:{id:s.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,r){e=r,te={wall:J(e,Me,De),roof:J(e,Ne,De),wallPick:J(e,Me,Se),roofPick:J(e,Ne,Se)},oe=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,oe),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){B=!0;for(let t of b.values())be(t);b.clear();for(let t of W.values())t.tex&&e.deleteTexture(t.tex);W.clear(),I.forEach(t=>t.terminate()),I=[],F&&(e.deleteFramebuffer(F.f),e.deleteRenderbuffer(F.d),e.deleteTexture(F.c),F=null)},render(t,r){if(B||!te)return;M++;let i=r.modelViewProjectionMatrix,l=512*2**x.getZoom(),o=new Array(16);for(let a=0;a<4;a++)o[a]=i[a]*l,o[4+a]=i[4+a]*l,o[8+a]=i[8+a],o[12+a]=i[12+a];let f=ke(o),_=(x.getCanvas().clientHeight||800)/2/Math.tan((r.fov||.6435)/2),n=We(o,f,_);S=[],n.sort((a,c)=>a.d-c.d);let d=performance.now(),g=3-q;for(let{t:a}of n){if(a.used=M,(a.state==="new"||a.state==="error"&&d>a.retryAt)&&g>0&&(g--,_e(a)),a.state==="ready"){S.push({t:a,clip:[-1,-1,a.extent+1,a.extent+1]});continue}if(a.state!=="empty")for(let c=a.z-1;c>=U;c--){let u=a.z-c,m=b.get(z(c,a.x>>u,a.y>>u));if(!m||m.state!=="ready")continue;let w=m.extent/2**u,R=(a.x-(m.x<<u))*w,T=(a.y-(m.y<<u))*w;m.used=M,S.push({t:m,clip:[R,T,R+w,T+w]});break}}if(M===1||M%120===0){let a=2**U;for(let c=Math.floor(ce*a);c<=Math.floor(fe*a);c++)for(let u=Math.floor(se*a);u<=Math.floor(ue*a);u++){let m=me(U,c,u);m.keep=!0,m.state==="new"&&_e(m)}}if(S.length>250&&(S.length=250),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(s.cw?e.CW:e.CCW),C){let a=C;C=null;let c=null;try{c=Xe(a,o,f)}catch(u){s.onError?.(u)}a.done(c)}let y=f[2];if(Q=Re(o,f,!1,a=>{ze(e,a.u,ge,y),e.uniform1f(a.u.u_detail,we)}),e.bindTexture(e.TEXTURE_2D,null),K>Ee&&M%20===0){let a=[...W.values()].filter(c=>c.tex&&c.used<M-2).sort((c,u)=>c.used-u.used);for(let c of a){if(K<=Ee*.8)break;e.deleteTexture(c.tex),c.tex=null,W.delete(z(c.z,c.x,c.y)),K--}}if(e.disable(e.CULL_FACE),Q>he&&L<2.5?L*=1.12:Q<he*.6&&L>j&&(L=Math.max(j,L/1.06)),O>pe&&M%30===0){let a=[...b.values()].filter(c=>c.wvao&&!c.keep&&c.used<M-2).sort((c,u)=>c.used-u.used);for(let c of a){if(O<pe*.8)break;be(c),b.delete(z(c.z,c.x,c.y))}}P.want=n.length,P.f64=i instanceof Float64Array,P.tex=K,P.tiles=S.length,P.tris=Q,P.loading=q,P.mb=O/1048576,P.bias=L}},state:P,setNight(t){ye=t,ge=de(s.city,{night:ye}),x.triggerRepaint()},setDetail(t){we=t,j=t?1:1.45,L=Math.max(L,j),x.triggerRepaint()},pick(t){return new Promise(r=>{C={x:t.x,y:t.y,done:i=>{if(!i)return r(null);let l=i.tile,o=i.building,f=1/2**l.z;r({id:o.id,props:o.props,height:o.h,lngLat:[(l.x+o.cx/l.extent)*f*360-180,le((l.y+o.cy/l.extent)*f)],z:l.z})}},x.triggerRepaint(),setTimeout(()=>{C&&(C=null,r(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=A)return t.props;let r=2**A,i=me(A,Math.floor(ne(t.lngLat[0])*r),Math.floor(ie(t.lngLat[1])*r));i.state==="new"&&_e(i);for(let o=0;o<50&&(i.state==="loading"||i.state==="new");o++)await new Promise(f=>setTimeout(f,100));if(i.state!=="ready")return t.props;let l=ve(i,t.id);return l>=0?{...t.props,...i.buildings[l].props}:t.props},setSelected(t){ae=t;for(let r of b.values())r.state==="ready"&&(r.sel=t!=null?ve(r,t):-1);x.triggerRepaint()},busy:()=>q>0}}export{Je as createCity3D};
