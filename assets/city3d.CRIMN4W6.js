import{d as Le}from"./chunk.2VRRUNFM.js";import{b as Ie,c as We,d as Ve}from"./chunk.6JFJCYU4.js";var ze=40075016686e-3,Ye=4,Ze=`#ifdef HILLS
layout(location=9) in float a_g; uniform float u_skirt; // 海拔（分米）；墙脚往下埋多深
#define UP + a_g * 0.1
#define FOOT(lo) (lo < 0.05 ? -u_skirt : lo)
#else
#define UP
#define FOOT(lo) lo
#endif`,Ke=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit; uniform float u_mode; // u_mode：0 墙本身，1 女儿墙的压顶，2 女儿墙朝里的那一面
layout(location=0) in vec2 a_corner;
layout(location=1) in vec4 a_ab;
layout(location=2) in vec2 a_lt;
layout(location=3) in vec2 a_u;
layout(location=4) in vec2 a_d;
layout(location=5) in vec2 a_km;
layout(location=6) in float a_bldg;
layout(location=7) in vec2 a_fs;
layout(location=8) in vec4 a_col;
${Ze}
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
/*dl:h*/
void main() {
  v_col = a_col; v_lo = a_lt.x * 0.1; v_tuv = vec2(0.0);
  float cx = u_mode > 1.5 ? 1.0 - a_corner.x : a_corner.x;
  vec2 e = a_ab.zw - a_ab.xy, p = a_ab.xy + e * cx, nn = normalize(vec2(e.y, -e.x) + vec2(1e-6, 0.0)); // 朝外的法线（外环面积为正，朝外是 (dy, -dx)）
  float lo = a_lt.x * 0.1, top = a_lt.y * 0.1, len = length(e) * u_unit;
  // 女儿墙：墙顶比屋面高出一截（每栋楼高度不一样，机房只有一道窄边，矮于两米的台阶不做）
  float par = top - lo < 2.0 ? 0.0 : a_km.x == 3.0 ? 0.22 : 0.55 + 0.5 * fract(a_fs.y * 0.0731);
  float z = mix(FOOT(lo), top + par, a_corner.y);
  v_n = vec3(nn, 0.0);
  if (u_mode > 0.5) {
    if (par == 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float th = 0.28 / u_unit;
    if (u_mode < 1.5) { p -= nn * th * a_corner.y; z = top + par; v_n = vec3(0.0, 0.0, 1.0); }
    else { p -= nn * th; z = mix(top, top + par, a_corner.y); v_n = vec3(-nn, 0.0); }
  }
  /*dl:v*/
  v_p = vec3(p * u_unit, z UP);
  v_uv = vec2(mix(a_u.x, a_u.y, cx) / 64.0, z); v_top = top + par;
  v_dist = vec2(min(25.5, a_d.x * 0.1 + a_corner.x * len), min(25.5, a_d.y * 0.1 + (1.0 - a_corner.x) * len));
  float gf = floor(a_km.y / 16.0);
  // 两块的墙叠在同一个平面上时（数据里共用边没对齐），让高的那块往里缩几厘米，矮的在前面，不会互相抢出雪花点
  p -= nn * (a_lt.y * 0.00002 / u_unit);
  v_par = vec4(u_mode > 0.5 ? 4.0 : a_km.x, a_km.y - gf * 16.0, gf, a_fs.y / 255.0);
  v_floorH = a_fs.x * 0.02; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(p, z UP, 1.0);
}`,$e=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit; uniform vec3 u_uv;
layout(location=0) in vec2 a_pos;
layout(location=1) in float a_z;
layout(location=2) in float a_bldg;
layout(location=3) in vec2 a_ms;
layout(location=4) in float a_rc;
${Ze}
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
/*dl:h*/
void main() {
  v_lo = 0.0; v_tuv = (a_pos - u_uv.xy) / u_uv.z; // 屋顶在照片切片里的位置
  float has = step(128.0, a_ms.x), m1 = a_ms.x - has * 128.0, rs = step(64.0, m1), mat = m1 - rs * 64.0; // rs：屋顶机房的顶
  v_col = vec4(floor(a_rc / 2048.0) / 31.0, mod(floor(a_rc / 32.0), 64.0) / 63.0, mod(a_rc, 32.0) / 31.0, has); // 这块屋顶在航拍里的平均色
  float z = a_z * 0.1;
  /*dl:v*/
  v_p = vec3(a_pos * u_unit, z UP); v_uv = vec2(0.0, z); v_top = z; v_dist = vec2(0.0);
  v_n = vec3(0.0, 0.0, 1.0); v_par = vec4(1.0, mat, rs, a_ms.y / 255.0); v_floorH = 3.0; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(a_pos, z UP, 1.0);
}`,Se=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp sampler2D u_look;
uniform highp sampler2DShadow u_shTex; uniform mat3 u_shM; uniform vec3 u_shO; uniform vec4 u_shP; // u_shP：强度｜深度图一格多少米｜深度偏移｜一格占贴图的多少
out vec4 o;
${We}
// 这一点晒不晒得到太阳（1 晒得到，0 在别的楼的影子里）：查从太阳看过去的那张深度图，取四个点，边缘是柔的。深度图边上淡出。
float sunlit(vec3 p, vec3 n) {
  if (u_shP.x <= 0.) return 1.;
  vec3 c = u_shM * (p + n * u_shP.y * 1.5) + u_shO;
  vec2 q = c.xy * 2. - 1.; float edge = 1. - smoothstep(.70, .97, dot(q, q));
  if (edge <= 0.) return 1.;
  float z = c.z - u_shP.z, e = u_shP.w * 1.15, s = 0.;
  s += texture(u_shTex, vec3(c.xy + vec2(-e, -e * .4), z)); s += texture(u_shTex, vec3(c.xy + vec2(e * .4, -e), z));
  s += texture(u_shTex, vec3(c.xy + vec2(e, e * .4), z)); s += texture(u_shTex, vec3(c.xy + vec2(-e * .4, e), z));
  return mix(1., s * .25, edge * u_shP.x);
}
const vec3 SHADE = vec3(.56,.60,.68);                          // 照片颜色的屋顶落在影子里：暗下去，偏一点蓝
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// 周期方波在一个像素宽度里的平均值：远了自动抹平，不闪、没有摩尔纹
float pulse(float x, float a, float b, float w) {
  float x0 = x - .5 * w, x1 = x + .5 * w;
  float i0 = floor(x0) * (b - a) + clamp(fract(x0), a, b) - a;
  float i1 = floor(x1) * (b - a) + clamp(fract(x1), a, b) - a;
  return (i1 - i0) / max(w, 1e-5);
}
float box(float x, float lo, float hi, float w) { return clamp((x - lo) / w + .5, 0., 1.) * clamp((hi - x) / w + .5, 0., 1.); }
/*dl:h*/
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float kind = v_par.x, seed = v_par.w; int mat = int(v_par.y + .5); float gf = v_par.z;
  vec3 N = v_n, Vd = normalize(u_cam - v_p);
  float d = length(u_cam - v_p);
  float far = smoothstep(1500., 8000., d);                     // 远处：明暗差、窗和墙的差都收掉，楼融成柔和的体块
  // 楼的影子：朝着太阳的墙、没有照片的屋顶才查。在影子里就去掉阳光那一份，天光也少一点。
  float nl = max(dot(N, u_sun), 0.), sh = kind != 1. && nl > .002 ? sunlit(v_p, N) : 1.;
  vec3 light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
  vec3 wall = v_col.rgb;                                       // 这栋楼的墙色：量出来的，或者画法表里挑的（屋顶这里是它的后备色）
  vec3 col;
  if (kind == 1.) {
    vec4 ph = u_hasTex > .5 ? texture(u_roofTex, v_tuv) : vec4(0.);
    if (ph.a > .6 && !(gf > .5 && v_col.a > .5)) {
      // 屋顶直接取航拍照片：照片里已经有那一刻的光和影子，不再乘光照。照片没铺到的地方是透明的，走下面的后备。
      col = ph.rgb;
      // 和铺在地面上的同一份照片用同一条曲线：只抬最暗的部分，偏蓝的影子收一点
      float lm = dot(col, vec3(.3,.59,.11)), lift = smoothstep(.38, .0, lm);
      col = mix(col, vec3(lm) * .9 + .13, lift * .5);
      // 照片比这块屋顶的平均色暗很多的地方（邻楼的影子、错位露出来的街面和墙）往上提，最黑的提到平均色的四成五左右。
      // 只压明暗、留着细节：整块换成平均色的话，照片越细，边上那圈假的轮廓越明显
      if (v_col.a > .5) {
        float av = max(dot(v_col.rgb, vec3(.3,.59,.11)), .08), l1 = max(dot(col, vec3(.3,.59,.11)), .015), r = l1 / av;
        if (r < .7) { vec3 c2 = mix(col / l1, v_col.rgb / av, .55 * smoothstep(.7, .3, r)); col = c2 * av * mix(.45, .7, pow(r / .7, 1.25)); }
      }
      if (u_night > .5) col *= vec3(.20,.22,.30);
    } else if (v_col.a > .5) {
      // 照片还没到、或者远得不值得取照片：用这块屋顶在航拍里的平均色
      col = v_col.rgb * mix(SHADE, vec3(1.), sunlit(v_p, N));
      if (u_night > .5) col *= vec3(.20,.22,.30);
    } else {
      sh = sunlit(v_p, N); light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
      // 没有照片时：平的浅色，加一点柔和的斑驳
      float rs = fract(seed * 3.7);
      vec3 roof = rs < .45 ? vec3(.788,.780,.761) : rs < .8 ? vec3(.659,.651,.635) : vec3(.855,.855,.855);
      float fw = max(fwidth(v_p.x), fwidth(v_p.y));
      vec2 q = v_p.xy / 6. + seed * 50., qi = floor(q), qf = fract(q); qf = qf * qf * (3. - 2. * qf);
      float n = mix(mix(hash(qi), hash(qi + vec2(1., 0.)), qf.x), mix(hash(qi + vec2(0., 1.)), hash(qi + vec2(1., 1.)), qf.x), qf.y);
      roof *= 1. + (n - .5) * .07 * (1. - smoothstep(.8, 4., fw));
      col = roof * light;
    }
    /*dl:r*/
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
    // 玻璃的颜色往中性灰蓝收一点，免得像塑料。
    // （画法表那边已经把颜色收过了，这里只留一点保险）
    glassC = mix(vec3(dot(glassC, vec3(.3,.59,.11))), glassC, .88);
    if (wt == 3) { wall = mix(vec3(dot(wall, vec3(.3,.59,.11))), wall, .88); sp = mix(vec3(dot(sp, vec3(.3,.59,.11))), sp, .88); }
    // 每栋楼的深浅、冷暖差一点：同一种画法的楼排在一起不再是一个颜色
    { float t1 = hash(vec2(seed * 255., 7.)), t2 = hash(vec2(seed * 255., 19.)); bool cool = mat == 1 || mat == 6, midm = mat == 4 || mat == 5; // 石、砖、陶土只往暖里偏，玻璃、金属只往冷里偏
      vec3 tone = mix(.86, 1.08, t1) * mix(cool ? vec3(1.) : vec3(1.035, 1., .955), cool || midm ? vec3(.96, 1., 1.05) : vec3(1.02, 1., .97), t2); wall *= tone; sp *= tone; }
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
      // 窗和墙小到两三个像素时把明暗差收掉大半，中距离的横条楼不再像斑马
      px = mix(px, bx - ax, smoothstep(.16, .5, w.x) * .7); py = mix(py, by - ay, smoothstep(.16, .5, w.y) * .7);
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
    else if (kind == 4.) { wall = mix(wall, vec3(.66,.65,.63), .30) * (N.z > .5 ? .72 : .90); } // 女儿墙的压顶和内侧：和墙一个色调的石板，压顶朝天最亮，往下收一点
    else {                                                       // 屋顶机房：颜色跟着本楼，中间一段是百叶（有的开间是实板）
      wall = mix(wall, vec3(.62,.62,.63), .28) * .93;
      float lv = pulse(z / .26, 0., .48, wz / .26) * box(z, v_lo + .45, v_top - .75, wz) * step(.3, hash(vec2(floor(v_uv.x * .5), seed * 37.)));
      wall *= 1. - .34 * lv;
    }
    // ── 玻璃：有光泽的只有它（和写了 shine 的金属、抛光石）。石材、砖只有明暗。
    float h = hash(cell + seed * 91.), h2 = hash(cell.yx + seed * 17.);
    // 每块玻璃的朝向差一点点：反光各不相同，镜头一动亮光跟着走
    vec3 T = vec3(-N.y, N.x, 0.);
    vec3 Ng = normalize(N + (T * (h - .5) * .10 + vec3(0., 0., 1.) * (h2 - .5) * .07) * near);
    vec3 R = reflect(-Vd, Ng);
    float up = clamp(z / 150., 0., 1.);
    // 反射里看到什么：仰角高于「对面楼的轮廓线」的是天，低于的是对面的楼和街。越高的楼层轮廓线越低。
    float nk = u_night > .5 ? .25 : 1.;
    vec3 city = mix(vec3(.34,.37,.41), vec3(.58,.62,.67), up) * nk;
    // 对面有两排楼：近的隔一条街，远的隔几个街区，每栋宽窄高矮不一。反射的视线越过它们的屋顶就是天（朝下看时是远处的屋顶和街），
    // 越不过就是它们的墙。所以玻璃上的明暗分界是一条高低不齐的轮廓线，镜头一动跟着走。每块玻璃只错开一点点，影像还连得上。
    vec3 Rr = reflect(-Vd, normalize(N + (T * (h - .5) * .03 + vec3(0., 0., 1.) * (h2 - .5) * .02) * near));
    float rn = max(dot(Rr.xy, N.xy), .2), dOpp = 30. + seed * 50., along = dot(v_p.xy, T.xy) + dOpp * dot(Rr.xy, T.xy) / rn;
    float o1 = hash(vec2(floor(along / 24. + seed * 9.), seed * 31.)), o2 = hash(vec2(floor(along / 47. + seed * 5.), seed * 57.));
    float top1 = 14. + 95. * o1 * o1 - dOpp * Rr.z / rn, top2 = 40. + 210. * o2 * o2 * o2 - dOpp * 5. * Rr.z / rn, ew = max(wz * 1.5, 1.2);
    float gz = smoothstep(.2, .45, dot(Rr.xy, N.xy));            // 贴着墙斜看时轮廓拉得太长，收成平均
    float q1 = mix(.4, smoothstep(top1 + ew, top1 - ew, z), gz), q2 = mix(.5, smoothstep(top2 + ew * 2., top2 - ew * 2., z), gz);
    vec3 skyR = cmSky(Rr) + u_sunCol * pow(max(dot(Rr, u_sun), 0.), 5.) * .5;                         // 天：靠太阳那一侧更亮
    vec3 open = mix(mix(u_skyHor * .92, vec3(.50,.50,.49) * nk, smoothstep(0., -.4, Rr.z)), skyR, smoothstep(-.03, .05, Rr.z));
    float oppL = (.70 + .55 * max(dot(-N, u_sun), 0.)) * nk;       // 对面的墙朝着我们，它自己晒不晒得到太阳
    vec3 refl = mix(mix(open, mix(vec3(.50,.52,.55) * (.7 + .4 * o2) * oppL, u_skyHor * nk, .22), q2), vec3(.47,.46,.46) * (.6 + .6 * o1) * oppL, q1);
    refl *= 1. + (h - .5) * .11 * near;                          // 每块玻璃亮度差一点（多了像马赛克）
    float fres = .06 + .94 * pow(1. - max(dot(Ng, Vd), 0.), 4.);
    float k = clamp(fres * 1.25 + reflK * (wt == 3 ? .74 : wt == 1 ? .60 : .40), 0., .97);   // 石墙、砖墙上的窗正着看是深的，斜着看才反天光
    // 窗里：有的房间拉着帘子偏亮，有的是暗的。底色是这栋楼玻璃的固有色。
    vec3 inside = glassC * mix(.50, 1.40, mix(.30, h * h, near));
    vec3 glass = mix(inside, refl * mix(vec3(1.), glassC * 1.9, wt == 3 ? .42 : .15), k);
    glass *= 1. - (wt == 4 ? .45 : .30) * near * smoothstep(by - .16, by, fract(c.y)) * step(0., c.y);   // 窗洞上沿的阴影，深框的更重
    // 光泽：太阳在玻璃上的亮点。三层叠起来：整面墙一片柔和的亮（半角高光，从天上往下看也看得到）、
    // 朝向正好的那几块玻璃各自闪一下（每块的角度偏差放大了算，镜头一转换一批）、正对反射方向时的一个尖点。
    vec3 Hh = normalize(u_sun + Vd);
    float sheen = pow(max(dot(N, Hh), 0.), 14.) * .42;
    vec3 Ns = normalize(N + T * (h - .5) * .55 + vec3(0., 0., 1.) * (h2 - .5) * .45);
    float sparkle = pow(max(dot(reflect(-Vd, Ns), u_sun), 0.), 48.) * 1.6 * near;
    float pin = pow(max(dot(R, u_sun), 0.), 200.) * 3.;
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * (u_night > .5 ? 0. : sh);
    // ── 墙：墙脚、退台根部压暗（按高度算，不做屏幕空间的遮蔽）
    float ao = mix(.74, 1., smoothstep(0., 14., z)) * mix(.86, 1., smoothstep(0., 5., z - v_lo + step(v_lo, .05) * 99.));
    vec3 lit = light * mix(ao, 1., far) * mix(vec3(.91, .95, 1.02), vec3(1., .97, .93), sh * step(.002, nl));   // 朝阳的墙不发白，背阴面和影子里沉下去、偏冷一点
    vec3 wl = wall * lit;
    if (shine > .02) { vec3 Rw = reflect(-Vd, N); wl = mix(wl, wall * 1.25 * mix(city, cmSky(Rw), smoothstep(-.2, .2, Rw.z)), shine * .55) + u_sunCol * shine * 1.5 * sh * pow(max(dot(Rw, u_sun), 0.), 40.); }
    vec3 spc = wt == 3 ? mix(sp * lit, refl, .30) : sp * lit;   // 幕墙的层间带也是玻璃，带一点反光
    wl = mix(wl, spc, clamp(spm, 0., 1.));
    wl = mix(wl, frameC * lit, clamp(frame, 0., 1.));
    if (u_night > .5) {
      float lit2 = mix(.42, step(.58, h), near);
      glass = mix(vec3(.02,.03,.05), vec3(1.,.80,.50) * (.55 + .45 * h2), lit2) + refl * .05;
    }
    col = mix(wl, glass, clamp(win, 0., 1.) * (1. - far * .45));
    /*dl:w*/
  }
  /*dl:c*/
  if (v_bldg == u_selected) {                                  // 选中的楼：整栋提亮，叠暖橙，墙边和楼顶描一道亮边，窗和墙还看得见
    float px = max(fwidth(v_uv.x) + fwidth(v_uv.y), .02), rim = kind == 1. ? 0. : 1. - smoothstep(px * 1.1, px * 2.6, min(min(v_dist.x, v_dist.y), v_top - v_uv.y));
    col = mix(mix(col, vec3(1.,.54,.14), .46) * 1.16 + vec3(.10,.04,0.), vec3(1.,.94,.74), rim * .9);
  } else if (u_selected != -1.) col *= .82;                    // 别的楼压暗一点，点中的更显眼
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`,je=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function ce(E,b,ue){let _e=(I,U)=>{let N=E.createShader(I);if(E.shaderSource(N,U),E.compileShader(N),!E.getShaderParameter(N,E.COMPILE_STATUS))throw new Error("着色器编译不过："+E.getShaderInfoLog(N));return N},P=E.createProgram();if(E.attachShader(P,_e(E.VERTEX_SHADER,b)),E.attachShader(P,_e(E.FRAGMENT_SHADER,ue)),E.linkProgram(P),!E.getProgramParameter(P,E.LINK_STATUS))throw new Error("着色器链接不过："+E.getProgramInfoLog(P));let L={},k=E.getProgramParameter(P,E.ACTIVE_UNIFORMS);for(let I=0;I<k;I++){let U=E.getActiveUniform(P,I);L[U.name]=E.getUniformLocation(P,U.name)}return{p:P,u:L}}function Tt(E){let{map:b,cityId:ue,sourceKey:_e,source:P}=E,L=P.minzoom??12,k=P.maxzoom??15,I=P.bounds||E.bounds,U=new Map,N=(t,r,l)=>`${t}/${r}/${l}`,G=matchMedia("(pointer: coarse)").matches,Be=(G?110:260)*1048576,ke=G?15e5:32e5,Qe=G?980:760,e=null,V=null,$=null,M=null,C=[],xe=null,Je=0,Y=0,oe=0,D=0,et=performance.now(),j=!0,Z=!!E.ground,Q=0,ye=t=>E.hills?t.replace(`
`,`
#define HILLS
`):t,ae=null,O=1,me=1,Re=!1,ve=null,J=null,z=!1,S=[],de=0,re=new Map,F={tiles:0,tris:0,loading:0,mb:0},pe=Ie(E.city,{night:!1}),he=1,H=E.roofSource||null,K=new Map,Ce=G?56:150,be=0,le=0,ge=0,ee=G?1024:2048,tt=G?1500:2200,v=null,Ee=0,q=0,Ae=0,te=[[0,0,0],[0,0,0],[0,0,0]],Oe=new Float32Array(9),ot=(t,r,l)=>{let s=N(t,r,l),o=K.get(s);return o||(o={z:t,x:r,y:l,state:"new",used:0},K.set(s,o)),o};async function at(t){t.state="loading",be++;try{let{data:r}=await Le(ue,H.key,t.z,t.x,t.y);if(z)return;if(!r){t.state="empty";return}let l=await createImageBitmap(new Blob([r]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(z)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,l),l.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",le++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{be--,z||b.triggerRepaint()}}function He(t,r,l){let s=ot(t,r,l);if(s.used=D,s.state==="ready")return s;if((s.state==="new"||s.state==="error"&&performance.now()>s.retryAt)&&be<4&&at(s),s.state==="empty"&&t>(H.source.minzoom??0))return He(t-1,r>>1,l>>1);for(let o=t-1;o>=(H.source.minzoom??0);o--){let f=K.get(N(o,r>>t-o,l>>t-o));if(f&&f.state==="ready")return f.used=D,f}return null}let rt=(H?.source.parts||[]).filter(t=>t.tiles).map(t=>({lo:t.minzoom,hi:t.maxzoom,z:+t.tiles[0].split("/")[0],has:new Set(t.tiles)})),lt=(t,r,l)=>{let s=rt.filter(o=>t>=o.lo&&t<=o.hi);return!s.length||s.some(o=>o.has.has(`${o.z}/${r>>t-o.z}/${l>>t-o.z}`))},Ue=(t,r,l,s,o)=>t[o]*r+t[4+o]*l+t[8+o]*s+t[12+o];function nt(t,r,l,s,o){let f=0,T=0,u=0,p=0;for(let i=0;i<8;i++){let x=i&1?s:r,_=i&2?o:l,m=i&4?560:0,a=Ue(t,x,_,m,3),n=Ue(t,x,_,m,0),c=Ue(t,x,_,m,1);n<-a&&f++,n>a&&T++,c<-a&&p++,c>a&&u++}return f===8||T===8||u===8||p===8}function it(t,r,l,s){let o=H.source.minzoom??0,f=H.source.maxzoom??16,T=[];if(l.z>f)return[[l.z,l.x,l.y]];let u=G?2.2:1.6,p=l.z>=k?f:Math.min(f,Math.max(o,l.z)),i=(x,_,m)=>{let a=1/2**x,n=_*a,c=m*a;if(nt(t,n,c,n+a,c+a))return;let d=l.unit*l.extent*2**l.z,h=Math.max(n-r[0],0,r[0]-n-a)*d,y=Math.max(c-r[1],0,r[1]-c-a)*d,g=Math.max(30,Math.hypot(h,y,Math.max(0,r[2]-120)));if(x<p&&(x<o||a*d/512*s/g>u)&&lt(x+1,_*2,m*2)){for(let R=0;R<4;R++)i(x+1,_*2+(R&1),m*2+(R>>1));return}T.push([x,_,m])};return i(l.z,l.x,l.y),T}let Te=t=>(t+180)/360,we=t=>{let r=t*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2},Fe=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,ne=Te(I[0]),ie=Te(I[2]),se=we(I[3]),fe=we(I[1]),Xe=null,st=()=>Xe||(Xe=ft());async function ft(){xe=await import("./mesh-worker.AOL57TXD.js");let t=null;if(E.looksUrl)try{let r=await fetch(E.looksUrl);r.ok&&(t=(await r.json()).looks)}catch{}t&&xe.setLooks(t);try{let r=(navigator.hardwareConcurrency||4)>4?2:1;for(let l=0;l<r;l++){let s=new Worker(xe.selfUrl,{type:"module"});s.onmessage=o=>{let f=re.get(o.data.id);f&&(re.delete(o.data.id),f(o.data))},s.onerror=()=>{C=C.filter(o=>o!==s);for(let[o,f]of re)re.delete(o),f({error:"Worker 起不来"})},t&&s.postMessage({type:"looks",looks:t}),C.push(s)}}catch{C=[]}}function ct(t,r){return C.length?new Promise(l=>{let s=++Je;re.set(s,l),C[s%C.length].postMessage({id:s,bytes:t,opts:r},[t])}):Promise.resolve().then(()=>xe.buildTile(new Uint8Array(t),r)||{empty:!0})}async function Pe(t){t.state="loading",Y++;try{await st();let{data:r}=await Le(ue,_e,t.z,t.x,t.y);if(z)return;if(!r){t.state="empty";return}let l=Fe((t.y+.5)/2**t.z),s=ze*Math.cos(l*Math.PI/180)/2**t.z,o=await ct(r.slice(0),{layer:"buildings",unit:s/4096,ground:Z});if(z||t.state!=="loading")return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=s/o.extent;let f=(T,u,p)=>T.forEach(([i,x,_,m])=>{e.enableVertexAttribArray(i),e.vertexAttribPointer(i,x,_,!1,u,m),e.vertexAttribDivisor(i,p)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,$),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),f([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22],...o.ws>28?[[9,1,e.SHORT,28]]:[]],o.ws,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,o.ws,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),f([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10],...o.rs>12?[[9,1,e.SHORT,12]]:[]],o.rs,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1024,o.lookRows,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(o.looks)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,oe+=t.bytes,t.sel=ve!=null?Ne(t,ve):-1,t.state="ready",Ee++}catch(r){t.state="error",t.retryAt=performance.now()+4e3,E.onError?.(r)}finally{Y--,z||b.triggerRepaint()}}function Ne(t,r){return t.ids||(t.ids=new Map,t.buildings.forEach((l,s)=>{l.id!=null&&t.ids.set(l.id,s)})),t.ids.get(r)??-1}function De(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),t.dl&&e.deleteTexture(t.dl),t.dl=null,oe-=t.bytes,Ee++),t.wvao=null,t.state="gone"}let Me=(t,r,l)=>{let s=N(t,r,l),o=U.get(s);return o||(o={z:t,x:r,y:l,state:"new",used:0},U.set(s,o)),o};function ut(t){let r=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],l=[-t[12],-t[13],-t[15]],s=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=s(r);return o?[0,1,2].map(f=>s(r.map((T,u)=>{let p=T.slice();return p[f]=l[u],p}))/o):[.5,.5,.1]}function _t(t,r,l){let s=[],o=ze*Math.cos(Fe(Math.min(1,Math.max(0,r[1])))*Math.PI/180),f=(p,i,x,_,m)=>{let a=0,n=0,c=0,d=0,h=0;for(let y=0;y<8;y++){let g=y&1?x:p,R=y&2?_:i,w=y&4?m:0,A=t[0]*g+t[4]*R+t[8]*w+t[12],W=t[1]*g+t[5]*R+t[9]*w+t[13],X=t[3]*g+t[7]*R+t[11]*w+t[15];X<=0&&h++,A<-X&&a++,A>X&&n++,W<-X&&c++,W>X&&d++}return h===8||a===8||n===8||c===8||d===8},T=(p,i,x)=>{let _=1/2**p,m=i*_,a=x*_,n=m+_,c=a+_;if(n<ne||m>ie||c<se||a>fe||f(m,a,n,c,600))return;let d=Math.max(m-r[0],0,r[0]-n),h=Math.max(a-r[1],0,r[1]-c),y=Math.hypot(d*o,h*o,r[2]),g=_*o/Math.max(y,1)*l;if(p<k&&g>Qe*O*(j?2.4:1)){for(let R=0;R<4;R++)T(p+1,i*2+(R&1),x*2+(R>>1));return}s.push({t:Me(p,i,x),d:y})},u=2**L;for(let p=Math.floor(ne*u);p<=Math.floor(ie*u);p++)for(let i=Math.floor(se*u);i<=Math.floor(fe*u);i++)T(L,p,i);return s}function xt(t,r,l){let s=1/2**r.z,o=s/r.extent,f=r.x*s,T=r.y*s;for(let u=0;u<4;u++)l[u]=t[u]*o,l[4+u]=t[4+u]*o,l[8+u]=t[8+u],l[12+u]=t[u]*f+t[4+u]*T+t[12+u];return l}let B=new Float32Array(16),Ge=t=>Q?[t[0],t[1],Math.max(20,t[2]-Q)]:t;function qe(t,r,l,s){let o=0,f=e.drawingBufferHeight/2/Math.tan((b.getVerticalFieldOfView?.()||36.87)*Math.PI/360);ge=0;for(let T of["wall","roof"]){let u=!l&&ae?.progs[T]||V[T+(l?"Pick":"")];e.useProgram(u.p),s?.(u),e.vertexAttrib1f(9,0),e.uniform1f(u.u.u_skirt,Z?Ye:0),e.frontFace(T==="wall"!=!!E.cw?e.CW:e.CCW);for(let p=0;p<S.length;p++){let{t:i,clip:x}=S[p];if(e.uniformMatrix4fv(u.u.u_matrix,!1,xt(t,i,B)),e.uniform1f(u.u.u_unit,i.unit),l)e.uniform1f(u.u.u_slot,p+1);else{let _=i.unit*i.extent*2**i.z;if(e.uniform3f(u.u.u_cam,(r[0]-i.x/2**i.z)*_,(r[1]-i.y/2**i.z)*_,r[2]),e.uniform1f(u.u.u_selected,ve==null?-1:i.sel>=0?i.sel:-2),ae?.tile(u,i),q>0){let m=(i.x/2**i.z-v.cx)*_,a=(i.y/2**i.z-v.cy)*_,n=te.map(c=>(c[0]*m+c[1]*a-c[2]*v.z)*.5+.5);e.uniform3f(u.u.u_shO,n[0],n[1],n[2])}}if(e.uniform4f(u.u.u_clip,x[0]*i.unit,x[1]*i.unit,x[2]*i.unit,x[3]*i.unit),T==="wall"){if(l||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,i.look),e.uniform1i(u.u.u_look,1)),e.bindVertexArray(i.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.nWalls),o+=i.nWalls*2,!l&&he&&i.z>=k-(G?0:1)){for(let _ of[1,2])e.uniform1f(u.u.u_mode,_),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.nWalls);e.uniform1f(u.u.u_mode,0)}continue}if(e.bindVertexArray(i.rvao),o+=i.count/3,l||!H||j||i.z<(H.source.minzoom??0)){l||e.uniform1f(u.u.u_hasTex,0),e.drawElements(e.TRIANGLES,i.count,e.UNSIGNED_INT,0);continue}for(let[_,m,a]of it(t,Ge(r),i,f)){let n=2**(_-i.z),c=i.extent/n,d=m-i.x*n,h=a-i.y*n,y=Math.max(x[0],n>1?d*c:-1e9),g=Math.max(x[1],n>1?h*c:-1e9),R=Math.min(x[2],n>1?(d+1)*c:1e9),w=Math.min(x[3],n>1?(h+1)*c:1e9);if(R<=y||w<=g)continue;let A=Math.max(0,_-(H.source.maxzoom??16)),W=He(_-A,m>>A,a>>A);if(W){let X=2**(i.z-W.z);e.uniform3f(u.u.u_uv,(W.x*X-i.x)*i.extent,(W.y*X-i.y)*i.extent,i.extent*X),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,W.tex),e.uniform1i(u.u.u_roofTex,0),e.uniform1f(u.u.u_hasTex,1)}else e.uniform1f(u.u.u_hasTex,0);n>1&&e.uniform4f(u.u.u_clip,y*i.unit,g*i.unit,R*i.unit,w*i.unit),ge++,e.drawElements(e.TRIANGLES,i.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function mt(t,r,l){let s=t-l,o=t+l,f=r-l,T=r+l,u=(x,_,m,a)=>{let n=1/2**x,c=_*n,d=m*n;if(c>o||c+n<s||d>T||d+n<f||c+n<ne||c>ie||d+n<se||d>fe)return!0;let h=U.get(N(x,_,m)),y=!!h&&h.state==="ready";if(x<k){let g=[],R=[];for(let w=0;w<4;w++)u(x+1,_*2+(w&1),m*2+(w>>1),g)||R.push(w);if(R.length<4){for(let w of g)a.push(w);if(y){let w=h.extent/2;for(let A of R)a.push({t:h,clip:[(A&1)*w,(A>>1)*w,(A&1)*w+w,(A>>1)*w+w]})}return!0}}return y?(a.push({t:h,clip:[-1,-1,h.extent+1,h.extent+1]}),!0):!!h&&h.state==="empty"},p=[],i=2**L;for(let x=Math.floor(Math.max(s,ne)*i);x<=Math.floor(Math.min(o,ie)*i);x++)for(let _=Math.floor(Math.max(f,se)*i);_<=Math.floor(Math.min(T,fe)*i);_++)u(L,x,_,p);return p}function vt(t,r,l,s){v.full||(e.bindTexture(e.TEXTURE_2D,v.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,ee,ee,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.bindTexture(e.TEXTURE_2D,null),v.full=!0,v.attach=!0);let o=pe.sun,f=Math.hypot(o[0],o[1])||1,T=[-o[1]/f,o[0]/f,0],u=[o[1]*T[2]-o[2]*T[1],o[2]*T[0]-o[0]*T[2],o[0]*T[1]-o[1]*T[0]],p=l+700;for(let a=0;a<3;a++)te[0][a]=T[a]/l,te[1][a]=u[a]/l,te[2][a]=-o[a]/p;for(let a=0;a<3;a++)for(let n=0;n<3;n++)Oe[n*3+a]=te[a][n]*.5;Object.assign(v,{cx:t,cy:r,z:Q,R:l,D:p,stamp:Ee,sun:o,at:performance.now(),ok:!0});let i=mt(t,r,l*1.45/s),x=e.getParameter(e.FRAMEBUFFER_BINDING),_=e.getParameter(e.VIEWPORT),m=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,v.f),e.viewport(0,0,ee,ee),e.depthRange(0,1),v.attach&&(v.attach=!1,e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,v.tex,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.5,3);for(let a of["wall","roof"]){let n=V[a+"Pick"];e.useProgram(n.p),e.uniform1f(n.u.u_slot,0),e.vertexAttrib1f(9,0),e.uniform1f(n.u.u_skirt,Z?Ye:0);for(let{t:c,clip:d}of i){c.used=D;let h=c.unit,y=h*c.extent*2**c.z,g=(c.x/2**c.z-t)*y,R=(c.y/2**c.z-r)*y;for(let w=0;w<3;w++){let A=te[w];B[w]=A[0]*h,B[4+w]=A[1]*h,B[8+w]=A[2],B[12+w]=A[0]*g+A[1]*R-A[2]*Q}B[3]=B[7]=B[11]=0,B[15]=1,e.uniformMatrix4fv(n.u.u_matrix,!1,B),e.uniform1f(n.u.u_unit,h),e.uniform4f(n.u.u_clip,d[0]*h,d[1]*h,d[2]*h,d[3]*h),a==="wall"?(e.bindVertexArray(c.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.nWalls)):(e.bindVertexArray(c.rvao),e.drawElements(e.TRIANGLES,c.count,e.UNSIGNED_INT,0))}}e.bindVertexArray(null),e.disable(e.POLYGON_OFFSET_FILL),e.bindFramebuffer(e.FRAMEBUFFER,x),e.viewport(_[0],_[1],_[2],_[3]),e.depthRange(m[0],m[1]),F.shadowTiles=i.length,F.shadowDraws=(F.shadowDraws||0)+1}function dt(t,r,l){M||(M={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,M.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,M.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let s=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,M.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,M.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let T=b.getCanvas().clientWidth,u=b.getCanvas().clientHeight,p=t.x/T*2-1,i=1-t.y/u*2,x=new Array(16);for(let m=0;m<4;m++){let a=r[m*4],n=r[m*4+1],c=r[m*4+3];x[m*4]=T*(a-p*c),x[m*4+1]=u*(n-i*c),x[m*4+2]=r[m*4+2],x[m*4+3]=c}qe(x,l,!0);let _=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,_),e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),_[2]>0&&S[_[2]-1]){let m=S[_[2]-1].t,a=m.buildings[_[0]+_[1]*256];if(a)return{tile:m,building:a}}return null}return{layer:{id:E.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,r){e=r;let[l,s]=[Ke,$e].map(ye);V={wall:ce(e,l,Se),roof:ce(e,s,Se),wallPick:ce(e,l,je),roofPick:ce(e,s,je)},$=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,$),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);try{v={f:e.createFramebuffer(),tex:e.createTexture(),full:!1,ok:!1,cx:0,cy:0,R:0,at:0};let o=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,v.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,1,1,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,v.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,v.tex,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),v.can=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,o),e.bindTexture(e.TEXTURE_2D,null)}catch{v=null}},onRemove(){z=!0;for(let t of U.values())De(t);U.clear();for(let t of K.values())t.tex&&e.deleteTexture(t.tex);if(K.clear(),C.forEach(t=>t.terminate()),C=[],M&&(e.deleteFramebuffer(M.f),e.deleteRenderbuffer(M.d),e.deleteTexture(M.c),M=null),v&&(e.deleteFramebuffer(v.f),e.deleteTexture(v.tex),v=null),clearTimeout(Ae),V){for(let t of Object.values(V))e.deleteProgram(t.p);V=null}$&&(e.deleteBuffer($),$=null)},render(t,r){if(z||!V)return;D++;let l=r.modelViewProjectionMatrix,s=512*2**b.getZoom(),o=new Array(16);for(let a=0;a<4;a++)o[a]=l[a]*s,o[4+a]=l[4+a]*s,o[8+a]=l[8+a],o[12+a]=l[12+a];let f=ut(o);ae?.frame(o,f);let u=(b.getCanvas().clientHeight||800)/2/Math.tan((r.fov||.6435)/2);Q=Z&&b.getCenterElevation?.()||0;let p=_t(o,Ge(f),u);S=[],p.sort((a,n)=>a.d-n.d);let i=performance.now(),_=(b.isMoving()&&b.isZooming()?0:4)-Y;for(let{t:a}of p){if(a.used=D,(a.state==="new"||a.state==="error"&&i>a.retryAt)&&_>0&&(_--,Pe(a)),a.state==="ready"){S.push({t:a,clip:[-1,-1,a.extent+1,a.extent+1]});continue}if(a.state!=="empty")for(let n=a.z-1;n>=L;n--){let c=a.z-n,d=U.get(N(n,a.x>>c,a.y>>c));if(!d||d.state!=="ready")continue;let h=d.extent/2**c,y=(a.x-(d.x<<c))*h,g=(a.y-(d.y<<c))*h;d.used=D,S.push({t:d,clip:[y,g,y+h,g+h]});break}}if(D===1||D%120===0){let a=2**L;for(let n=Math.floor(ne*a);n<=Math.floor(ie*a);n++)for(let c=Math.floor(se*a);c<=Math.floor(fe*a);c++){let d=Me(L,n,c);d.keep=!0,d.state==="new"&&Pe(d)}}if(S.length>250&&(S.length=250),q=0,v&&v.can&&he>0&&!Re&&!j&&!ae?.past){let a=b.getCenter(),n=Te(a.lng),c=we(a.lat),d=ze*Math.cos(a.lat*Math.PI/180),h=Math.hypot((f[0]-n)*d,(f[1]-c)*d,f[2]-Q),y=Math.min(tt,Math.max(350,h*1.15)),g=1-Math.min(1,Math.max(0,(h-4200)/1800));if(g>0){let R=!v.ok||v.sun!==pe.sun||Math.hypot(n-v.cx,c-v.cy)*d>v.R*.2||y>v.R*1.3||y<v.R*.62;if(R||v.stamp!==Ee)if(!v.ok||i-v.at>(R?120:300))try{vt(n,c,y,d)}catch(w){v.can=!1,E.onError?.(w)}else clearTimeout(Ae),Ae=setTimeout(()=>!z&&b.triggerRepaint(),150);v.ok&&v.can&&(q=g)}}if(F.shadow=q,e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(E.cw?e.CW:e.CCW),J){let a=J;J=null;let n=null;try{n=dt(a,o,f)}catch(c){E.onError?.(c)}a.done(n)}let m=f[2];if(v&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,v.tex)),de=qe(o,f,!1,a=>{Ve(e,a.u,pe,m),e.uniform1f(a.u.u_detail,he),e.uniform1i(a.u.u_shTex,2),e.uniform4f(a.u.u_shP,q,q>0?2*v.R/ee:0,q>0?.35/v.D:0,1/ee),q>0&&e.uniformMatrix3fv(a.u.u_shM,!1,Oe)}),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),le>Ce&&D%20===0){let a=[...K.values()].filter(n=>n.tex&&n.used<D-2).sort((n,c)=>n.used-c.used);for(let n of a){if(le<=Ce*.8)break;e.deleteTexture(n.tex),n.tex=null,K.delete(N(n.z,n.x,n.y)),le--}}if(e.disable(e.CULL_FACE),de>ke&&O<2.5?O*=1.12:de<ke*.6&&O>me&&(O=Math.max(me,O/1.06)),oe>Be&&D%30===0){let a=[...U.values()].filter(n=>n.wvao&&!n.keep&&n.used<D-2).sort((n,c)=>n.used-c.used);for(let n of a){if(oe<Be*.8)break;De(n),U.delete(N(n.z,n.x,n.y))}}if(F.want=p.length,F.f64=l instanceof Float64Array,j){let a=performance.now()-et;a>1500&&Y===0&&!b.isMoving()&&b.loaded()||a>9e3?(j=!1,b.triggerRepaint()):Y===0&&setTimeout(()=>!z&&b.triggerRepaint(),400)}F.tex=le,F.roofDraws=ge,F.warm=j,F.tiles=S.length,F.tris=de,F.loading=Y,F.mb=oe/1048576,F.bias=O}},state:F,setGround(t){if(Z!==!!t){Z=!!t;for(let r of U.values())De(r);U.clear(),D=0,b.triggerRepaint()}},setNight(t){Re=t,pe=Ie(E.city,{night:Re}),b.triggerRepaint()},setDetail(t){he=t,me=t?1:1.45,O=Math.max(O,me),b.triggerRepaint()},pick(t){return new Promise(r=>{J={x:t.x,y:t.y,done:l=>{if(!l)return r(null);let s=l.tile,o=l.building,f=1/2**s.z;r({id:o.id,props:o.props,height:o.h,lngLat:[(s.x+o.cx/s.extent)*f*360-180,Fe((s.y+o.cy/s.extent)*f)],z:s.z})}},b.triggerRepaint(),setTimeout(()=>{J&&(J=null,r(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=k)return t.props;let r=2**k,l=Me(k,Math.floor(Te(t.lngLat[0])*r),Math.floor(we(t.lngLat[1])*r));l.state==="new"&&Pe(l);for(let o=0;o<50&&(l.state==="loading"||l.state==="new");o++)await new Promise(f=>setTimeout(f,100));if(l.state!=="ready")return t.props;let s=Ne(l,t.id);return s>=0?{...t.props,...l.buildings[s].props}:t.props},setSelected(t){ve=t;for(let r of U.values())r.state==="ready"&&(r.sel=t!=null?Ne(r,t):-1);b.triggerRepaint()},busy:()=>Y>0,setTint(t){ae=t?t(e,{WALL_VERT:ye(Ke),ROOF_VERT:ye($e),FRAG:Se,program:ce}):null,b.triggerRepaint()}}}export{Tt as createCity3D};
