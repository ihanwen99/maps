import{b as we,c as Ne,d as Le}from"./chunk.6JFJCYU4.js";import{d as de}from"./chunk.2VRRUNFM.js";var Fe=40075016686e-3,Pe=28,Ze=12,ze=`#version 300 es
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
  vec2 e = a_ab.zw - a_ab.xy, p = a_ab.xy + e * cx, nn = normalize(vec2(e.y, -e.x) + vec2(1e-6, 0.0));
  float lo = a_lt.x * 0.1, top = a_lt.y * 0.1, len = length(e) * u_unit;
  // 女儿墙：墙顶比屋面高出一截（每栋楼高度不一样，机房只有一道窄边，矮于两米的台阶不做）
  float par = top - lo < 2.0 ? 0.0 : a_km.x == 3.0 ? 0.22 : 0.55 + 0.5 * fract(a_fs.y * 0.0731);
  float z = mix(lo, top + par, a_corner.y);
  v_n = vec3(nn, 0.0);
  if (u_mode > 0.5) {
    if (par == 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float th = 0.32 / u_unit;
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
}`,De=`#version 300 es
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
}`,Be=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp sampler2D u_look;
out vec4 o;
${Ne}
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
    if (ph.a > .6 && !(gf > .5 && v_col.a > .5)) {
      // 屋顶直接取航拍照片：照片里已经有那一刻的光和影子，不再乘光照。照片没铺到的地方是透明的，走下面的后备。
      col = ph.rgb;
      // 和铺在地面上的同一份照片用同一条曲线：只抬最暗的部分，偏蓝的影子收一点
      float lm = dot(col, vec3(.3,.59,.11)), lift = smoothstep(.38, .0, lm);
      col = mix(col, vec3(lm) * .9 + .13, lift * .5);
      // 照片比这块屋顶的平均色暗很多的地方（邻楼的影子、错位露出来的街面和墙）收回平均色，屋顶边上不再有黑边黑角
      if (v_col.a > .5) col = mix(col, v_col.rgb, smoothstep(.66, .40, lm / max(dot(v_col.rgb, vec3(.3,.59,.11)), .08)) * .88);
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
    // 玻璃的颜色往中性灰蓝收一点，免得像塑料。
    // （画法表那边已经把颜色收过了，这里只留一点保险）
    glassC = mix(vec3(dot(glassC, vec3(.3,.59,.11))), glassC, .88);
    if (wt == 3) { wall = mix(vec3(dot(wall, vec3(.3,.59,.11))), wall, .88); sp = mix(vec3(dot(sp, vec3(.3,.59,.11))), sp, .88); }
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
    else if (kind == 4.) { wall = mix(wall, vec3(.74,.73,.71), .32); } // 女儿墙的压顶和内侧：比墙浅一点的石板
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
}`,Ie=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function ae(c,w,Q){let J=(L,b)=>{let g=c.createShader(L);if(c.shaderSource(g,b),c.compileShader(g),!c.getShaderParameter(g,c.COMPILE_STATUS))throw new Error("着色器编译不过："+c.getShaderInfoLog(g));return g},T=c.createProgram();if(c.attachShader(T,J(c.VERTEX_SHADER,w)),c.attachShader(T,J(c.FRAGMENT_SHADER,Q)),c.linkProgram(T),!c.getProgramParameter(T,c.LINK_STATUS))throw new Error("着色器链接不过："+c.getProgramInfoLog(T));let S={},z=c.getProgramParameter(T,c.ACTIVE_UNIFORMS);for(let L=0;L<z;L++){let b=c.getActiveUniform(T,L);S[b.name]=c.getUniformLocation(T,b.name)}return{p:T,u:S}}function Je(c){let{map:w,cityId:Q,sourceKey:J,source:T}=c,S=T.minzoom??12,z=T.maxzoom??15,L=T.bounds||c.bounds,b=new Map,g=(t,a,n)=>`${t}/${a}/${n}`,O=matchMedia("(pointer: coarse)").matches,ye=(O?110:260)*1048576,he=O?15e5:32e5,Se=O?980:760,e=null,G=null,H=null,R=null,D=[],ee=null,Me=0,k=0,V=0,A=0,ke=performance.now(),Y=!0,B=1,te=1,Ee=!1,re=null,X=null,I=!1,F=[],oe=0,K=new Map,P={tiles:0,tris:0,loading:0,mb:0},Te=we(c.city,{night:!1}),le=1,Z=c.roofSource||null,C=new Map,be=O?36:110,ne=0,j=0,Ce=(t,a,n)=>{let i=g(t,a,n),o=C.get(i);return o||(o={z:t,x:a,y:n,state:"new",used:0},C.set(i,o)),o};async function Ge(t){t.state="loading",ne++;try{let{data:a}=await de(Q,Z.key,t.z,t.x,t.y);if(I)return;if(!a){t.state="empty";return}let n=await createImageBitmap(new Blob([a]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(I)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),n.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",j++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{ne--,I||w.triggerRepaint()}}function ge(t,a,n){let i=Ce(t,a,n);if(i.used=A,i.state==="ready")return i;(i.state==="new"||i.state==="error"&&performance.now()>i.retryAt)&&ne<3&&Ge(i);for(let o=t-1;o>=(Z.source.minzoom??0);o--){let s=C.get(g(o,a>>t-o,n>>t-o));if(s&&s.state==="ready")return s.used=A,s}return null}let ie=t=>(t+180)/360,fe=t=>{let a=t*Math.PI/180;return(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2},se=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,ce=ie(L[0]),ue=ie(L[2]),_e=fe(L[3]),ve=fe(L[1]),Re=null,He=()=>Re||(Re=Xe());async function Xe(){ee=await import("./mesh-worker.2OMAC3JG.js");let t=null;if(c.looksUrl)try{let a=await fetch(c.looksUrl);a.ok&&(t=(await a.json()).looks)}catch{}t&&ee.setLooks(t);try{let a=(navigator.hardwareConcurrency||4)>4?2:1;for(let n=0;n<a;n++){let i=new Worker(ee.selfUrl,{type:"module"});i.onmessage=o=>{let s=K.get(o.data.id);s&&(K.delete(o.data.id),s(o.data))},i.onerror=()=>{D=D.filter(o=>o!==i);for(let[o,s]of K)K.delete(o),s({error:"Worker 起不来"})},t&&i.postMessage({type:"looks",looks:t}),D.push(i)}}catch{D=[]}}function qe(t,a){return D.length?new Promise(n=>{let i=++Me;K.set(i,n),D[i%D.length].postMessage({id:i,bytes:t,opts:a},[t])}):Promise.resolve().then(()=>ee.buildTile(new Uint8Array(t),a)||{empty:!0})}async function xe(t){t.state="loading",k++;try{await He();let{data:a}=await de(Q,J,t.z,t.x,t.y);if(I)return;if(!a){t.state="empty";return}let n=se((t.y+.5)/2**t.z),i=Fe*Math.cos(n*Math.PI/180)/2**t.z,o=await qe(a.slice(0),{layer:"buildings",unit:i/4096});if(I)return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=i/o.extent;let s=(v,u,l)=>v.forEach(([m,y,d,x])=>{e.enableVertexAttribArray(m),e.vertexAttribPointer(m,y,d,!1,u,x),e.vertexAttribDivisor(m,l)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,H),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),s([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22]],Pe,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,Pe,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),s([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10]],Ze,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1024,o.lookRows,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(o.looks)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,V+=t.bytes,t.sel=re!=null?pe(t,re):-1,t.state="ready"}catch(a){t.state="error",t.retryAt=performance.now()+4e3,c.onError?.(a)}finally{k--,I||w.triggerRepaint()}}function pe(t,a){return t.ids||(t.ids=new Map,t.buildings.forEach((n,i)=>{n.id!=null&&t.ids.set(n.id,i)})),t.ids.get(a)??-1}function Ae(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),V-=t.bytes),t.wvao=null,t.state="gone"}let me=(t,a,n)=>{let i=g(t,a,n),o=b.get(i);return o||(o={z:t,x:a,y:n,state:"new",used:0},b.set(i,o)),o};function We(t){let a=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],n=[-t[12],-t[13],-t[15]],i=s=>s[0][0]*(s[1][1]*s[2][2]-s[1][2]*s[2][1])-s[0][1]*(s[1][0]*s[2][2]-s[1][2]*s[2][0])+s[0][2]*(s[1][0]*s[2][1]-s[1][1]*s[2][0]),o=i(a);return o?[0,1,2].map(s=>i(a.map((v,u)=>{let l=v.slice();return l[s]=n[u],l}))/o):[.5,.5,.1]}function Oe(t,a,n){let i=[],o=Fe*Math.cos(se(Math.min(1,Math.max(0,a[1])))*Math.PI/180),s=(l,m,y,d,x)=>{let r=0,f=0,_=0,p=0,h=0;for(let E=0;E<8;E++){let U=E&1?y:l,N=E&2?d:m,q=E&4?x:0,M=t[0]*U+t[4]*N+t[8]*q+t[12],W=t[1]*U+t[5]*N+t[9]*q+t[13],$=t[3]*U+t[7]*N+t[11]*q+t[15];$<=0&&h++,M<-$&&r++,M>$&&f++,W<-$&&_++,W>$&&p++}return h===8||r===8||f===8||_===8||p===8},v=(l,m,y)=>{let d=1/2**l,x=m*d,r=y*d,f=x+d,_=r+d;if(f<ce||x>ue||_<_e||r>ve||s(x,r,f,_,600))return;let p=Math.max(x-a[0],0,a[0]-f),h=Math.max(r-a[1],0,a[1]-_),E=Math.hypot(p*o,h*o,a[2]),U=d*o/Math.max(E,1)*n;if(l<z&&U>Se*B*(Y?2.4:1)){for(let N=0;N<4;N++)v(l+1,m*2+(N&1),y*2+(N>>1));return}i.push({t:me(l,m,y),d:E})},u=2**S;for(let l=Math.floor(ce*u);l<=Math.floor(ue*u);l++)for(let m=Math.floor(_e*u);m<=Math.floor(ve*u);m++)v(S,l,m);return i}function Ve(t,a,n){let i=1/2**a.z,o=i/a.extent,s=a.x*i,v=a.y*i;for(let u=0;u<4;u++)n[u]=t[u]*o,n[4+u]=t[4+u]*o,n[8+u]=t[8+u],n[12+u]=t[u]*s+t[4+u]*v+t[12+u];return n}let Ye=new Float32Array(16);function Ue(t,a,n,i){let o=0;for(let s of["wall","roof"]){let v=G[s+(n?"Pick":"")];e.useProgram(v.p),i?.(v);for(let u=0;u<F.length;u++){let{t:l,clip:m}=F[u];if(e.uniformMatrix4fv(v.u.u_matrix,!1,Ve(t,l,Ye)),e.uniform1f(v.u.u_unit,l.unit),n)e.uniform1f(v.u.u_slot,u+1);else{let p=l.unit*l.extent*2**l.z;e.uniform3f(v.u.u_cam,(a[0]-l.x/2**l.z)*p,(a[1]-l.y/2**l.z)*p,a[2]),e.uniform1f(v.u.u_selected,l.sel??-1)}if(e.uniform4f(v.u.u_clip,m[0]*l.unit,m[1]*l.unit,m[2]*l.unit,m[3]*l.unit),s==="wall"){if(n||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l.look),e.uniform1i(v.u.u_look,1)),e.bindVertexArray(l.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l.nWalls),o+=l.nWalls*2,!n&&le&&l.z>=z-(O?0:1)){for(let p of[1,2])e.uniform1f(v.u.u_mode,p),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,l.nWalls);e.uniform1f(v.u.u_mode,0)}continue}if(e.bindVertexArray(l.rvao),o+=l.count/3,n||!Z||Y||l.z<z-2){n||e.uniform1f(v.u.u_hasTex,0),e.drawElements(e.TRIANGLES,l.count,e.UNSIGNED_INT,0);continue}let y=Z.source.minzoom??0,d=Z.source.maxzoom??16,x=Math.max(y,Math.min(d,l.z+(l.z>=z?1:0))),r=x-l.z,f=r>0?2**r:1,_=l.extent/f;for(let p=0;p<f;p++)for(let h=0;h<f;h++){let E=Math.max(m[0],p*_),U=Math.max(m[1],h*_),N=Math.min(m[2],(p+1)*_),q=Math.min(m[3],(h+1)*_);if(f>1&&(N<=E||q<=U))continue;let M=r>0?ge(x,l.x*f+p,l.y*f+h):ge(x,l.x>>-r,l.y>>-r);if(M){let W=2**(l.z-M.z);e.uniform3f(v.u.u_uv,(M.x*W-l.x)*l.extent,(M.y*W-l.y)*l.extent,l.extent*W),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,M.tex),e.uniform1i(v.u.u_roofTex,0),e.uniform1f(v.u.u_hasTex,1)}else e.uniform1f(v.u.u_hasTex,0);f>1&&e.uniform4f(v.u.u_clip,E*l.unit,U*l.unit,N*l.unit,q*l.unit),e.drawElements(e.TRIANGLES,l.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function Ke(t,a,n){R||(R={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,R.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,R.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let i=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),s=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,R.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,R.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let v=w.getCanvas().clientWidth,u=w.getCanvas().clientHeight,l=t.x/v*2-1,m=1-t.y/u*2,y=new Array(16);for(let x=0;x<4;x++){let r=a[x*4],f=a[x*4+1],_=a[x*4+3];y[x*4]=v*(r-l*_),y[x*4+1]=u*(f-m*_),y[x*4+2]=a[x*4+2],y[x*4+3]=_}Ue(y,n,!0);let d=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,d),e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(s[0],s[1]),d[2]>0&&F[d[2]-1]){let x=F[d[2]-1].t,r=x.buildings[d[0]+d[1]*256];if(r)return{tile:x,building:r}}return null}return{layer:{id:c.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,a){e=a,G={wall:ae(e,ze,Be),roof:ae(e,De,Be),wallPick:ae(e,ze,Ie),roofPick:ae(e,De,Ie)},H=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,H),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null)},onRemove(){I=!0;for(let t of b.values())Ae(t);b.clear();for(let t of C.values())t.tex&&e.deleteTexture(t.tex);if(C.clear(),D.forEach(t=>t.terminate()),D=[],R&&(e.deleteFramebuffer(R.f),e.deleteRenderbuffer(R.d),e.deleteTexture(R.c),R=null),G){for(let t of Object.values(G))e.deleteProgram(t.p);G=null}H&&(e.deleteBuffer(H),H=null)},render(t,a){if(I||!G)return;A++;let n=a.modelViewProjectionMatrix,i=512*2**w.getZoom(),o=new Array(16);for(let r=0;r<4;r++)o[r]=n[r]*i,o[4+r]=n[4+r]*i,o[8+r]=n[8+r],o[12+r]=n[12+r];let s=We(o),u=(w.getCanvas().clientHeight||800)/2/Math.tan((a.fov||.6435)/2),l=Oe(o,s,u);F=[],l.sort((r,f)=>r.d-f.d);let m=performance.now(),d=(w.isMoving()&&w.isZooming()?0:4)-k;for(let{t:r}of l){if(r.used=A,(r.state==="new"||r.state==="error"&&m>r.retryAt)&&d>0&&(d--,xe(r)),r.state==="ready"){F.push({t:r,clip:[-1,-1,r.extent+1,r.extent+1]});continue}if(r.state!=="empty")for(let f=r.z-1;f>=S;f--){let _=r.z-f,p=b.get(g(f,r.x>>_,r.y>>_));if(!p||p.state!=="ready")continue;let h=p.extent/2**_,E=(r.x-(p.x<<_))*h,U=(r.y-(p.y<<_))*h;p.used=A,F.push({t:p,clip:[E,U,E+h,U+h]});break}}if(A===1||A%120===0){let r=2**S;for(let f=Math.floor(ce*r);f<=Math.floor(ue*r);f++)for(let _=Math.floor(_e*r);_<=Math.floor(ve*r);_++){let p=me(S,f,_);p.keep=!0,p.state==="new"&&xe(p)}}if(F.length>250&&(F.length=250),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(c.cw?e.CW:e.CCW),X){let r=X;X=null;let f=null;try{f=Ke(r,o,s)}catch(_){c.onError?.(_)}r.done(f)}let x=s[2];if(oe=Ue(o,s,!1,r=>{Le(e,r.u,Te,x),e.uniform1f(r.u.u_detail,le)}),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),j>be&&A%20===0){let r=[...C.values()].filter(f=>f.tex&&f.used<A-2).sort((f,_)=>f.used-_.used);for(let f of r){if(j<=be*.8)break;e.deleteTexture(f.tex),f.tex=null,C.delete(g(f.z,f.x,f.y)),j--}}if(e.disable(e.CULL_FACE),oe>he&&B<2.5?B*=1.12:oe<he*.6&&B>te&&(B=Math.max(te,B/1.06)),V>ye&&A%30===0){let r=[...b.values()].filter(f=>f.wvao&&!f.keep&&f.used<A-2).sort((f,_)=>f.used-_.used);for(let f of r){if(V<ye*.8)break;Ae(f),b.delete(g(f.z,f.x,f.y))}}if(P.want=l.length,P.f64=n instanceof Float64Array,Y){let r=performance.now()-ke;r>1500&&k===0&&!w.isMoving()&&w.loaded()||r>9e3?(Y=!1,w.triggerRepaint()):k===0&&setTimeout(()=>!I&&w.triggerRepaint(),400)}P.tex=j,P.warm=Y,P.tiles=F.length,P.tris=oe,P.loading=k,P.mb=V/1048576,P.bias=B}},state:P,setNight(t){Ee=t,Te=we(c.city,{night:Ee}),w.triggerRepaint()},setDetail(t){le=t,te=t?1:1.45,B=Math.max(B,te),w.triggerRepaint()},pick(t){return new Promise(a=>{X={x:t.x,y:t.y,done:n=>{if(!n)return a(null);let i=n.tile,o=n.building,s=1/2**i.z;a({id:o.id,props:o.props,height:o.h,lngLat:[(i.x+o.cx/i.extent)*s*360-180,se((i.y+o.cy/i.extent)*s)],z:i.z})}},w.triggerRepaint(),setTimeout(()=>{X&&(X=null,a(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=z)return t.props;let a=2**z,n=me(z,Math.floor(ie(t.lngLat[0])*a),Math.floor(fe(t.lngLat[1])*a));n.state==="new"&&xe(n);for(let o=0;o<50&&(n.state==="loading"||n.state==="new");o++)await new Promise(s=>setTimeout(s,100));if(n.state!=="ready")return t.props;let i=pe(n,t.id);return i>=0?{...t.props,...n.buildings[i].props}:t.props},setSelected(t){re=t;for(let a of b.values())a.state==="ready"&&(a.sel=t!=null?pe(a,t):-1);w.triggerRepaint()},busy:()=>k>0}}export{Je as createCity3D};
