import{d as Ae}from"./chunk.2VRRUNFM.js";import{b as Ue,c as Be,d as ke}from"./chunk.6JFJCYU4.js";var Fe=40075016686e-3,Ce=28,lt=12,Xe=`#version 300 es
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
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
void main() {
  v_col = a_col; v_lo = a_lt.x * 0.1; v_tuv = vec2(0.0);
  float cx = u_mode > 1.5 ? 1.0 - a_corner.x : a_corner.x;
  vec2 e = a_ab.zw - a_ab.xy, p = a_ab.xy + e * cx, nn = normalize(vec2(e.y, -e.x) + vec2(1e-6, 0.0)); // 朝外的法线（外环面积为正，朝外是 (dy, -dx)）
  float lo = a_lt.x * 0.1, top = a_lt.y * 0.1, len = length(e) * u_unit;
  // 女儿墙：墙顶比屋面高出一截（每栋楼高度不一样，机房只有一道窄边，矮于两米的台阶不做）
  float par = top - lo < 2.0 ? 0.0 : a_km.x == 3.0 ? 0.22 : 0.55 + 0.5 * fract(a_fs.y * 0.0731);
  float z = mix(lo, top + par, a_corner.y);
  v_n = vec3(nn, 0.0);
  if (u_mode > 0.5) {
    if (par == 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float th = 0.28 / u_unit;
    if (u_mode < 1.5) { p -= nn * th * a_corner.y; z = top + par; v_n = vec3(0.0, 0.0, 1.0); }
    else { p -= nn * th; z = mix(top, top + par, a_corner.y); v_n = vec3(-nn, 0.0); }
  }
  v_p = vec3(p * u_unit, z);
  v_uv = vec2(mix(a_u.x, a_u.y, cx) / 64.0, z); v_top = top + par;
  v_dist = vec2(min(25.5, a_d.x * 0.1 + a_corner.x * len), min(25.5, a_d.y * 0.1 + (1.0 - a_corner.x) * len));
  float gf = floor(a_km.y / 16.0);
  // 两块的墙叠在同一个平面上时（数据里共用边没对齐），让高的那块往里缩几厘米，矮的在前面，不会互相抢出雪花点
  p -= nn * (a_lt.y * 0.00002 / u_unit);
  v_par = vec4(u_mode > 0.5 ? 4.0 : a_km.x, a_km.y - gf * 16.0, gf, a_fs.y / 255.0);
  v_floorH = a_fs.x * 0.02; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(p, z, 1.0);
}`,He=`#version 300 es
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
  float has = step(128.0, a_ms.x), m1 = a_ms.x - has * 128.0, rs = step(64.0, m1), mat = m1 - rs * 64.0; // rs：屋顶机房的顶
  v_col = vec4(floor(a_rc / 2048.0) / 31.0, mod(floor(a_rc / 32.0), 64.0) / 63.0, mod(a_rc, 32.0) / 31.0, has); // 这块屋顶在航拍里的平均色
  float z = a_z * 0.1;
  v_p = vec3(a_pos * u_unit, z); v_uv = vec2(0.0, z); v_top = z; v_dist = vec2(0.0);
  v_n = vec3(0.0, 0.0, 1.0); v_par = vec4(1.0, mat, rs, a_ms.y / 255.0); v_floorH = 3.0; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(a_pos, z, 1.0);
}`,Ge=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp sampler2D u_look;
uniform highp sampler2DShadow u_shTex; uniform mat3 u_shM; uniform vec3 u_shO; uniform vec4 u_shP; // u_shP：强度｜深度图一格多少米｜深度偏移｜一格占贴图的多少
out vec4 o;
${Be}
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
      // 照片比这块屋顶的平均色暗很多的地方（邻楼的影子、错位露出来的街面和墙）收回平均色，屋顶边上不再有黑边黑角
      // 收回去的那部分按算出来的影子压暗：真被邻楼挡住的地方影子还在，位置跟楼对得上
      if (v_col.a > .5) { float dk = smoothstep(.66, .40, lm / max(dot(v_col.rgb, vec3(.3,.59,.11)), .08)) * .88; if (dk > .01) col = mix(col, v_col.rgb * mix(SHADE, vec3(1.), sunlit(v_p, N)), dk); }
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
  }
  if (v_bldg == u_selected) {                                  // 选中的楼：整栋提亮，叠暖橙，墙边和楼顶描一道亮边，窗和墙还看得见
    float px = max(fwidth(v_uv.x) + fwidth(v_uv.y), .02), rim = kind == 1. ? 0. : 1. - smoothstep(px * 1.1, px * 2.6, min(min(v_dist.x, v_dist.y), v_top - v_uv.y));
    col = mix(mix(col, vec3(1.,.54,.14), .46) * 1.16 + vec3(.10,.04,0.), vec3(1.,.94,.74), rim * .9);
  } else if (u_selected != -1.) col *= .82;                    // 别的楼压暗一点，点中的更显眼
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`,Oe=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function Ee(T,R,ie){let se=(z,U)=>{let D=T.createShader(z);if(T.shaderSource(D,U),T.compileShader(D),!T.getShaderParameter(D,T.COMPILE_STATUS))throw new Error("着色器编译不过："+T.getShaderInfoLog(D));return D},N=T.createProgram();if(T.attachShader(N,se(T.VERTEX_SHADER,R)),T.attachShader(N,se(T.FRAGMENT_SHADER,ie)),T.linkProgram(N),!T.getProgramParameter(N,T.LINK_STATUS))throw new Error("着色器链接不过："+T.getProgramInfoLog(N));let I={},C=T.getProgramParameter(N,T.ACTIVE_UNIFORMS);for(let z=0;z<C;z++){let U=T.getActiveUniform(N,z);I[U.name]=T.getUniformLocation(N,U.name)}return{p:N,u:I}}function ft(T){let{map:R,cityId:ie,sourceKey:se,source:N}=T,I=N.minzoom??12,C=N.maxzoom??15,z=N.bounds||T.bounds,U=new Map,D=(t,r,i)=>`${t}/${r}/${i}`,O=matchMedia("(pointer: coarse)").matches,Ne=(O?110:260)*1048576,De=O?15e5:32e5,qe=O?980:760,e=null,q=null,Y=null,P=null,X=[],fe=null,We=0,W=0,J=0,M=0,Ve=performance.now(),K=!0,H=1,ce=1,Te=!1,ue=null,j=null,S=!1,B=[],_e=0,ee=new Map,F={tiles:0,tris:0,loading:0,mb:0},xe=Ue(T.city,{night:!1}),me=1,Z=T.roofSource||null,V=new Map,Pe=O?36:110,he=0,te=0,$=O?1024:2048,Ye=O?1500:2200,m=null,ve=0,G=0,we=0,L=[[0,0,0],[0,0,0],[0,0,0]],Me=new Float32Array(9),Ke=(t,r,i)=>{let s=D(t,r,i),o=V.get(s);return o||(o={z:t,x:r,y:i,state:"new",used:0},V.set(s,o)),o};async function je(t){t.state="loading",he++;try{let{data:r}=await Ae(ie,Z.key,t.z,t.x,t.y);if(S)return;if(!r){t.state="empty";return}let i=await createImageBitmap(new Blob([r]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(S)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),i.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",te++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{he--,S||R.triggerRepaint()}}function Le(t,r,i){let s=Ke(t,r,i);if(s.used=M,s.state==="ready")return s;(s.state==="new"||s.state==="error"&&performance.now()>s.retryAt)&&he<3&&je(s);for(let o=t-1;o>=(Z.source.minzoom??0);o--){let f=V.get(D(o,r>>t-o,i>>t-o));if(f&&f.state==="ready")return f.used=M,f}return null}let pe=t=>(t+180)/360,de=t=>{let r=t*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2},ye=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,oe=pe(z[0]),ae=pe(z[2]),re=de(z[3]),le=de(z[1]),Ie=null,Ze=()=>Ie||(Ie=$e());async function $e(){fe=await import("./mesh-worker.2OMAC3JG.js");let t=null;if(T.looksUrl)try{let r=await fetch(T.looksUrl);r.ok&&(t=(await r.json()).looks)}catch{}t&&fe.setLooks(t);try{let r=(navigator.hardwareConcurrency||4)>4?2:1;for(let i=0;i<r;i++){let s=new Worker(fe.selfUrl,{type:"module"});s.onmessage=o=>{let f=ee.get(o.data.id);f&&(ee.delete(o.data.id),f(o.data))},s.onerror=()=>{X=X.filter(o=>o!==s);for(let[o,f]of ee)ee.delete(o),f({error:"Worker 起不来"})},t&&s.postMessage({type:"looks",looks:t}),X.push(s)}}catch{X=[]}}function Qe(t,r){return X.length?new Promise(i=>{let s=++We;ee.set(s,i),X[s%X.length].postMessage({id:s,bytes:t,opts:r},[t])}):Promise.resolve().then(()=>fe.buildTile(new Uint8Array(t),r)||{empty:!0})}async function Re(t){t.state="loading",W++;try{await Ze();let{data:r}=await Ae(ie,se,t.z,t.x,t.y);if(S)return;if(!r){t.state="empty";return}let i=ye((t.y+.5)/2**t.z),s=Fe*Math.cos(i*Math.PI/180)/2**t.z,o=await Qe(r.slice(0),{layer:"buildings",unit:s/4096});if(S)return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=s/o.extent;let f=(_,v,l)=>_.forEach(([p,y,E,d])=>{e.enableVertexAttribArray(p),e.vertexAttribPointer(p,y,E,!1,v,d),e.vertexAttribDivisor(p,l)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,Y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),f([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22]],Ce,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,Ce,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),f([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10]],lt,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1024,o.lookRows,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(o.looks)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,J+=t.bytes,t.sel=ue!=null?be(t,ue):-1,t.state="ready",ve++}catch(r){t.state="error",t.retryAt=performance.now()+4e3,T.onError?.(r)}finally{W--,S||R.triggerRepaint()}}function be(t,r){return t.ids||(t.ids=new Map,t.buildings.forEach((i,s)=>{i.id!=null&&t.ids.set(i.id,s)})),t.ids.get(r)??-1}function ze(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),J-=t.bytes,ve++),t.wvao=null,t.state="gone"}let ge=(t,r,i)=>{let s=D(t,r,i),o=U.get(s);return o||(o={z:t,x:r,y:i,state:"new",used:0},U.set(s,o)),o};function Je(t){let r=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],i=[-t[12],-t[13],-t[15]],s=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=s(r);return o?[0,1,2].map(f=>s(r.map((_,v)=>{let l=_.slice();return l[f]=i[v],l}))/o):[.5,.5,.1]}function et(t,r,i){let s=[],o=Fe*Math.cos(ye(Math.min(1,Math.max(0,r[1])))*Math.PI/180),f=(l,p,y,E,d)=>{let a=0,n=0,c=0,u=0,x=0;for(let w=0;w<8;w++){let g=w&1?y:l,b=w&2?E:p,h=w&4?d:0,A=t[0]*g+t[4]*b+t[8]*h+t[12],Q=t[1]*g+t[5]*b+t[9]*h+t[13],ne=t[3]*g+t[7]*b+t[11]*h+t[15];ne<=0&&x++,A<-ne&&a++,A>ne&&n++,Q<-ne&&c++,Q>ne&&u++}return x===8||a===8||n===8||c===8||u===8},_=(l,p,y)=>{let E=1/2**l,d=p*E,a=y*E,n=d+E,c=a+E;if(n<oe||d>ae||c<re||a>le||f(d,a,n,c,600))return;let u=Math.max(d-r[0],0,r[0]-n),x=Math.max(a-r[1],0,r[1]-c),w=Math.hypot(u*o,x*o,r[2]),g=E*o/Math.max(w,1)*i;if(l<C&&g>qe*H*(K?2.4:1)){for(let b=0;b<4;b++)_(l+1,p*2+(b&1),y*2+(b>>1));return}s.push({t:ge(l,p,y),d:w})},v=2**I;for(let l=Math.floor(oe*v);l<=Math.floor(ae*v);l++)for(let p=Math.floor(re*v);p<=Math.floor(le*v);p++)_(I,l,p);return s}function tt(t,r,i){let s=1/2**r.z,o=s/r.extent,f=r.x*s,_=r.y*s;for(let v=0;v<4;v++)i[v]=t[v]*o,i[4+v]=t[4+v]*o,i[8+v]=t[8+v],i[12+v]=t[v]*f+t[4+v]*_+t[12+v];return i}let k=new Float32Array(16);function Se(t,r,i,s){let o=0;for(let f of["wall","roof"]){let _=q[f+(i?"Pick":"")];e.useProgram(_.p),s?.(_),e.frontFace(f==="wall"!=!!T.cw?e.CW:e.CCW);for(let v=0;v<B.length;v++){let{t:l,clip:p}=B[v];if(e.uniformMatrix4fv(_.u.u_matrix,!1,tt(t,l,k)),e.uniform1f(_.u.u_unit,l.unit),i)e.uniform1f(_.u.u_slot,v+1);else{let u=l.unit*l.extent*2**l.z;if(e.uniform3f(_.u.u_cam,(r[0]-l.x/2**l.z)*u,(r[1]-l.y/2**l.z)*u,r[2]),e.uniform1f(_.u.u_selected,ue==null?-1:l.sel>=0?l.sel:-2),G>0){let x=(l.x/2**l.z-m.cx)*u,w=(l.y/2**l.z-m.cy)*u;e.uniform3f(_.u.u_shO,(L[0][0]*x+L[0][1]*w)*.5+.5,(L[1][0]*x+L[1][1]*w)*.5+.5,(L[2][0]*x+L[2][1]*w)*.5+.5)}}if(e.uniform4f(_.u.u_clip,p[0]*l.unit,p[1]*l.unit,p[2]*l.unit,p[3]*l.unit),f==="wall"){if(i||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.look),e.uniform1i(_.u.u_look,1)),e.bindVertexArray(l.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l.nWalls),o+=l.nWalls*2,!i&&me&&l.z>=C-(O?0:1)){for(let u of[1,2])e.uniform1f(_.u.u_mode,u),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l.nWalls);e.uniform1f(_.u.u_mode,0)}continue}if(e.bindVertexArray(l.rvao),o+=l.count/3,i||!Z||K||l.z<(Z.source.minzoom??0)){i||e.uniform1f(_.u.u_hasTex,0),e.drawElements(e.TRIANGLES,l.count,e.UNSIGNED_INT,0);continue}let y=Z.source.minzoom??0,E=Z.source.maxzoom??16,d=Math.max(y,Math.min(E,l.z+(l.z>=C?1:0))),a=d-l.z,n=a>0?2**a:1,c=l.extent/n;for(let u=0;u<n;u++)for(let x=0;x<n;x++){let w=Math.max(p[0],u*c),g=Math.max(p[1],x*c),b=Math.min(p[2],(u+1)*c),h=Math.min(p[3],(x+1)*c);if(n>1&&(b<=w||h<=g))continue;let A=a>0?Le(d,l.x*n+u,l.y*n+x):Le(d,l.x>>-a,l.y>>-a);if(A){let Q=2**(l.z-A.z);e.uniform3f(_.u.u_uv,(A.x*Q-l.x)*l.extent,(A.y*Q-l.y)*l.extent,l.extent*Q),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,A.tex),e.uniform1i(_.u.u_roofTex,0),e.uniform1f(_.u.u_hasTex,1)}else e.uniform1f(_.u.u_hasTex,0);n>1&&e.uniform4f(_.u.u_clip,w*l.unit,g*l.unit,b*l.unit,h*l.unit),e.drawElements(e.TRIANGLES,l.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function ot(t,r,i){let s=t-i,o=t+i,f=r-i,_=r+i,v=(y,E,d,a)=>{let n=1/2**y,c=E*n,u=d*n;if(c>o||c+n<s||u>_||u+n<f||c+n<oe||c>ae||u+n<re||u>le)return!0;let x=U.get(D(y,E,d)),w=!!x&&x.state==="ready";if(y<C){let g=[],b=[];for(let h=0;h<4;h++)v(y+1,E*2+(h&1),d*2+(h>>1),g)||b.push(h);if(b.length<4){for(let h of g)a.push(h);if(w){let h=x.extent/2;for(let A of b)a.push({t:x,clip:[(A&1)*h,(A>>1)*h,(A&1)*h+h,(A>>1)*h+h]})}return!0}}return w?(a.push({t:x,clip:[-1,-1,x.extent+1,x.extent+1]}),!0):!!x&&x.state==="empty"},l=[],p=2**I;for(let y=Math.floor(Math.max(s,oe)*p);y<=Math.floor(Math.min(o,ae)*p);y++)for(let E=Math.floor(Math.max(f,re)*p);E<=Math.floor(Math.min(_,le)*p);E++)v(I,y,E,l);return l}function at(t,r,i,s){m.full||(e.bindTexture(e.TEXTURE_2D,m.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,$,$,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.bindTexture(e.TEXTURE_2D,null),m.full=!0,m.attach=!0);let o=xe.sun,f=Math.hypot(o[0],o[1])||1,_=[-o[1]/f,o[0]/f,0],v=[o[1]*_[2]-o[2]*_[1],o[2]*_[0]-o[0]*_[2],o[0]*_[1]-o[1]*_[0]],l=i+700;for(let a=0;a<3;a++)L[0][a]=_[a]/i,L[1][a]=v[a]/i,L[2][a]=-o[a]/l;for(let a=0;a<3;a++)for(let n=0;n<3;n++)Me[n*3+a]=L[a][n]*.5;Object.assign(m,{cx:t,cy:r,R:i,D:l,stamp:ve,sun:o,at:performance.now(),ok:!0});let p=ot(t,r,i*1.45/s),y=e.getParameter(e.FRAMEBUFFER_BINDING),E=e.getParameter(e.VIEWPORT),d=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,m.f),e.viewport(0,0,$,$),e.depthRange(0,1),m.attach&&(m.attach=!1,e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,m.tex,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.5,3);for(let a of["wall","roof"]){let n=q[a+"Pick"];e.useProgram(n.p),e.uniform1f(n.u.u_slot,0);for(let{t:c,clip:u}of p){c.used=M;let x=c.unit,w=x*c.extent*2**c.z,g=(c.x/2**c.z-t)*w,b=(c.y/2**c.z-r)*w;for(let h=0;h<3;h++){let A=L[h];k[h]=A[0]*x,k[4+h]=A[1]*x,k[8+h]=A[2],k[12+h]=A[0]*g+A[1]*b}k[3]=k[7]=k[11]=0,k[15]=1,e.uniformMatrix4fv(n.u.u_matrix,!1,k),e.uniform1f(n.u.u_unit,x),e.uniform4f(n.u.u_clip,u[0]*x,u[1]*x,u[2]*x,u[3]*x),a==="wall"?(e.bindVertexArray(c.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,c.nWalls)):(e.bindVertexArray(c.rvao),e.drawElements(e.TRIANGLES,c.count,e.UNSIGNED_INT,0))}}e.bindVertexArray(null),e.disable(e.POLYGON_OFFSET_FILL),e.bindFramebuffer(e.FRAMEBUFFER,y),e.viewport(E[0],E[1],E[2],E[3]),e.depthRange(d[0],d[1]),F.shadowTiles=p.length,F.shadowDraws=(F.shadowDraws||0)+1}function rt(t,r,i){P||(P={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,P.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,P.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let s=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,P.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,P.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let _=R.getCanvas().clientWidth,v=R.getCanvas().clientHeight,l=t.x/_*2-1,p=1-t.y/v*2,y=new Array(16);for(let d=0;d<4;d++){let a=r[d*4],n=r[d*4+1],c=r[d*4+3];y[d*4]=_*(a-l*c),y[d*4+1]=v*(n-p*c),y[d*4+2]=r[d*4+2],y[d*4+3]=c}Se(y,i,!0);let E=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,E),e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),E[2]>0&&B[E[2]-1]){let d=B[E[2]-1].t,a=d.buildings[E[0]+E[1]*256];if(a)return{tile:d,building:a}}return null}return{layer:{id:T.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,r){e=r,q={wall:Ee(e,Xe,Ge),roof:Ee(e,He,Ge),wallPick:Ee(e,Xe,Oe),roofPick:Ee(e,He,Oe)},Y=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,Y),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);try{m={f:e.createFramebuffer(),tex:e.createTexture(),full:!1,ok:!1,cx:0,cy:0,R:0,at:0};let i=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,m.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,1,1,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,m.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,m.tex,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),m.can=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,i),e.bindTexture(e.TEXTURE_2D,null)}catch{m=null}},onRemove(){S=!0;for(let t of U.values())ze(t);U.clear();for(let t of V.values())t.tex&&e.deleteTexture(t.tex);if(V.clear(),X.forEach(t=>t.terminate()),X=[],P&&(e.deleteFramebuffer(P.f),e.deleteRenderbuffer(P.d),e.deleteTexture(P.c),P=null),m&&(e.deleteFramebuffer(m.f),e.deleteTexture(m.tex),m=null),clearTimeout(we),q){for(let t of Object.values(q))e.deleteProgram(t.p);q=null}Y&&(e.deleteBuffer(Y),Y=null)},render(t,r){if(S||!q)return;M++;let i=r.modelViewProjectionMatrix,s=512*2**R.getZoom(),o=new Array(16);for(let a=0;a<4;a++)o[a]=i[a]*s,o[4+a]=i[4+a]*s,o[8+a]=i[8+a],o[12+a]=i[12+a];let f=Je(o),v=(R.getCanvas().clientHeight||800)/2/Math.tan((r.fov||.6435)/2),l=et(o,f,v);B=[],l.sort((a,n)=>a.d-n.d);let p=performance.now(),E=(R.isMoving()&&R.isZooming()?0:4)-W;for(let{t:a}of l){if(a.used=M,(a.state==="new"||a.state==="error"&&p>a.retryAt)&&E>0&&(E--,Re(a)),a.state==="ready"){B.push({t:a,clip:[-1,-1,a.extent+1,a.extent+1]});continue}if(a.state!=="empty")for(let n=a.z-1;n>=I;n--){let c=a.z-n,u=U.get(D(n,a.x>>c,a.y>>c));if(!u||u.state!=="ready")continue;let x=u.extent/2**c,w=(a.x-(u.x<<c))*x,g=(a.y-(u.y<<c))*x;u.used=M,B.push({t:u,clip:[w,g,w+x,g+x]});break}}if(M===1||M%120===0){let a=2**I;for(let n=Math.floor(oe*a);n<=Math.floor(ae*a);n++)for(let c=Math.floor(re*a);c<=Math.floor(le*a);c++){let u=ge(I,n,c);u.keep=!0,u.state==="new"&&Re(u)}}if(B.length>250&&(B.length=250),G=0,m&&m.can&&me>0&&!Te&&!K){let a=R.getCenter(),n=pe(a.lng),c=de(a.lat),u=Fe*Math.cos(a.lat*Math.PI/180),x=Math.hypot((f[0]-n)*u,(f[1]-c)*u,f[2]),w=Math.min(Ye,Math.max(350,x*1.15)),g=1-Math.min(1,Math.max(0,(x-4200)/1800));if(g>0){let b=!m.ok||m.sun!==xe.sun||Math.hypot(n-m.cx,c-m.cy)*u>m.R*.2||w>m.R*1.3||w<m.R*.62;if(b||m.stamp!==ve)if(!m.ok||p-m.at>(b?120:300))try{at(n,c,w,u)}catch(h){m.can=!1,T.onError?.(h)}else clearTimeout(we),we=setTimeout(()=>!S&&R.triggerRepaint(),150);m.ok&&m.can&&(G=g)}}if(F.shadow=G,e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(T.cw?e.CW:e.CCW),j){let a=j;j=null;let n=null;try{n=rt(a,o,f)}catch(c){T.onError?.(c)}a.done(n)}let d=f[2];if(m&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,m.tex)),_e=Se(o,f,!1,a=>{ke(e,a.u,xe,d),e.uniform1f(a.u.u_detail,me),e.uniform1i(a.u.u_shTex,2),e.uniform4f(a.u.u_shP,G,G>0?2*m.R/$:0,G>0?.35/m.D:0,1/$),G>0&&e.uniformMatrix3fv(a.u.u_shM,!1,Me)}),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),te>Pe&&M%20===0){let a=[...V.values()].filter(n=>n.tex&&n.used<M-2).sort((n,c)=>n.used-c.used);for(let n of a){if(te<=Pe*.8)break;e.deleteTexture(n.tex),n.tex=null,V.delete(D(n.z,n.x,n.y)),te--}}if(e.disable(e.CULL_FACE),_e>De&&H<2.5?H*=1.12:_e<De*.6&&H>ce&&(H=Math.max(ce,H/1.06)),J>Ne&&M%30===0){let a=[...U.values()].filter(n=>n.wvao&&!n.keep&&n.used<M-2).sort((n,c)=>n.used-c.used);for(let n of a){if(J<Ne*.8)break;ze(n),U.delete(D(n.z,n.x,n.y))}}if(F.want=l.length,F.f64=i instanceof Float64Array,K){let a=performance.now()-Ve;a>1500&&W===0&&!R.isMoving()&&R.loaded()||a>9e3?(K=!1,R.triggerRepaint()):W===0&&setTimeout(()=>!S&&R.triggerRepaint(),400)}F.tex=te,F.warm=K,F.tiles=B.length,F.tris=_e,F.loading=W,F.mb=J/1048576,F.bias=H}},state:F,setNight(t){Te=t,xe=Ue(T.city,{night:Te}),R.triggerRepaint()},setDetail(t){me=t,ce=t?1:1.45,H=Math.max(H,ce),R.triggerRepaint()},pick(t){return new Promise(r=>{j={x:t.x,y:t.y,done:i=>{if(!i)return r(null);let s=i.tile,o=i.building,f=1/2**s.z;r({id:o.id,props:o.props,height:o.h,lngLat:[(s.x+o.cx/s.extent)*f*360-180,ye((s.y+o.cy/s.extent)*f)],z:s.z})}},R.triggerRepaint(),setTimeout(()=>{j&&(j=null,r(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=C)return t.props;let r=2**C,i=ge(C,Math.floor(pe(t.lngLat[0])*r),Math.floor(de(t.lngLat[1])*r));i.state==="new"&&Re(i);for(let o=0;o<50&&(i.state==="loading"||i.state==="new");o++)await new Promise(f=>setTimeout(f,100));if(i.state!=="ready")return t.props;let s=be(i,t.id);return s>=0?{...t.props,...i.buildings[s].props}:t.props},setSelected(t){ue=t;for(let r of U.values())r.state==="ready"&&(r.sel=t!=null?be(r,t):-1);R.triggerRepaint()},busy:()=>W>0}}export{ft as createCity3D};
