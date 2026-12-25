import{e as pe}from"./chunk.N6DQUFQP.js";var Ke={sunAzimuth:225,sunElevation:40,sunColor:[1,.97,.9],sunStrength:.44,ambientLow:[.7,.71,.74],ambientHigh:[.78,.79,.82],skyTop:[.44,.65,.89],skyHorizon:[.93,.95,.97],fog:[.91,.94,.97],fogScale:14,fogMin:13e3},Ze={sunColor:[.55,.62,.85],sunStrength:.12,ambientLow:[.14,.16,.24],ambientHigh:[.2,.23,.33],skyTop:[.02,.04,.1],skyHorizon:[.08,.12,.2],fog:[.05,.07,.12]};function je(c,u){let h=c*Math.PI/180,M=u*Math.PI/180;return[Math.sin(h)*Math.cos(M),-Math.cos(h)*Math.cos(M),Math.sin(M)]}function de(c,{night:u=!1}={}){let h={...Ke,...c&&c.light||{},...u?Ze:{}};return h.night=!!u,h.sun=je(h.sunAzimuth,h.sunElevation),h}var $e=(c,u)=>Math.max(c.fogMin,u*c.fogScale);var Fe=`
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
`;function Ne(c,u,h,M){let y=(N,A,g=1)=>{u[N]&&c.uniform3f(u[N],A[0]*g,A[1]*g,A[2]*g)};y("u_sun",h.sun),y("u_sunCol",h.sunColor,h.sunStrength),y("u_ambLo",h.ambientLow),y("u_ambHi",h.ambientHigh),y("u_skyTop",h.skyTop),y("u_skyHor",h.skyHorizon),y("u_fog",h.fog),u.u_fogDist&&c.uniform1f(u.u_fogDist,$e(h,M)),u.u_night&&c.uniform1f(u.u_night,h.night?1:0)}var ze=40075016686e-3,De=28,Qe=12,Le=`#version 300 es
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
}`,Me=`#version 300 es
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
}`,Pe=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp sampler2D u_look;
out vec4 o;
${Fe}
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
  vec3 light = mix(cmLight(N), u_ambHi * 1.18, far * .75);
  vec3 wall = v_col.rgb;                                       // 这栋楼的墙色：量出来的，或者画法表里挑的（屋顶这里是它的后备色）
  vec3 col;
  if (kind == 1.) {
    vec4 ph = u_hasTex > .5 ? texture(u_roofTex, v_tuv) : vec4(0.);
    if (ph.a > .6) {
      // 屋顶直接取航拍照片：照片里已经有那一刻的光和影子，不再乘光照。照片没铺到的地方是透明的，走下面的后备。
      col = ph.rgb;
      // 和铺在地面上的同一份照片用同一条曲线：只抬最暗的部分，偏蓝的影子收一点
      float lm = dot(col, vec3(.3,.59,.11)), lift = smoothstep(.38, .0, lm);
      col = mix(col, vec3(lm) * .9 + .13, lift * .5);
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
      col = roof * light;
    }
  } else {
    // 这栋楼的画法：按楼号从画法贴图里取（每栋 8 个像素，mesh-worker.js 的 packLooks 写的）
    //  0 玻璃色+反光｜1 墙板色+窗型和标志｜2 窗宽、窗高、腰线和竖向分格、檐口｜3 窗框色+墙面反光
    //  4 顶部分段的起始高度、窗型、反光｜5 顶部墙色+开间米数｜6 底座分段的高度、窗型、窗宽｜7 底座墙色+窗高
    ivec2 lb = ivec2(int(mod(v_bldg, 128.)) * 8, int(v_bldg / 128.));
    vec4 L0 = texelFetch(u_look, lb, 0), L1 = texelFetch(u_look, lb + ivec2(1, 0), 0), L2 = texelFetch(u_look, lb + ivec2(2, 0), 0), L3 = texelFetch(u_look, lb + ivec2(3, 0), 0), L5 = texelFetch(u_look, lb + ivec2(5, 0), 0);
    int fl = int(L1.a * 255. + .5), wt = fl - (fl / 8) * 8, b2 = int(L2.b * 255. + .5);
    bool arch = (fl / 8) % 2 == 1, hasTop = (fl / 16) % 2 == 1, hasBase = (fl / 32) % 2 == 1;
    float divx = float(fl / 64) + 1., divy = float(b2 / 16) + 1., band = float(b2 - (b2 / 16) * 16);
    vec3 glassC = L0.rgb, sp = L1.rgb, frameC = L3.rgb; float reflK = L0.a, shine = L3.a;
    float ww = L2.r, wh = L2.g, cornice = L2.a, bay = max(L5.a * 255. / 20., 1.);
    float z = v_uv.y;
    if (hasTop) { vec4 T = texelFetch(u_look, lb + ivec2(4, 0), 0); if (z >= (T.r * 255. + T.g * 65280.) * .1) { wall = L5.rgb; sp = wall; wt = int(T.b * 255. + .5); shine = T.a; } }
    if (hasBase) { vec4 Bq = texelFetch(u_look, lb + ivec2(6, 0), 0), Br = texelFetch(u_look, lb + ivec2(7, 0), 0); if (z < (Bq.r * 255. + Bq.g * 65280.) * .1) { wall = Br.rgb; sp = wall; wt = int(Bq.b * 255. + .5); ww = Bq.a; wh = Br.a; } }
    // 玻璃的颜色往中性灰蓝收三成，免得像塑料。红砖稍微压一点、偏褐。
    glassC = mix(vec3(dot(glassC, vec3(.3,.59,.11))), glassC, .7);
    if (wt == 3) { wall = mix(vec3(dot(wall, vec3(.3,.59,.11))), wall, .68); sp = mix(vec3(dot(sp, vec3(.3,.59,.11))), sp, .68); }
    else if (wall.r > wall.b * 1.45) wall = mix(wall, vec3(dot(wall, vec3(.3,.59,.11))) * vec3(1.06,.98,.90), .20);
    float fh = v_floorH, gfH = gf > .5 ? max(fh * 1.3, 4.3) : fh;
    vec2 c = vec2(v_uv.x, (z - gfH) / fh);
    vec2 w = max(fwidth(c), vec2(1e-4));
    float wz = max(fwidth(z), 1e-3);
    float near = (1. - smoothstep(.12, .5, max(w.x, w.y))) * u_detail;   // 近处才画的细节：窗框、分格、每扇窗的差别
    float win = 0., frame = 0., spm = 0.;
    vec2 cell = floor(c);
    // 窗在一个开间、一层里占的范围
    float ax = .5 - ww * .5, bx = .5 + ww * .5, ay = (1. - wh) * .42, by = ay + wh;
    if (wt == 1 || wt == 3) { ax = .02; bx = .98; }
    if (wt == 3) { ay = 0.; by = wh; }
    bool wide = wt == 1 || wt == 3;
    if (kind == 0.) {
      float upper = clamp(c.y / w.y + .5, 0., 1.);                                // 底层以上
      float cellTop = gfH + (cell.y + by) * fh;
      float fits = mix(1., step(cellTop, v_top - .35), near) * smoothstep(.5, 1.0, v_top - z); // 顶上留女儿墙，不画半截窗
      float ends = wide ? 1. : smoothstep(.25, .55, min(v_dist.x, v_dist.y)) * smoothstep(1.3, 2.0, v_dist.x + v_dist.y); // 墙角留墙垛，太窄的墙不开窗
      float m = upper * fits * ends;
      float px = pulse(c.x, ax, bx, w.x), py = pulse(c.y, ay, by, w.y);
      if (wt != 5) {
        win = px * py * m;
        if (wt == 1) spm = (1. - py) * upper * fits;            // 带窗：两排窗之间一条墙板
        else if (wt == 2) spm = px * (1. - py) * m;             // 壁柱式：窗和上下的墙板连成竖条
        else if (wt == 3) spm = px * (1. - py) * upper * fits;  // 幕墙：层间一条玻璃带
        if (arch && near > 0.) {                                 // 拱窗：窗顶削成半圆
          float r = ww * bay * .5 / fh; vec2 q = vec2((fract(c.x) - .5) / (ww * .5), (fract(c.y) - (by - r)) / r);
          if (q.y > 0.) win *= mix(1., step(dot(q, q), 1.), near);
        }
        if (wide) frame = (1. - px) * upper * fits * .9;        // 竖梃
        else { float fx = .07 / bay, fy = .05; frame = (pulse(c.x, ax - fx, bx + fx, w.x) * pulse(c.y, ay - fy, by + fy * .6, w.y) * m - px * py * m) * near; }
        // 窗里的分格（近处）
        vec2 pn = vec2((fract(c.x) - ax) / (bx - ax) * divx, (fract(c.y) - ay) / (by - ay) * divy);
        vec2 pwd = vec2(w.x / (bx - ax) * divx, w.y / (by - ay) * divy);
        float lines = max(divx > 1.5 ? 1. - pulse(pn.x, .035, .965, pwd.x) : 0., divy > 1.5 ? 1. - pulse(pn.y, .035, .965, pwd.y) : 0.);
        frame = max(frame, lines * win * near * step(0., c.y));
      }
      // 底层
      if (z < gfH + wz) {
        float g = 1. - upper, e2 = smoothstep(.25, .55, min(v_dist.x, v_dist.y));
        if (gf == 1.) {        // 店面：大玻璃，上面一条招牌或雨篷
          float sw = pulse(c.x, .07, .93, w.x) * box(z, .45, gfH - 1.0, wz) * e2;
          win = mix(win, sw, g); spm *= upper; frame *= upper;
          float sign = box(z, gfH - .95, gfH - .30, wz) * e2 * g;
          float hs = hash(vec2(cell.x, seed * 91.));
          vec3 awn = hs < .25 ? vec3(.10,.24,.16) : hs < .5 ? vec3(.45,.10,.10) : hs < .7 ? vec3(.10,.14,.28) : hs < .85 ? vec3(.12,.12,.13) : vec3(.62,.54,.40);
          wall = mix(wall, mix(wall * .55, awn, near), sign);
        } else if (gf == 2.) { // 大堂：通高玻璃，上面一条金属檐
          float lw = pulse(c.x, .05, .95, w.x) * box(z, .15, gfH - .7, wz) * e2;
          win = mix(win, lw, g); spm *= upper; frame *= upper;
          wall = mix(wall, vec3(.30,.31,.33), box(z, gfH - .65, gfH - .2, wz) * g);
        } else if (wt != 5) {  // 普通：和楼上一样的窗，窗台高一点
          float pw = pulse(c.x, ax, bx, w.x) * box(z, 1.0, fh * by, wz) * e2;
          win = mix(win, pw, g);
        }
      }
      // 勒脚、檐口、女儿墙、腰线
      wall *= mix(.80, 1., smoothstep(.0, .6, z));
      float topD = v_top - z;
      if (!wide) wall *= 1. + .16 * cornice * box(topD, .45, 1.0, wz) - .12 * box(topD, .0, .40, wz);
      if (band > .5) wall *= 1. - .07 * pulse(c.y / band, 1. - .09 / band, 1., w.y / band) * upper;
    } else if (kind == 2.) { wall *= .92; }                      // 山墙：不开窗
    else { wall = mix(wall, vec3(.60,.60,.61), .5) * .94; }      // 屋顶机房
    // ── 玻璃：有光泽的只有它（和写了 shine 的金属、抛光石）。石材、砖只有明暗。
    float h = hash(cell + seed * 91.), h2 = hash(cell.yx + seed * 17.);
    // 每块玻璃的朝向差一点点：反光各不相同，镜头一动亮光跟着走
    vec3 T = vec3(-N.y, N.x, 0.);
    vec3 Ng = normalize(N + (T * (h - .5) * .10 + vec3(0., 0., 1.) * (h2 - .5) * .07) * near);
    vec3 R = reflect(-Vd, Ng);
    float up = clamp(z / 150., 0., 1.);
    // 反射里看到什么：仰角高于「对面楼的轮廓线」的是天，低于的是对面的楼和街。越高的楼层轮廓线越低。
    float skyline = mix(.38, -.15, up);
    vec3 city = mix(vec3(.34,.37,.41), vec3(.58,.62,.67), up) * (u_night > .5 ? .25 : 1.);
    vec3 refl = mix(city, cmSky(R), smoothstep(skyline - .12, skyline + .16, R.z));
    refl *= 1. + (h - .5) * .11 * near;                          // 每块玻璃亮度差一点（多了像马赛克）
    float fres = .06 + .94 * pow(1. - max(dot(Ng, Vd), 0.), 4.);
    float k = clamp(fres * 1.25 + reflK * .74, 0., .97);
    // 窗里：有的房间拉着帘子偏亮，有的是暗的。底色是这栋楼玻璃的固有色。
    vec3 inside = glassC * mix(.45, 1.55, mix(.30, h * h, near));
    vec3 glass = mix(inside, refl * mix(vec3(1.), glassC * 1.9, wt == 3 ? .42 : .15), k);
    glass *= 1. - (wt == 4 ? .45 : .30) * near * smoothstep(by - .16, by, fract(c.y)) * step(0., c.y);   // 窗洞上沿的阴影，深框的更重
    // 光泽：太阳在玻璃上的亮点。三层叠起来：整面墙一片柔和的亮（半角高光，从天上往下看也看得到）、
    // 朝向正好的那几块玻璃各自闪一下（每块的角度偏差放大了算，镜头一转换一批）、正对反射方向时的一个尖点。
    vec3 Hh = normalize(u_sun + Vd);
    float sheen = pow(max(dot(N, Hh), 0.), 14.) * .42;
    vec3 Ns = normalize(N + T * (h - .5) * .55 + vec3(0., 0., 1.) * (h2 - .5) * .45);
    float sparkle = pow(max(dot(reflect(-Vd, Ns), u_sun), 0.), 48.) * 1.6 * near;
    float pin = pow(max(dot(R, u_sun), 0.), 200.) * 3.;
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * (u_night > .5 ? 0. : 1.);
    // ── 墙：墙脚、退台根部压暗（按高度算，不做屏幕空间的遮蔽）
    float ao = mix(.74, 1., smoothstep(0., 14., z)) * mix(.86, 1., smoothstep(0., 5., z - v_lo + step(v_lo, .05) * 99.));
    vec3 lit = light * mix(ao, 1., far) * 1.1;                   // 墙整体提一成，和照片里屋顶的亮度接上
    vec3 wl = wall * lit;
    if (shine > .02) { vec3 Rw = reflect(-Vd, N); wl = mix(wl, wall * 1.25 * mix(city, cmSky(Rw), smoothstep(-.2, .2, Rw.z)), shine * .55) + u_sunCol * shine * 1.5 * pow(max(dot(Rw, u_sun), 0.), 40.); }
    vec3 spc = wt == 3 ? mix(sp * lit, refl, .30) : sp * lit;   // 幕墙的层间带也是玻璃，带一点反光
    wl = mix(wl, spc, clamp(spm, 0., 1.));
    wl = mix(wl, frameC * lit, clamp(frame, 0., 1.));
    if (u_night > .5) {
      float lit2 = mix(.42, step(.58, h), near);
      glass = mix(vec3(.02,.03,.05), vec3(1.,.80,.50) * (.55 + .45 * h2), lit2) + refl * .05;
    }
    col = mix(wl, glass, clamp(win, 0., 1.) * (1. - far * .45));
  }
  if (v_bldg == u_selected) col = mix(col, vec3(1.,.52,.16), .34) * 1.08 + vec3(.05,.02,0.);   // 选中的楼：叠一层浅橙，窗和墙还看得见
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
}`;function ee(c,u,h){let M=(g,R)=>{let U=c.createShader(g);if(c.shaderSource(U,R),c.compileShader(U),!c.getShaderParameter(U,c.COMPILE_STATUS))throw new Error("着色器编译不过："+c.getShaderInfoLog(U));return U},y=c.createProgram();if(c.attachShader(y,M(c.VERTEX_SHADER,u)),c.attachShader(y,M(c.FRAGMENT_SHADER,h)),c.linkProgram(y),!c.getProgramParameter(y,c.LINK_STATUS))throw new Error("着色器链接不过："+c.getProgramInfoLog(y));let N={},A=c.getProgramParameter(y,c.ACTIVE_UNIFORMS);for(let g=0;g<A;g++){let R=c.getActiveUniform(y,g);N[R.name]=c.getUniformLocation(y,R.name)}return{p:y,u:N}}function at(c){let{map:u,cityId:h,sourceKey:M,source:y}=c,N=y.minzoom??12,A=y.maxzoom??15,g=y.bounds||c.bounds,R=new Map,U=(t,a,i)=>`${t}/${a}/${i}`,te=matchMedia("(pointer: coarse)").matches,he=(te?110:260)*1048576,ye=te?15e5:32e5,e=null,oe=null,ae=null,F=null,k=[],$=null,ke=0,C=0,O=0,z=0,Ie=performance.now(),V=!0,I=1,Q=1,we=!1,re=null,X=null,B=!1,P=[],J=0,Y=new Map,S={tiles:0,tris:0,loading:0,mb:0},Te=de(c.city,{night:!1}),Ee=1,K=c.roofSource||null,G=new Map,ge=te?36:110,ne=0,Z=0,Be=(t,a,i)=>{let l=U(t,a,i),o=G.get(l);return o||(o={z:t,x:a,y:i,state:"new",used:0},G.set(l,o)),o};async function He(t){t.state="loading",ne++;try{let{data:a}=await pe(h,K.key,t.z,t.x,t.y);if(B)return;if(!a){t.state="empty";return}let i=await createImageBitmap(new Blob([a]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(B)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),i.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",Z++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{ne--,B||u.triggerRepaint()}}function be(t,a,i){let l=Be(t,a,i);if(l.used=z,l.state==="ready")return l;(l.state==="new"||l.state==="error"&&performance.now()>l.retryAt)&&ne<3&&He(l);for(let o=t-1;o>=(K.source.minzoom??0);o--){let f=G.get(U(o,a>>t-o,i>>t-o));if(f&&f.state==="ready")return f.used=z,f}return null}let ie=t=>(t+180)/360,le=t=>{let a=t*Math.PI/180;return(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2},se=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,fe=ie(g[0]),ce=ie(g[2]),ue=le(g[3]),_e=le(g[1]),Re=null,Ce=()=>Re||(Re=Ge());async function Ge(){$=await import("./mesh-worker.PWSKGIHU.js");let t=null;if(c.looksUrl)try{let a=await fetch(c.looksUrl);a.ok&&(t=(await a.json()).looks)}catch{}t&&$.setLooks(t);try{let a=(navigator.hardwareConcurrency||4)>4?2:1;for(let i=0;i<a;i++){let l=new Worker($.selfUrl,{type:"module"});l.onmessage=o=>{let f=Y.get(o.data.id);f&&(Y.delete(o.data.id),f(o.data))},l.onerror=()=>{k=k.filter(o=>o!==l);for(let[o,f]of Y)Y.delete(o),f({error:"Worker 起不来"})},t&&l.postMessage({type:"looks",looks:t}),k.push(l)}}catch{k=[]}}function Xe(t,a){return k.length?new Promise(i=>{let l=++ke;Y.set(l,i),k[l%k.length].postMessage({id:l,bytes:t,opts:a},[t])}):Promise.resolve().then(()=>$.buildTile(new Uint8Array(t),a)||{empty:!0})}async function ve(t){t.state="loading",C++;try{await Ce();let{data:a}=await pe(h,M,t.z,t.x,t.y);if(B)return;if(!a){t.state="empty";return}let i=se((t.y+.5)/2**t.z),l=ze*Math.cos(i*Math.PI/180)/2**t.z,o=await Xe(a.slice(0),{layer:"buildings",unit:l/4096});if(B)return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=l/o.extent;let f=(x,_,n)=>x.forEach(([p,T,w,m])=>{e.enableVertexAttribArray(p),e.vertexAttribPointer(p,T,w,!1,_,m),e.vertexAttribDivisor(p,n)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,ae),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),f([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22]],De,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,De,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),f([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10]],Qe,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1024,o.lookRows,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(o.looks)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,O+=t.bytes,t.sel=re!=null?xe(t,re):-1,t.state="ready"}catch(a){t.state="error",t.retryAt=performance.now()+4e3,c.onError?.(a)}finally{C--,B||u.triggerRepaint()}}function xe(t,a){return t.ids||(t.ids=new Map,t.buildings.forEach((i,l)=>{i.id!=null&&t.ids.set(i.id,l)})),t.ids.get(a)??-1}function Ae(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),O-=t.bytes),t.wvao=null,t.state="gone"}let me=(t,a,i)=>{let l=U(t,a,i),o=R.get(l);return o||(o={z:t,x:a,y:i,state:"new",used:0},R.set(l,o)),o};function qe(t){let a=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],i=[-t[12],-t[13],-t[15]],l=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=l(a);return o?[0,1,2].map(f=>l(a.map((x,_)=>{let n=x.slice();return n[f]=i[_],n}))/o):[.5,.5,.1]}function We(t,a,i){let l=[],o=ze*Math.cos(se(Math.min(1,Math.max(0,a[1])))*Math.PI/180),f=(n,p,T,w,m)=>{let r=0,s=0,v=0,d=0,E=0;for(let b=0;b<8;b++){let D=b&1?T:n,L=b&2?w:p,q=b&4?m:0,H=t[0]*D+t[4]*L+t[8]*q+t[12],W=t[1]*D+t[5]*L+t[9]*q+t[13],j=t[3]*D+t[7]*L+t[11]*q+t[15];j<=0&&E++,H<-j&&r++,H>j&&s++,W<-j&&v++,W>j&&d++}return E===8||r===8||s===8||v===8||d===8},x=(n,p,T)=>{let w=1/2**n,m=p*w,r=T*w,s=m+w,v=r+w;if(s<fe||m>ce||v<ue||r>_e||f(m,r,s,v,600))return;let d=Math.max(m-a[0],0,a[0]-s),E=Math.max(r-a[1],0,a[1]-v),b=Math.hypot(d*o,E*o,a[2]),D=w*o/Math.max(b,1)*i;if(n<A&&D>760*I*(V?2.4:1)){for(let L=0;L<4;L++)x(n+1,p*2+(L&1),T*2+(L>>1));return}l.push({t:me(n,p,T),d:b})},_=2**N;for(let n=Math.floor(fe*_);n<=Math.floor(ce*_);n++)for(let p=Math.floor(ue*_);p<=Math.floor(_e*_);p++)x(N,n,p);return l}function Oe(t,a,i){let l=1/2**a.z,o=l/a.extent,f=a.x*l,x=a.y*l;for(let _=0;_<4;_++)i[_]=t[_]*o,i[4+_]=t[4+_]*o,i[8+_]=t[8+_],i[12+_]=t[_]*f+t[4+_]*x+t[12+_];return i}let Ve=new Float32Array(16);function Ue(t,a,i,l){let o=0;for(let f of["wall","roof"]){let x=oe[f+(i?"Pick":"")];e.useProgram(x.p),l?.(x);for(let _=0;_<P.length;_++){let{t:n,clip:p}=P[_];if(e.uniformMatrix4fv(x.u.u_matrix,!1,Oe(t,n,Ve)),e.uniform1f(x.u.u_unit,n.unit),i)e.uniform1f(x.u.u_slot,_+1);else{let d=n.unit*n.extent*2**n.z;e.uniform3f(x.u.u_cam,(a[0]-n.x/2**n.z)*d,(a[1]-n.y/2**n.z)*d,a[2]),e.uniform1f(x.u.u_selected,n.sel??-1)}if(e.uniform4f(x.u.u_clip,p[0]*n.unit,p[1]*n.unit,p[2]*n.unit,p[3]*n.unit),f==="wall"){i||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n.look),e.uniform1i(x.u.u_look,1)),e.bindVertexArray(n.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n.nWalls),o+=n.nWalls*2;continue}if(e.bindVertexArray(n.rvao),o+=n.count/3,i||!K||V||n.z<A-2){i||e.uniform1f(x.u.u_hasTex,0),e.drawElements(e.TRIANGLES,n.count,e.UNSIGNED_INT,0);continue}let T=K.source.minzoom??0,w=K.source.maxzoom??16,m=Math.max(T,Math.min(w,n.z+(n.z>=A?1:0))),r=m-n.z,s=r>0?2**r:1,v=n.extent/s;for(let d=0;d<s;d++)for(let E=0;E<s;E++){let b=Math.max(p[0],d*v),D=Math.max(p[1],E*v),L=Math.min(p[2],(d+1)*v),q=Math.min(p[3],(E+1)*v);if(s>1&&(L<=b||q<=D))continue;let H=r>0?be(m,n.x*s+d,n.y*s+E):be(m,n.x>>-r,n.y>>-r);if(H){let W=2**(n.z-H.z);e.uniform3f(x.u.u_uv,(H.x*W-n.x)*n.extent,(H.y*W-n.y)*n.extent,n.extent*W),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,H.tex),e.uniform1i(x.u.u_roofTex,0),e.uniform1f(x.u.u_hasTex,1)}else e.uniform1f(x.u.u_hasTex,0);s>1&&e.uniform4f(x.u.u_clip,b*n.unit,D*n.unit,L*n.unit,q*n.unit),e.drawElements(e.TRIANGLES,n.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function Ye(t,a,i){F||(F={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,F.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,F.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let l=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,F.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let x=u.getCanvas().clientWidth,_=u.getCanvas().clientHeight,n=t.x/x*2-1,p=1-t.y/_*2,T=new Array(16);for(let m=0;m<4;m++){let r=a[m*4],s=a[m*4+1],v=a[m*4+3];T[m*4]=x*(r-n*v),T[m*4+1]=_*(s-p*v),T[m*4+2]=a[m*4+2],T[m*4+3]=v}Ue(T,i,!0);let w=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,w),e.bindFramebuffer(e.FRAMEBUFFER,l),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),w[2]>0&&P[w[2]-1]){let m=P[w[2]-1].t,r=m.buildings[w[0]+w[1]*256];if(r)return{tile:m,building:r}}return null}return{layer:{id:c.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,a){e=a,oe={wall:ee(e,Le,Pe),roof:ee(e,Me,Pe),wallPick:ee(e,Le,Se),roofPick:ee(e,Me,Se)},ae=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,ae),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){B=!0;for(let t of R.values())Ae(t);R.clear();for(let t of G.values())t.tex&&e.deleteTexture(t.tex);G.clear(),k.forEach(t=>t.terminate()),k=[],F&&(e.deleteFramebuffer(F.f),e.deleteRenderbuffer(F.d),e.deleteTexture(F.c),F=null)},render(t,a){if(B||!oe)return;z++;let i=a.modelViewProjectionMatrix,l=512*2**u.getZoom(),o=new Array(16);for(let r=0;r<4;r++)o[r]=i[r]*l,o[4+r]=i[4+r]*l,o[8+r]=i[8+r],o[12+r]=i[12+r];let f=qe(o),_=(u.getCanvas().clientHeight||800)/2/Math.tan((a.fov||.6435)/2),n=We(o,f,_);P=[],n.sort((r,s)=>r.d-s.d);let p=performance.now(),w=(u.isMoving()&&u.isZooming()?0:4)-C;for(let{t:r}of n){if(r.used=z,(r.state==="new"||r.state==="error"&&p>r.retryAt)&&w>0&&(w--,ve(r)),r.state==="ready"){P.push({t:r,clip:[-1,-1,r.extent+1,r.extent+1]});continue}if(r.state!=="empty")for(let s=r.z-1;s>=N;s--){let v=r.z-s,d=R.get(U(s,r.x>>v,r.y>>v));if(!d||d.state!=="ready")continue;let E=d.extent/2**v,b=(r.x-(d.x<<v))*E,D=(r.y-(d.y<<v))*E;d.used=z,P.push({t:d,clip:[b,D,b+E,D+E]});break}}if(z===1||z%120===0){let r=2**N;for(let s=Math.floor(fe*r);s<=Math.floor(ce*r);s++)for(let v=Math.floor(ue*r);v<=Math.floor(_e*r);v++){let d=me(N,s,v);d.keep=!0,d.state==="new"&&ve(d)}}if(P.length>250&&(P.length=250),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(c.cw?e.CW:e.CCW),X){let r=X;X=null;let s=null;try{s=Ye(r,o,f)}catch(v){c.onError?.(v)}r.done(s)}let m=f[2];if(J=Ue(o,f,!1,r=>{Ne(e,r.u,Te,m),e.uniform1f(r.u.u_detail,Ee)}),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),Z>ge&&z%20===0){let r=[...G.values()].filter(s=>s.tex&&s.used<z-2).sort((s,v)=>s.used-v.used);for(let s of r){if(Z<=ge*.8)break;e.deleteTexture(s.tex),s.tex=null,G.delete(U(s.z,s.x,s.y)),Z--}}if(e.disable(e.CULL_FACE),J>ye&&I<2.5?I*=1.12:J<ye*.6&&I>Q&&(I=Math.max(Q,I/1.06)),O>he&&z%30===0){let r=[...R.values()].filter(s=>s.wvao&&!s.keep&&s.used<z-2).sort((s,v)=>s.used-v.used);for(let s of r){if(O<he*.8)break;Ae(s),R.delete(U(s.z,s.x,s.y))}}if(S.want=n.length,S.f64=i instanceof Float64Array,V){let r=performance.now()-Ie;r>1500&&C===0&&!u.isMoving()&&u.loaded()||r>9e3?(V=!1,u.triggerRepaint()):C===0&&setTimeout(()=>!B&&u.triggerRepaint(),400)}S.tex=Z,S.warm=V,S.tiles=P.length,S.tris=J,S.loading=C,S.mb=O/1048576,S.bias=I}},state:S,setNight(t){we=t,Te=de(c.city,{night:we}),u.triggerRepaint()},setDetail(t){Ee=t,Q=t?1:1.45,I=Math.max(I,Q),u.triggerRepaint()},pick(t){return new Promise(a=>{X={x:t.x,y:t.y,done:i=>{if(!i)return a(null);let l=i.tile,o=i.building,f=1/2**l.z;a({id:o.id,props:o.props,height:o.h,lngLat:[(l.x+o.cx/l.extent)*f*360-180,se((l.y+o.cy/l.extent)*f)],z:l.z})}},u.triggerRepaint(),setTimeout(()=>{X&&(X=null,a(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=A)return t.props;let a=2**A,i=me(A,Math.floor(ie(t.lngLat[0])*a),Math.floor(le(t.lngLat[1])*a));i.state==="new"&&ve(i);for(let o=0;o<50&&(i.state==="loading"||i.state==="new");o++)await new Promise(f=>setTimeout(f,100));if(i.state!=="ready")return t.props;let l=xe(i,t.id);return l>=0?{...t.props,...i.buildings[l].props}:t.props},setSelected(t){re=t;for(let a of R.values())a.state==="ready"&&(a.sel=t!=null?xe(a,t):-1);u.triggerRepaint()},busy:()=>C>0}}export{at as createCity3D};
