import{b as st}from"./chunk.A4N7I3OC.js";import{d as Be}from"./chunk.PWVEOWG6.js";import{b as Oe,f as lt,i as it,j as He,k as nt}from"./chunk.6PTPXV2H.js";import"./chunk.NHPWXC67.js";var Mt=new Set([1008,1016,1017,1018,1023,1024,1025,1026,1048,1049,1054,1055,1056,1057,1058,1059,1060,1062,1063,1064,1065,1067,1068,1069,1070,1074,1080,1084,1088,1089,516,547,553,558,567]),Xe=new Map;function ft(d,T,j){if(Xe.has(d))return Xe.get(d);let D=T||"",g=-1;if(!D){let C=j?.h||0,z=String(j?.props?.type||"");return/office|commercial/.test(z)?1:/hotel|hospital/.test(z)?2:/retail|shop/.test(z)?3:/school|church|civic|public/.test(z)?4:C>70?1:0}return Mt.has(d)?g=0:/旗杆|天线|金门大桥|苏特罗塔|科伊特塔|要塞点/.test(D)?g=6:/公寓|联排|排屋|木屋|盒子房|低层住宅|矮住宅|住房局|住宅为主|唐人街|铸铁楼|其他矮楼|林孔/.test(D)?g=0:/酒店|医院/.test(D)?g=2:/商业楼|店铺|铺面|剧院|车站|百货|交通中心|渡轮大厦|卡内基音乐厅$/.test(D)?g=3:/学校|教堂|公共|机构|图书馆|博物馆|艺术|市政厅|礼拜/.test(D)?g=4:/车库|仓库|厂房（|仓库和厂房|大棚|码头|设施/.test(D)?g=5:g=d>=499||/写字楼|办公楼|loft|玻璃幕墙/.test(D)?1:0,Xe.set(d,g),g}var Y=[1,.95,.86],$=[1,.8,.5],qe=[.8,.9,1],ct={nyc:{1001:{from:258,to:400,kind:1,col:Y,k:.95},1002:{from:205,to:292,kind:2,col:Y,k:.95},1003:{from:404,to:560,kind:1,col:qe,k:.95},1004:{from:200,to:262,kind:1,col:$,k:.6},1007:{from:158,to:244,kind:1,col:$,k:.85},1011:{from:148,to:216,kind:1,col:Y,k:.85},1013:{from:262,to:370,kind:3,col:qe,k:.5},1014:{from:318,to:430,kind:3,col:Y,k:.55},1027:{from:122,to:180,kind:1,col:$,k:.75},1031:{from:214,to:285,kind:1,col:Y,k:.75},1032:{from:212,to:292,kind:1,col:Y,k:.7},1040:{from:118,to:174,kind:1,col:$,k:.8},1045:{from:150,to:198,kind:1,col:$,k:.8},1046:{from:78,to:106,kind:1,col:$,k:.9}},sf:{500:{from:190,to:262,kind:1,col:Y,k:.5},501:{from:288,to:328,kind:3,col:qe,k:.8},502:{from:0,to:66,kind:1,col:$,k:.8},503:{from:22,to:78,kind:1,col:Y,k:.8},525:{from:104,to:134,kind:1,col:$,k:.8},537:{from:30,to:96,kind:1,col:Y,k:.7},540:{from:0,to:52,kind:1,col:$,k:.75}}};var Ge=40075016686e-3,ut=4,mt=`#ifdef HILLS
layout(location=9) in float a_g; uniform float u_skirt; // 海拔（分米）；墙脚往下埋多深
#define UP + a_g * 0.1
#define FOOT(lo) (lo < 0.05 ? -u_skirt : lo)
#else
#define UP
#define FOOT(lo) lo
#endif`,We=`#version 300 es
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
${mt}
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
}`,Ve=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit; uniform vec3 u_uv;
layout(location=0) in vec2 a_pos;
layout(location=1) in float a_z;
layout(location=2) in float a_bldg;
layout(location=3) in vec2 a_ms;
layout(location=4) in float a_rc;
layout(location=10) in vec2 a_tilt; // 坡屋顶的坡面朝哪边斜（mesh-worker.js 的 slopes），平顶是 0
${mt}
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
  vec2 tl = a_tilt / 127.0; v_n = vec3(tl, sqrt(max(0.0, 1.0 - dot(tl, tl)))); v_par = vec4(1.0, mat, rs, a_ms.y / 255.0); v_floorH = 3.0; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(a_pos, z UP, 1.0);
}`,he=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp sampler2D u_look;
uniform highp sampler2DShadow u_shTex; uniform mat3 u_shM; uniform vec3 u_shO; uniform vec4 u_shP; // u_shP：强度｜深度图一格多少米｜深度偏移｜一格占贴图的多少
#ifdef CLOCK
// 时间条在走时才编进来的一份（daylight.js）。没开时间条用的是原来那份，一个字都没变，画面也就一个像素都不变
uniform float u_shW; uniform vec4 u_crown[8]; uniform vec3 u_crownCol[8]; uniform sampler2D u_lampTex; uniform vec4 u_lampBox; // 太阳离照片那一刻多远｜塔顶的灯（从几米到几米、亮法、多亮）和颜色
#endif
out vec4 o;
${it}${lt}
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
#ifdef CLOCK
// 太阳低的时候街和低楼层在对面楼的影子里，只有高处晒得到
float high(float z) { return 1. - u_low * (1. - smoothstep(10., 90., z)); }
// 照片（屋顶、地面）自带照片那一刻的光：乘上现在和那一刻差多少，夜里亮屋顶收一收，不发光
vec3 relight(vec3 c, float s, float z) {
  c = mix(c, vec3(dot(c, vec3(.3,.59,.11))), .35 * u_night); c *= 1. - .5 * u_night * smoothstep(.3, .95, dot(c, vec3(.3,.59,.11)));
  return c * (u_gndA + u_gndS * mix(1., s, u_shW) * high(z));
}
#endif
const vec3 SHADE = vec3(.56,.60,.68);                          // 照片颜色的屋顶落在影子里：暗下去，偏一点蓝
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// 周期方波在一个像素宽度里的平均值：远了自动抹平，不闪、没有摩尔纹
float pulse(float x, float a, float b, float w) {
  float x0 = x - .5 * w, x1 = x + .5 * w;
  float i0 = floor(x0) * (b - a) + clamp(fract(x0), a, b) - a;
  float i1 = floor(x1) * (b - a) + clamp(fract(x1), a, b) - a;
  return (i1 - i0) / max(w, 1e-5);
}
#ifdef CLOCK
// ── 窗里的灯。u_clock 是从中午起过了几分钟：傍晚六点是 360，半夜是 720，早上六点是 1080。
// 每间屋有自己的开灯和关灯时间，拿现在的钟点去比，所以灯是一扇一扇亮、一扇一扇灭的。
// use：0 住宅｜1 写字楼｜2 酒店、医院｜3 商业、剧院、车站｜4 学校、教堂、公共楼｜5 仓库、车库｜6 不亮
float during(float a, float b) { return smoothstep(a, a + 3., u_clock) * (1. - smoothstep(b, b + 3., u_clock)); }
vec4 hash4(vec2 p, float s) { vec4 q = fract(vec4(p.xyx, s) * vec4(.1031,.1030,.0973,.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); } // 四个随机数一次算出来
vec3 roomLight(vec2 id, float use, float s) {
  vec4 r = hash4(id, s * 255. + 7.); float r1 = r.x, r2 = r.y, r3 = r.z, k, on; vec3 c;
  if (use == 1.) {                                             // 写字楼：天黑前就亮，八点后一层一层、一间一间灭，少数通宵
    float fl = hash(vec2(id.y, s * 71. + 3.)), off = 470. + 240. * (fl * .62 + r2 * .38);
    on = max(during(190. + 130. * r1, off), during(1070. + 130. * r2, 1500.)) * step(.20, r3); on = max(on, step(.925, r3) * .85); on = max(on, step(.945, fl) * .5);
    float t = hash(vec2(floor(id.y * .5), s * 23.)); c = t < .56 ? vec3(1.,.84,.60) : t < .84 ? vec3(1.,.93,.80) : vec3(.80,.90,1.); k = .26 + .62 * r2 * r2;
  } else if (use == 2.) { on = max(step(.52, r3), max(during(300. + 130. * r1, 590. + 200. * r2), during(1060. + 120. * r1, 1230.)) * step(.12, r3)); c = r2 < .8 ? vec3(1.,.78,.48) : vec3(1.,.92,.80); k = .34 + .56 * r1 * r1;
  } else if (use == 3.) { on = max(during(200. + 90. * r1, 570. + 190. * r2) * step(.14, r3), step(.86, r3)); c = r2 < .6 ? vec3(1.,.82,.55) : vec3(.84,.92,1.); k = .5 + .45 * r1;
  } else if (use == 4.) { on = max(during(220. + 80. * r1, 400. + 190. * r2) * step(.3, r3), step(.93, r3)); c = r2 < .5 ? vec3(1.,.86,.64) : vec3(.93,.97,1.); k = .34 + .46 * r1;
  } else if (use == 5.) { on = step(.84, r3) * during(220., 1400.); c = vec3(1.,.84,.58); k = .45;
  } else if (use == 6.) return vec3(0.);
  else {                                                       // 住宅：下班回家陆续亮，半夜前后陆续灭，早上又亮一阵
    on = max(during(265. + 235. * r1, 560. + 250. * r2), during(1045. + 110. * r1, 1165. + 95. * r2)) * step(.17, r3); on = max(on, step(.968, r3));
    c = fract(r3 * 7.3) > .94 ? vec3(.40,.56,.90) : r1 < .62 ? vec3(1.,.67,.34) : vec3(1.,.80,.53); k = .30 + .66 * r2 * r2;
  }
  return c * on * k;
}
vec3 windowGlow(vec2 c, vec2 cell, vec2 w, float use, float s, float gf, int wt, float near) {
  if (cell.y < 0. && gf > .5) {                                // 底层：店面亮到打烊，有的整夜开着，大堂整夜亮
    float r = hash(vec2(cell.x, s * 41.)), shop = max(during(200. + 60. * r, 560. + 170. * r), step(.66, r) * .85);
    return gf == 1. ? mix(vec3(1.,.78,.48), vec3(.90,.95,1.), step(.76, fract(r * 5.))) * mix(.12, 1.05, shop) : vec3(1.,.82,.56) * .62;
  }
  // 一间屋占几扇窗：写字楼连着几扇一起亮，住宅一两扇。远了一间屋比像素还小，就几间并成一格，每一格在自己的远近上换，不会一整片同时换
  float g = use == 1. ? 1. + floor(4. * hash(vec2(cell.y, s * 33.))) : use == 3. || use == 4. ? 3. : 1. + step(.55, fract(s * 13.7));
  if (wt == 3 || wt == 1) g *= 1.6;
  vec2 q = vec2((cell.x + floor(s * 17.)) / g, cell.y), fw = vec2(w.x / g, w.y);
  float l = max(0., log2(max(fw.x, fw.y) * 1.9)), i = floor(l), f = smoothstep(.25, .85, l - i), k = exp2(i);
  vec2 big = floor(q / (k * 2.)); vec3 e = roomLight(f > 0. && hash(big + s * 19.) < f ? big : floor(q / k), use, s);
  float inner = mix(1., mix(.62, 1.22, fract(c.y)) * (.80 + .40 * hash(cell + 5.)), near); // 近处：灯在天花板上，窗的上半截亮一点
  return e * inner * mix(1.05, 2.4, smoothstep(.35, 1.6, max(w.x, w.y)));  // 远处窗和墙并在一个像素里，亮度补回来一些
}
#endif
float blot(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); } // 一团一团的深浅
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
#ifdef CLOCK
  sh *= high(v_uv.y);
#endif
  vec3 light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
  vec3 wall = v_col.rgb;                                       // 这栋楼的墙色：量出来的，或者画法表里挑的（屋顶这里是它的后备色）
  vec3 col;
  if (kind == 1.) {
    vec4 ph = u_hasTex > .5 ? texture(u_roofTex, v_tuv) : vec4(0.);
    if (ph.a > .6 && !(gf > .5 && v_col.a > .5)) {
      // 屋顶直接取航拍照片：照片里已经有那一刻的光和影子，不再乘光照。照片没铺到的地方是透明的，走下面的后备。
      col = cmShade(ph.rgb);
      // 和铺在地面上的同一份照片用同一条曲线：只抬最暗的部分，偏蓝的影子收一点
      float lm = dot(col, vec3(.3,.59,.11)), lift = smoothstep(.38, .0, lm);
      col = mix(col, vec3(lm) * .9 + .13, lift * .5);
      // 照片比这块屋顶的平均色暗很多的地方（邻楼的影子、错位露出来的街面和墙）往上提，最黑的提到平均色的四成五左右。
      // 只压明暗、留着细节：整块换成平均色的话，照片越细，边上那圈假的轮廓越明显
      if (v_col.a > .5) {
        float av = max(dot(v_col.rgb, vec3(.3,.59,.11)), .08), l1 = max(dot(col, vec3(.3,.59,.11)), .015), r = l1 / av;
        if (r < .7) { vec3 c2 = mix(col / l1, v_col.rgb / av, .55 * smoothstep(.7, .3, r)); col = c2 * av * mix(.45, .7, pow(r / .7, 1.25)); }
      }
#ifdef CLOCK
      col = relight(col, sunlit(v_p, N), v_uv.y);
#else
      if (u_night > .5) col *= vec3(.20,.22,.30);
#endif
    } else if (v_col.a > .5) {
      // 照片还没到、或者远得不值得取照片：用这块屋顶在航拍里的平均色

#ifdef CLOCK
      float s0 = sunlit(v_p, N); col = relight(cmShade(v_col.rgb) * mix(mix(SHADE, vec3(1.), s0), vec3(1.), u_shW), s0, v_uv.y);
#else
      col = cmShade(v_col.rgb) * mix(SHADE, vec3(1.), sunlit(v_p, N));
      if (u_night > .5) col *= vec3(.20,.22,.30);
#endif
    } else {

#ifdef CLOCK
      sh = sunlit(v_p, N) * high(v_uv.y); light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
#else
      sh = sunlit(v_p, N); light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
#endif
      // 没有照片时：平的浅色，加一点柔和的斑驳
      float rs = fract(seed * 3.7);
      vec3 roof = rs < .45 ? vec3(.788,.780,.761) : rs < .8 ? vec3(.659,.651,.635) : vec3(.855,.855,.855);
      float fw = max(fwidth(v_p.x), fwidth(v_p.y));
      vec2 q = v_p.xy / 6. + seed * 50., qi = floor(q), qf = fract(q); qf = qf * qf * (3. - 2. * qf);
      float n = mix(mix(hash(qi), hash(qi + vec2(1., 0.)), qf.x), mix(hash(qi + vec2(0., 1.)), hash(qi + vec2(1., 1.)), qf.x), qf.y);
      roof *= 1. + (n - .5) * .07 * (1. - smoothstep(.8, 4., fw));
      col = roof * light;
    }
    if (N.z < .995) col *= mix(1., clamp(.42 + .58 * max(dot(N, u_sun), 0.) / max(u_sun.z, .2), .62, 1.2), 1. - .7 * clamp(u_night, 0., 1.)); // 坡屋顶：朝着太阳的一面亮，背着的暗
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
    float win = 0., frame = 0., spm = 0., rvl = 0., gsh = 0., sash = 0., blind = 0.; vec3 rvN = vec3(0., 0., 1.), T = vec3(-N.y, N.x, 0.);
    vec2 cell = floor(c), gq = fract(c), du = vec2(dFdx(v_uv.x), dFdy(v_uv.x)), dt = vec2(dot(dFdx(v_p), T), dot(dFdy(v_p), T));
    float bm = dot(dt, du) / max(dot(du, du), 1e-10); bm = abs(bm) > .3 && abs(bm) < 12. ? bm : bay;     // 一个开间几米，带方向：有的墙开间是倒着数的
    // 窗在一个开间、一层里占的范围
    float ax = .5 - ww * .5, bx = .5 + ww * .5, ay = (1. - wh) * .42, by = ay + wh;
    if (wt == 1 || wt == 3) { ax = .02; bx = .98; }
    if (wt == 3) { ay = 0.; by = wh; }
    bool wide = wt == 1 || wt == 3;
    if (kind == 0.) {
      { float cap = (v_top - .75 - gfH) / fh - cell.y; if (near > 0. && cap < by) by = mix(by, max(cap, ay + .02), near); } // 顶层的窗矮一截，给女儿墙让出地方（以前是糊着淡掉的）
      float upper = clamp(c.y / w.y + .5, 0., 1.);                                // 底层以上
      float cellTop = gfH + (cell.y + by) * fh;
      float fits = mix(smoothstep(.5, 1.0, v_top - z), step(cellTop, v_top - .35) * step(.28, by - ay), near); // 顶上留女儿墙，不画半截窗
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
        if (near > 0. && cell.y >= 0.) {
          // 近处的窗是凹进去的：玻璃在墙面后面十几到四十厘米。视线穿过墙面以后落到玻璃上的哪一点（gq），落在窗洞外面就是看到了窗台、侧壁或者上沿
          vec2 lo = vec2(ax, ay), hi = vec2(bx, by), f0 = fract(c);
          if (wt != 3) {
            float dp = (wt == 4 ? .40 : wt == 1 ? .10 : wt == 2 ? .16 : .21) * near; vec2 sz = vec2(bm, fh);
            vec2 vt = vec2(dot(Vd, T), Vd.z) * dp / max(dot(Vd, N), .12) / sz, st = vec2(dot(u_sun, T), u_sun.z) * dp / max(dot(u_sun, N), .06) / sz; gq = f0 - vt;
            rvl = 1. - box(gq.x, lo.x, hi.x, w.x) * box(gq.y, lo.y, hi.y, w.y);
            vec2 te = (f0 - mix(hi, lo, step(0., vt))) / (vt + vec2(vt.x < 0. ? -1e-5 : 1e-5, vt.y < 0. ? -1e-5 : 1e-5)); // 先碰到哪一面：侧壁还是窗台
            rvN = te.x < te.y ? T * sign(vt.x * bm) : vec3(0., 0., sign(vt.y));
            gsh = (1. - box(gq.x + st.x, lo.x, hi.x, w.x + .02) * box(gq.y + st.y, lo.y, hi.y, w.y + .02)) * near; // 太阳照不进窗洞的那一块
          } else gq = f0;
          // 窗扇的框和分格，画在玻璃那一层
          vec2 rel = (gq - lo) / (hi - lo), pwd = w / (hi - lo), fw = vec2(.05 / abs(bm), .055 / fh) / (hi - lo);
          sash = max(1. - box(rel.x, fw.x, 1. - fw.x, pwd.x) * box(rel.y, fw.y, 1. - fw.y, pwd.y), max(divx > 1.5 ? 1. - pulse(rel.x * divx, .035, .965, pwd.x * divx) : 0., divy > 1.5 ? 1. - pulse(rel.y * divy, .035, .965, pwd.y * divy) : 0.)) * near * (wide ? .8 : 1.);
          // 帘子：一多半的窗放下一截，长短、颜色各不相同
          vec2 r = vec2(hash(cell + seed * 53. + 3.), hash(cell.yx + seed * 29. + 11.));
          blind = step(r.x, wide ? .38 : .56) * box(rel.y, 1. - mix(.12, .86, r.y * r.y), 2., pwd.y) * near;
        }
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
      // 旧墙：大片的深浅不匀，檐口往下的雨痕，窗台下面的水渍。玻璃和金属的楼几乎没有
      float old = (mat == 1 || mat == 6 ? .25 : 1.) * (1. - smoothstep(.5, 2.2, wz)) * u_detail;
      if (old > 0.) {
        float s = v_uv.x * abs(bm) + seed * 700.; wall *= 1. + old * ((blot(vec2(s / 6., z / 9.)) - .5) * .13 + (blot(vec2(s / 1.7, z / 2.6)) - .5) * .07);
        float drip = blot(vec2(s / .55, z / 16.)); wall *= 1. - old * smoothstep(.45, 1., drip) * (.07 + .16 * exp(-topD / 7.));
        if (!wide && wt != 5) wall *= 1. - .15 * near * hash(cell + 9.) * box(fract(c.x), ax, bx, w.x) * smoothstep(ay - .34, ay - .05, fract(c.y)) * step(fract(c.y), ay) * m;
      }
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
    vec3 Ng = normalize(N + (T * (h - .5) * .10 + vec3(0., 0., 1.) * (h2 - .5) * .07) * near);
    vec3 R = reflect(-Vd, Ng);
    float up = clamp(z / 150., 0., 1.);
    // 反射里看到什么：仰角高于「对面楼的轮廓线」的是天，低于的是对面的楼和街。越高的楼层轮廓线越低。

#ifdef CLOCK
    vec3 nk = u_nk;
#else
    float nk = u_night > .5 ? .25 : 1.;
#endif
    vec3 city = mix(vec3(.34,.37,.41), vec3(.58,.62,.67), up) * nk;
#ifdef CLOCK
#define REFL refl
    vec3 refl = mix(city, u_skyHor, .3); float gl0 = smoothstep(.85, .97, u_night); vec3 dark = refl; if (gl0 < 1.) { // 天黑透以后玻璃里只剩一点暗影，对面楼的轮廓不用算
#else
#define REFL vec3 refl
#endif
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
#ifdef CLOCK
    vec3 oppL = (.70 + .55 * max(dot(-N, u_sun), 0.)) * nk;
#else
    float oppL = (.70 + .55 * max(dot(-N, u_sun), 0.)) * nk;       // 对面的墙朝着我们，它自己晒不晒得到太阳
#endif
    REFL = mix(mix(open, mix(vec3(.50,.52,.55) * (.7 + .4 * o2) * oppL, u_skyHor * nk, .22), q2), vec3(.47,.46,.46) * (.6 + .6 * o1) * oppL, q1);
#ifdef CLOCK
    refl = mix(refl, dark, gl0); }
#endif
    refl *= 1. + (h - .5) * .11 * near;                          // 每块玻璃亮度差一点（多了像马赛克）
    float fres = .06 + .94 * pow(1. - max(dot(Ng, Vd), 0.), 4.);
    float k = clamp(fres * 1.25 + reflK * (wt == 3 ? .74 : wt == 1 ? .60 : .40), 0., .97);   // 石墙、砖墙上的窗正着看是深的，斜着看才反天光
    // 窗里：有的房间拉着帘子偏亮，有的是暗的。底色是这栋楼玻璃的固有色。
    vec3 inside = glassC * mix(.50, 1.40, mix(.30, h * h, near));
    if (blind > 0.) inside = mix(inside, mix(vec3(.80,.77,.70), vec3(.58,.57,.55), fract(h2 * 7.3)) * (u_ambHi * .55 + u_sunCol * nl * sh * .45 * (1. - gsh)), blind * .9);
    inside *= 1. - .35 * gsh * sh;
    vec3 glass = mix(inside, refl * mix(vec3(1.), glassC * 1.9, wt == 3 ? .42 : .15), k);
    glass *= 1. - (wt == 4 ? .45 : .30) * near * smoothstep(by - .16, by, gq.y) * step(0., c.y);   // 窗洞上沿的阴影，深框的更重
    // 光泽：太阳在玻璃上的亮点。三层叠起来：整面墙一片柔和的亮（半角高光，从天上往下看也看得到）、
    // 朝向正好的那几块玻璃各自闪一下（每块的角度偏差放大了算，镜头一转换一批）、正对反射方向时的一个尖点。
#ifdef CLOCK
    if (gl0 < 1.) {
#endif
    vec3 Hh = normalize(u_sun + Vd);
    float sheen = pow(max(dot(N, Hh), 0.), 14.) * .42;
    vec3 Ns = normalize(N + T * (h - .5) * .55 + vec3(0., 0., 1.) * (h2 - .5) * .45);
    float sparkle = pow(max(dot(reflect(-Vd, Ns), u_sun), 0.), 48.) * 1.6 * near;
    float pin = pow(max(dot(R, u_sun), 0.), 200.) * 3.;

#ifdef CLOCK
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * sh; }
#else
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * (u_night > .5 ? 0. : sh);
#endif
    // ── 墙：墙脚、退台根部压暗（按高度算，不做屏幕空间的遮蔽）
    float ao = mix(.74, 1., smoothstep(0., 14., z)) * mix(.86, 1., smoothstep(0., 5., z - v_lo + step(v_lo, .05) * 99.));
    vec3 lit = light * mix(ao, 1., far) * mix(vec3(.91, .95, 1.02), vec3(1., .97, .93), sh * step(.002, nl));   // 朝阳的墙不发白，背阴面和影子里沉下去、偏冷一点
    vec3 wl = wall * lit;
    if (shine > .02) { vec3 Rw = reflect(-Vd, N); wl = mix(wl, wall * 1.25 * mix(city, cmSky(Rw), smoothstep(-.2, .2, Rw.z)), shine * .55) + u_sunCol * shine * 1.5 * sh * pow(max(dot(Rw, u_sun), 0.), 40.); }
    vec3 spc = wt == 3 ? mix(sp * lit, refl, .30) : sp * lit;   // 幕墙的层间带也是玻璃，带一点反光
    wl = mix(wl, spc, clamp(spm, 0., 1.));
    wl = mix(wl, frameC * lit, clamp(frame, 0., 1.));
    if (sash > 0.) glass = mix(glass, frameC * lit * (1. - .45 * gsh * sh), sash);
    vec3 rvC = rvl > 0. ? wall * .97 * (mix(u_ambLo, u_ambHi, rvN.z * .5 + .5) * mix(.62, 1., rvN.z * .5 + .5) + u_sunCol * max(dot(rvN, u_sun), 0.) * sh * step(.02, nl)) : vec3(0.); // 窗台朝天最亮，上沿最暗，侧壁看太阳从哪边来

#ifdef CLOCK
    vec4 lamp = texelFetch(u_look, ivec2(int(v_bldg) & 1023, textureSize(u_look, 0).y - 1 - int(v_bldg) / 1024), 0) * 255.; // 这栋楼的用途、塔顶灯的序号（lightsInto 写的）
    // 街上的灯往上照亮低楼层，越高越弱
    { vec3 g = vec3(.34,.24,.14); if (u_lampBox.w > 0. && z < 45.) { vec2 q = (v_p.xy + N.xy * 4. - u_lampBox.xy) / u_lampBox.z; g = mix(textureLod(u_lampTex, q * .5 + .5, 0.).rgb * 1.15, g, smoothstep(.8, 1., max(abs(q.x), abs(q.y)))); }
      wl += (wall * .9 + .05) * u_lamps * (g * exp(-z / 9.) + vec3(.10,.075,.05) * exp(-z / 45.)) * (1. - far * .5); }
    if (u_windows > .002 && win > .004) glass += windowGlow(c, cell, w, floor(lamp.r + .5), seed, gf, wt, near) * u_windows;
    if (rvl > 0.) glass = mix(glass, rvC + glass * .16, rvl);
    col = mix(wl, glass, clamp(win, 0., 1.) * (1. - far * .45));
    if (lamp.g > .5 && u_lamps > 0.) {                         // 塔顶的灯：从下往上打的泛光，或者一排排亮的三角窗、一圈圈亮线
      int cs = int(lamp.g + .5) - 1; vec4 cr = u_crown[cs]; vec3 cc = u_crownCol[cs]; float q = (z - cr.x) / max(cr.y - cr.x, 1.), in1 = smoothstep(0., .05, q) * step(q, 1.05);
      float a = cr.z < 1.5 ? mix(1., .42, clamp(q, 0., 1.)) * mix(.72, 1., abs(N.x)) : cr.z < 2.5 ? .20 + 1.5 * pulse(v_uv.x * .8 + .5 * floor(z / 6.), .5 - .42 * (1. - fract(z / 6.)), .5 + .42 * (1. - fract(z / 6.)), w.x) * step(fract(z / 6.), .86) : .14 + 1.0 * pulse(z / 4.2, .0, .30, wz / 4.2);
      col += cc * (wall * .75 + .2) * a * in1 * cr.w * u_lamps;
    }
#else
    if (u_night > .5) {
      float lit2 = mix(.42, step(.58, h), near);
      glass = mix(vec3(.02,.03,.05), vec3(1.,.80,.50) * (.55 + .45 * h2), lit2) + refl * .05;
    }
    if (rvl > 0.) glass = mix(glass, rvC + glass * .16, rvl);
    col = mix(wl, glass, clamp(win, 0., 1.) * (1. - far * .45));
#endif
    /*dl:w*/
  }
  /*dl:c*/
  if (v_bldg == u_selected) {                                  // 选中的楼：整栋提亮，叠暖橙，墙边和楼顶描一道亮边，窗和墙还看得见
    float px = max(fwidth(v_uv.x) + fwidth(v_uv.y), .02), rim = kind == 1. ? 0. : 1. - smoothstep(px * 1.1, px * 2.6, min(min(v_dist.x, v_dist.y), v_top - v_uv.y));
    col = mix(mix(col, vec3(1.,.54,.14), .46) * 1.16 + vec3(.10,.04,0.), vec3(1.,.94,.74), rim * .9);
  } else if (u_selected != -1.) col *= .82;                    // 别的楼压暗一点，点中的更显眼
  col = cmFog(col, d);
  o = vec4(cmTone(col), 1.);
}`,xt=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function le(d,T,j){let D=(B,N)=>{let M=d.createShader(B);if(d.shaderSource(M,N),d.compileShader(M),!d.getShaderParameter(M,d.COMPILE_STATUS))throw new Error("着色器编译不过："+d.getShaderInfoLog(M));return M},g=d.createProgram();if(d.attachShader(g,D(d.VERTEX_SHADER,T)),d.attachShader(g,D(d.FRAGMENT_SHADER,j)),d.linkProgram(g),!d.getProgramParameter(g,d.LINK_STATUS))throw new Error("着色器链接不过："+d.getProgramInfoLog(g));let C={},z=d.getProgramParameter(g,d.ACTIVE_UNIFORMS);for(let B=0;B<z;B++){let N=d.getActiveUniform(g,B);C[N.name]=d.getUniformLocation(g,N.name)}return{p:g,u:C}}function Ht(d){let{map:T,cityId:j,sourceKey:D,source:g}=d,C=g.minzoom??12,z=g.maxzoom??15,B=g.bounds||d.bounds,N=new Map,M=(t,r,a)=>`${t}/${r}/${a}`,Z=matchMedia("(pointer: coarse)").matches,Ke=(Z?110:260)*1048576,Ye=Z?15e5:32e5,_t=Z?980:760,e=null,q=null,we=null,ie=null,S=null,G=[],Ee=null,vt=0,J=0,fe=0,L=0,dt=performance.now(),ne=!0,ee=!!d.ground,te=0,ce=t=>d.hills?t.replace(`
`,`
#define HILLS
`):t,oe=null,W=1,Te=1,$e=!1,ye=null,se=null,I=!1,O=[],ge=0,ue=new Map,je=new Map,be=null,F={tiles:0,tris:0,loading:0,mb:0},P=Oe(d.city,{night:!1}),Re=1,V=d.roofSource||null,re=new Map,Ze=Z?32:150,Ne=0,xe=0,Fe=0,Q=Z?1024:2048,pt=Z?1500:2200,v=null,me=0,H=0,Ue=0,ae=[[0,0,0],[0,0,0],[0,0,0]],ze=new Float32Array(9),ht=(t,r,a)=>{let s=M(t,r,a),o=re.get(s);return o||(o={z:t,x:r,y:a,state:"new",used:0},re.set(s,o)),o};async function wt(t){t.state="loading",Ne++;try{let{data:r}=await Be(j,V.key,t.z,t.x,t.y);if(I)return;if(!r){t.state="empty";return}let a=await createImageBitmap(new Blob([r]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(I)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),a.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",xe++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{Ne--,I||T.triggerRepaint()}}function Qe(t,r,a){let s=ht(t,r,a);if(s.used=L,s.state==="ready")return s;if((s.state==="new"||s.state==="error"&&performance.now()>s.retryAt)&&Ne<4&&wt(s),s.state==="empty"&&t>(V.source.minzoom??0))return Qe(t-1,r>>1,a>>1);for(let o=t-1;o>=(V.source.minzoom??0);o--){let f=re.get(M(o,r>>t-o,a>>t-o));if(f&&f.state==="ready")return f.used=L,f}return null}let Et=(V?.source.parts||[]).filter(t=>t.tiles).map(t=>({lo:t.minzoom,hi:t.maxzoom,z:+t.tiles[0].split("/")[0],has:new Set(t.tiles)})),Tt=(t,r,a)=>{let s=Et.filter(o=>t>=o.lo&&t<=o.hi);return!s.length||s.some(o=>o.has.has(`${o.z}/${r>>t-o.z}/${a>>t-o.z}`))},Le=(t,r,a,s,o)=>t[o]*r+t[4+o]*a+t[8+o]*s+t[12+o];function yt(t,r,a,s,o){let f=0,p=0,c=0,h=0;for(let i=0;i<8;i++){let x=i&1?s:r,_=i&2?o:a,m=i&4?560:0,l=Le(t,x,_,m,3),n=Le(t,x,_,m,0),u=Le(t,x,_,m,1);n<-l&&f++,n>l&&p++,u<-l&&h++,u>l&&c++}return f===8||p===8||c===8||h===8}function gt(t,r,a,s){let o=V.source.minzoom??0,f=V.source.maxzoom??16,p=[];if(a.z>f)return[[a.z,a.x,a.y]];let c=Z?2.2:1.6,h=a.z>=z?f:Math.min(f,Math.max(o,a.z)),i=(x,_,m)=>{let l=1/2**x,n=_*l,u=m*l;if(yt(t,n,u,n+l,u+l))return;let w=a.unit*a.extent*2**a.z,E=Math.max(n-r[0],0,r[0]-n-l)*w,y=Math.max(u-r[1],0,r[1]-u-l)*w,A=Math.max(30,Math.hypot(E,y,Math.max(0,r[2]-120)));if(x<h&&(x<o||l*w/512*s/A>c)&&Tt(x+1,_*2,m*2)){for(let R=0;R<4;R++)i(x+1,_*2+(R&1),m*2+(R>>1));return}p.push([x,_,m])};return i(a.z,a.x,a.y),p}let Ae=t=>(t+180)/360,ke=t=>{let r=t*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2},De=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,_e=Ae(B[0]),ve=Ae(B[2]),de=ke(B[3]),pe=ke(B[1]);function bt(t,r){let a=r.buildings.length,s=Math.max(1,Math.ceil(a/1024)),o=r.lookRows+s,f=new Uint8Array(1024*o*4);return f.set(new Uint8Array(r.looks)),t.crowns=[],r.buildings.forEach((p,c)=>{let h=((o-1-(c>>10))*1024+(c&1023))*4,i=Number(p.props?.lk)||0,x=ct[j]?.[i];if(f[h]=ft(i,je.get(i),p),x){let _=t.crowns.indexOf(x);_<0&&t.crowns.length<8&&(_=t.crowns.push(x)-1),f[h+1]=_+1}}),{px:f,rows:o}}let Je=null,Rt=()=>Je||(Je=At());async function At(){Ee=await import("./mesh-worker.WWYUVS3C.js");let t=null;if(d.looksUrl)try{let r=await fetch(d.looksUrl);r.ok&&(t=(await r.json()).looks)}catch{}t&&(Ee.setLooks(t),je=new Map(t.map(r=>[r.id,r.name])));try{let r=(navigator.hardwareConcurrency||4)>4?2:1;for(let a=0;a<r;a++){let s=new Worker(Ee.selfUrl,{type:"module"});s.onmessage=o=>{let f=ue.get(o.data.id);f&&(ue.delete(o.data.id),f(o.data))},s.onerror=()=>{G=G.filter(o=>o!==s);for(let[o,f]of ue)ue.delete(o),f({error:"Worker 起不来"})},t&&s.postMessage({type:"looks",looks:t}),G.push(s)}}catch{G=[]}}function kt(t,r){return d.hide&&(r={...r,hide:d.hide}),G.length?new Promise(a=>{let s=++vt;ue.set(s,a),G[s%G.length].postMessage({id:s,bytes:t,opts:r},[t])}):Promise.resolve().then(()=>Ee.buildTile(new Uint8Array(t),r)||{empty:!0})}async function Me(t){t.state="loading",J++;try{await Rt();let{data:r}=await Be(j,D,t.z,t.x,t.y);if(I)return;if(!r){t.state="empty";return}let a=De((t.y+.5)/2**t.z),s=Ge*Math.cos(a*Math.PI/180)/2**t.z,o=await kt(r.slice(0),{layer:"buildings",unit:s/4096,ground:ee});if(I||t.state!=="loading")return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=s/o.extent;let f=(c,h,i)=>c.forEach(([x,_,m,l])=>{e.enableVertexAttribArray(x),e.vertexAttribPointer(x,_,m,!1,h,l),e.vertexAttribDivisor(x,i)});t.wvao=e.createVertexArray(),e.bindVertexArray(t.wvao),e.bindBuffer(e.ARRAY_BUFFER,ie),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),f([[1,4,e.SHORT,0],[2,2,e.UNSIGNED_SHORT,8],[3,2,e.UNSIGNED_SHORT,12],[4,2,e.UNSIGNED_BYTE,16],[5,2,e.UNSIGNED_BYTE,18],[6,1,e.UNSIGNED_SHORT,20],[7,2,e.UNSIGNED_BYTE,22],...o.ws>28?[[9,1,e.SHORT,28]]:[]],o.ws,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,o.ws,24),e.vertexAttribDivisor(8,1),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),f([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10],...o.rs>12?[[9,1,e.SHORT,12],[10,2,e.BYTE,14]]:[]],o.rs,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let p=bt(t,o);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1024,p.rows,0,e.RGBA,e.UNSIGNED_BYTE,p.px),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,fe+=t.bytes,st(o.walls,o.roofs,o.indices.buffer),t.sel=ye!=null?Pe(t,ye):-1,t.state="ready",me++}catch(r){t.state="error",t.retryAt=performance.now()+4e3,d.onError?.(r)}finally{J--,I||T.triggerRepaint()}}function Pe(t,r){return t.ids||(t.ids=new Map,t.buildings.forEach((a,s)=>{a.id!=null&&t.ids.set(a.id,s)})),t.ids.get(r)??-1}function Ce(t){t.wvao&&(e.deleteVertexArray(t.wvao),e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),t.dl&&e.deleteTexture(t.dl),t.dl=null,fe-=t.bytes,me++),t.wvao=null,t.state="gone"}let Se=(t,r,a)=>{let s=M(t,r,a),o=N.get(s);return o||(o={z:t,x:r,y:a,state:"new",used:0},N.set(s,o)),o};function Nt(t){let r=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],a=[-t[12],-t[13],-t[15]],s=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=s(r);return o?[0,1,2].map(f=>s(r.map((p,c)=>{let h=p.slice();return h[f]=a[c],h}))/o):[.5,.5,.1]}function Ft(t,r,a){let s=[],o=Ge*Math.cos(De(Math.min(1,Math.max(0,r[1])))*Math.PI/180),f=(h,i,x,_,m)=>{let l=0,n=0,u=0,w=0,E=0;for(let y=0;y<8;y++){let A=y&1?x:h,R=y&2?_:i,b=y&4?m:0,k=t[0]*A+t[4]*R+t[8]*b+t[12],U=t[1]*A+t[5]*R+t[9]*b+t[13],K=t[3]*A+t[7]*R+t[11]*b+t[15];K<=0&&E++,k<-K&&l++,k>K&&n++,U<-K&&u++,U>K&&w++}return E===8||l===8||n===8||u===8||w===8},p=(h,i,x)=>{let _=1/2**h,m=i*_,l=x*_,n=m+_,u=l+_;if(n<_e||m>ve||u<de||l>pe||f(m,l,n,u,600))return;let w=Math.max(m-r[0],0,r[0]-n),E=Math.max(l-r[1],0,r[1]-u),y=Math.hypot(w*o,E*o,r[2]),A=_*o/Math.max(y,1)*a;if(h<z&&A>_t*W*(ne?2.4:1)){for(let R=0;R<4;R++)p(h+1,i*2+(R&1),x*2+(R>>1));return}s.push({t:Se(h,i,x),d:y})},c=2**C;for(let h=Math.floor(_e*c);h<=Math.floor(ve*c);h++)for(let i=Math.floor(de*c);i<=Math.floor(pe*c);i++)p(C,h,i);return s}function Ut(t,r,a){let s=1/2**r.z,o=s/r.extent,f=r.x*s,p=r.y*s;for(let c=0;c<4;c++)a[c]=t[c]*o,a[4+c]=t[4+c]*o,a[8+c]=t[8+c],a[12+c]=t[c]*f+t[4+c]*p+t[12+c];return a}let X=new Float32Array(16),Ie=new Float32Array(32),et=new Float32Array(24),tt=t=>te?[t[0],t[1],Math.max(20,t[2]-te)]:t;function ot(t,r,a,s){let o=0,f=e.drawingBufferHeight/2/Math.tan((T.getVerticalFieldOfView?.()||36.87)*Math.PI/360);Fe=0;for(let p of["wall","roof"]){let c=!a&&oe?.progs[p]||(!a&&P.clock>=0?Lt()[p]:q[p+(a?"Pick":"")]);e.useProgram(c.p),s?.(c),e.vertexAttrib1f(9,0),e.vertexAttrib2f(10,0,0),e.uniform1f(c.u.u_skirt,ee?ut:0),e.frontFace(p==="wall"!=!!d.cw?e.CW:e.CCW);for(let h=0;h<O.length;h++){let{t:i,clip:x}=O[h];if(e.uniformMatrix4fv(c.u.u_matrix,!1,Ut(t,i,X)),e.uniform1f(c.u.u_unit,i.unit),a)e.uniform1f(c.u.u_slot,h+1);else{let _=i.unit*i.extent*2**i.z;if(e.uniform3f(c.u.u_cam,(r[0]-i.x/2**i.z)*_,(r[1]-i.y/2**i.z)*_,r[2]),e.uniform1f(c.u.u_selected,ye==null?-1:i.sel>=0?i.sel:-2),oe?.tile(c,i),P.clock>=0&&p==="wall"&&i.crowns?.length&&(Ie.fill(0),i.crowns.forEach((m,l)=>{Ie.set([m.from,m.to,m.kind,m.k],l*4),et.set(m.col,l*3)}),e.uniform4fv(c.u["u_crown[0]"],Ie),e.uniform3fv(c.u["u_crownCol[0]"],et)),P.clock>=0&&p==="wall"){let m=P.lamps>0?be:null;m?e.uniform4f(c.u.u_lampBox,(m.x-i.x/2**i.z)*_,(m.y-i.y/2**i.z)*_,m.r,1):e.uniform4f(c.u.u_lampBox,0,0,1,0)}if(H>0){let m=(i.x/2**i.z-v.cx)*_,l=(i.y/2**i.z-v.cy)*_,n=ae.map(u=>(u[0]*m+u[1]*l-u[2]*v.z)*.5+.5);e.uniform3f(c.u.u_shO,n[0],n[1],n[2])}}if(e.uniform4f(c.u.u_clip,x[0]*i.unit,x[1]*i.unit,x[2]*i.unit,x[3]*i.unit),p==="wall"){if(a||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,i.look),e.uniform1i(c.u.u_look,1)),e.bindVertexArray(i.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.nWalls),o+=i.nWalls*2,!a&&Re&&i.z>=z-(Z?0:1)){for(let _ of[1,2])e.uniform1f(c.u.u_mode,_),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i.nWalls);e.uniform1f(c.u.u_mode,0)}continue}if(e.bindVertexArray(i.rvao),o+=i.count/3,a||oe?.flat||!V||ne||i.z<(V.source.minzoom??0)){a||e.uniform1f(c.u.u_hasTex,0),e.drawElements(e.TRIANGLES,i.count,e.UNSIGNED_INT,0);continue}for(let[_,m,l]of gt(t,tt(r),i,f)){let n=2**(_-i.z),u=i.extent/n,w=m-i.x*n,E=l-i.y*n,y=Math.max(x[0],n>1?w*u:-1e9),A=Math.max(x[1],n>1?E*u:-1e9),R=Math.min(x[2],n>1?(w+1)*u:1e9),b=Math.min(x[3],n>1?(E+1)*u:1e9);if(R<=y||b<=A)continue;let k=Math.max(0,_-(V.source.maxzoom??16)),U=Qe(_-k,m>>k,l>>k);if(U){let K=2**(i.z-U.z);e.uniform3f(c.u.u_uv,(U.x*K-i.x)*i.extent,(U.y*K-i.y)*i.extent,i.extent*K),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,U.tex),e.uniform1i(c.u.u_roofTex,0),e.uniform1f(c.u.u_hasTex,1)}else e.uniform1f(c.u.u_hasTex,0);n>1&&e.uniform4f(c.u.u_clip,y*i.unit,A*i.unit,R*i.unit,b*i.unit),Fe++,e.drawElements(e.TRIANGLES,i.count,e.UNSIGNED_INT,0)}}}return e.bindVertexArray(null),o}function rt(t,r,a){let s=t-a,o=t+a,f=r-a,p=r+a,c=(x,_,m,l)=>{let n=1/2**x,u=_*n,w=m*n;if(u>o||u+n<s||w>p||w+n<f||u+n<_e||u>ve||w+n<de||w>pe)return!0;let E=N.get(M(x,_,m)),y=!!E&&E.state==="ready";if(x<z){let A=[],R=[];for(let b=0;b<4;b++)c(x+1,_*2+(b&1),m*2+(b>>1),A)||R.push(b);if(R.length<4){for(let b of A)l.push(b);if(y){let b=E.extent/2;for(let k of R)l.push({t:E,clip:[(k&1)*b,(k>>1)*b,(k&1)*b+b,(k>>1)*b+b]})}return!0}}return y?(l.push({t:E,clip:[-1,-1,E.extent+1,E.extent+1]}),!0):!!E&&E.state==="empty"},h=[],i=2**C;for(let x=Math.floor(Math.max(s,_e)*i);x<=Math.floor(Math.min(o,ve)*i);x++)for(let _=Math.floor(Math.max(f,de)*i);_<=Math.floor(Math.min(p,pe)*i);_++)c(C,x,_,h);return h}function zt(t,r,a,s){v.full||(e.bindTexture(e.TEXTURE_2D,v.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,Q,Q,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.bindTexture(e.TEXTURE_2D,null),v.full=!0,v.attach=!0);let o=P.sun,f=Math.hypot(o[0],o[1])||1,p=[-o[1]/f,o[0]/f,0],c=[o[1]*p[2]-o[2]*p[1],o[2]*p[0]-o[0]*p[2],o[0]*p[1]-o[1]*p[0]],h=a+700;for(let n=0;n<3;n++)ae[0][n]=p[n]/a,ae[1][n]=c[n]/a,ae[2][n]=-o[n]/h;for(let n=0;n<3;n++)for(let u=0;u<3;u++)ze[u*3+n]=ae[n][u]*.5;Object.assign(v,{cx:t,cy:r,z:te,R:a,D:h,stamp:me,sun:o,at:performance.now(),ok:!0});let i=rt(t,r,a*1.45/s);if(v.none=!i.length,v.none)return;let x=T.painter?.context,_=x?x.bindFramebuffer.current:e.getParameter(e.FRAMEBUFFER_BINDING),m=x?x.viewport.current:e.getParameter(e.VIEWPORT),l=x?x.depthRange.current:e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,v.f),e.viewport(0,0,Q,Q),e.depthRange(0,1),v.attach&&(v.attach=!1,e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,v.tex,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.5,3);for(let n of["wall","roof"]){let u=q[n+"Pick"];e.useProgram(u.p),e.uniform1f(u.u.u_slot,0),e.vertexAttrib1f(9,0),e.vertexAttrib2f(10,0,0),e.uniform1f(u.u.u_skirt,ee?ut:0);for(let{t:w,clip:E}of i){w.used=L;let y=w.unit,A=y*w.extent*2**w.z,R=(w.x/2**w.z-t)*A,b=(w.y/2**w.z-r)*A;for(let k=0;k<3;k++){let U=ae[k];X[k]=U[0]*y,X[4+k]=U[1]*y,X[8+k]=U[2],X[12+k]=U[0]*R+U[1]*b-U[2]*te}X[3]=X[7]=X[11]=0,X[15]=1,e.uniformMatrix4fv(u.u.u_matrix,!1,X),e.uniform1f(u.u.u_unit,y),e.uniform4f(u.u.u_clip,E[0]*y,E[1]*y,E[2]*y,E[3]*y),n==="wall"?(e.bindVertexArray(w.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,w.nWalls)):(e.bindVertexArray(w.rvao),e.drawElements(e.TRIANGLES,w.count,e.UNSIGNED_INT,0))}}e.bindVertexArray(null),e.disable(e.POLYGON_OFFSET_FILL),e.bindFramebuffer(e.FRAMEBUFFER,_),e.viewport(m[0],m[1],m[2],m[3]),e.depthRange(l[0],l[1]),F.shadowTiles=i.length,F.shadowDraws=(F.shadowDraws||0)+1}function at(t,r){if(H=0,v&&v.can&&Re>0&&P.shadow>.01&&!ne&&!oe?.past){let a=T.getCenter(),s=Ae(a.lng),o=ke(a.lat),f=Ge*Math.cos(a.lat*Math.PI/180),p=Math.hypot((t[0]-s)*f,(t[1]-o)*f,t[2]-te),c=Math.min(pt,Math.max(350,p*1.15)),h=1-Math.min(1,Math.max(0,(p-4200)/1800));if(h>0){let i=!v.ok||v.sun!==P.sun||Math.hypot(s-v.cx,o-v.cy)*f>v.R*.2||c>v.R*1.3||c<v.R*.62;if(i||v.stamp!==me)if(!v.ok||r-v.at>(i?120:300))try{zt(s,o,c,f)}catch(x){v.can=!1,d.onError?.(x)}else clearTimeout(Ue),Ue=setTimeout(()=>!I&&T.triggerRepaint(),150);v.ok&&v.can&&!v.none&&(H=h*P.shadow)}}}let Lt=()=>we||(we={wall:le(e,ce(We),He(he)),roof:le(e,ce(Ve),He(he))});function Dt(t,r,a){S||(S={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,S.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,S.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let s=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,S.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let p=T.getCanvas().clientWidth,c=T.getCanvas().clientHeight,h=t.x/p*2-1,i=1-t.y/c*2,x=new Array(16);for(let m=0;m<4;m++){let l=r[m*4],n=r[m*4+1],u=r[m*4+3];x[m*4]=p*(l-h*u),x[m*4+1]=c*(n-i*u),x[m*4+2]=r[m*4+2],x[m*4+3]=u}ot(x,a,!0);let _=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,_),e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),_[2]>0&&O[_[2]-1]){let m=O[_[2]-1].t,l=m.buildings[_[0]+_[1]*256];if(l)return{tile:m,building:l}}return null}return{layer:{id:d.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,r){e=r;let[a,s]=[We,Ve].map(ce);q={wall:le(e,a,he),roof:le(e,s,he),wallPick:le(e,a,xt),roofPick:le(e,s,xt)},ie=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,ie),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);try{v={f:e.createFramebuffer(),tex:e.createTexture(),full:!1,ok:!1,cx:0,cy:0,R:0,at:0};let o=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,v.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,1,1,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,v.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,v.tex,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),v.can=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,o),e.bindTexture(e.TEXTURE_2D,null)}catch{v=null}},onRemove(){I=!0;for(let t of N.values())Ce(t);N.clear();for(let t of re.values())t.tex&&e.deleteTexture(t.tex);if(re.clear(),G.forEach(t=>t.terminate()),G=[],S&&(e.deleteFramebuffer(S.f),e.deleteRenderbuffer(S.d),e.deleteTexture(S.c),S=null),v&&(e.deleteFramebuffer(v.f),e.deleteTexture(v.tex),v=null),clearTimeout(Ue),q){for(let t of[...Object.values(q),...Object.values(we||{})])e.deleteProgram(t.p);q=we=null}ie&&(e.deleteBuffer(ie),ie=null)},render(t,r){if(I||!q)return;L++;let a=r.modelViewProjectionMatrix,s=512*2**T.getZoom(),o=new Array(16);for(let l=0;l<4;l++)o[l]=a[l]*s,o[4+l]=a[4+l]*s,o[8+l]=a[8+l],o[12+l]=a[12+l];let f=Nt(o);oe?.frame(o,f);let c=(T.getCanvas().clientHeight||800)/2/Math.tan((r.fov||.6435)/2);te=ee&&T.getCenterElevation?.()||0;let h=Ft(o,tt(f),c);O=[],h.sort((l,n)=>l.d-n.d);let i=performance.now(),_=(T.isMoving()&&T.isZooming()?0:4)-J;for(let{t:l}of h){if(l.used=L,(l.state==="new"||l.state==="error"&&i>l.retryAt)&&_>0&&(_--,Me(l)),l.state==="ready"){O.push({t:l,clip:[-1,-1,l.extent+1,l.extent+1]});continue}if(l.state!=="empty")for(let n=l.z-1;n>=C;n--){let u=l.z-n,w=N.get(M(n,l.x>>u,l.y>>u));if(!w||w.state!=="ready")continue;let E=w.extent/2**u,y=(l.x-(w.x<<u))*E,A=(l.y-(w.y<<u))*E;w.used=L,O.push({t:w,clip:[y,A,y+E,A+E]});break}}if(L===1||L%120===0){let l=2**C;for(let n=Math.floor(_e*l);n<=Math.floor(ve*l);n++)for(let u=Math.floor(de*l);u<=Math.floor(pe*l);u++){let w=Se(C,n,u);w.keep=!0,w.state==="new"&&Me(w)}}if(O.length>250&&(O.length=250),at(f,i),F.shadow=H,e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(d.cw?e.CW:e.CCW),se){let l=se;se=null;let n=null;try{n=Dt(l,o,f)}catch(u){d.onError?.(u)}l.done(n)}let m=f[2];if(be=P.clock>=0&&d.lit?.()||null,P.clock>=0&&(e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,be?be.tex:null)),v&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,v.tex)),ge=ot(o,f,!1,l=>{nt(e,l.u,P,m),e.uniform1f(l.u.u_detail,Re),e.uniform1i(l.u.u_shTex,2),e.uniform4f(l.u.u_shP,H,H>0?2*v.R/Q:0,H>0?.35/v.D:0,1/Q),H>0&&e.uniformMatrix3fv(l.u.u_shM,!1,ze),e.uniform1f(l.u.u_shW,P.away),l.u.u_lampTex&&e.uniform1i(l.u.u_lampTex,3)}),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),xe>Ze&&L%20===0){let l=[...re.values()].filter(n=>n.tex&&n.used<L-2).sort((n,u)=>n.used-u.used);for(let n of l){if(xe<=Ze*.8)break;e.deleteTexture(n.tex),n.tex=null,re.delete(M(n.z,n.x,n.y)),xe--}}if(e.disable(e.CULL_FACE),ge>Ye&&W<2.5?W*=1.12:ge<Ye*.6&&W>Te&&(W=Math.max(Te,W/1.06)),fe>Ke&&L%30===0){let l=[...N.values()].filter(n=>n.wvao&&!n.keep&&n.used<L-2).sort((n,u)=>n.used-u.used);for(let n of l){if(fe<Ke*.8)break;Ce(n),N.delete(M(n.z,n.x,n.y))}}if(F.want=h.length,F.bare=h.every(({t:l})=>l.state==="empty"),F.f64=a instanceof Float64Array,ne){let l=performance.now()-dt;l>1500&&J===0&&!T.isMoving()&&T.loaded()||l>9e3?(ne=!1,T.triggerRepaint()):J===0&&setTimeout(()=>!I&&T.triggerRepaint(),400)}F.tex=xe,F.roofDraws=Fe,F.warm=ne,F.tiles=O.length,F.tris=ge,F.loading=J,F.mb=fe/1048576,F.bias=W}},state:F,setGround(t){if(ee!==!!t){ee=!!t;for(let r of N.values())Ce(r);N.clear(),L=0,T.triggerRepaint()}},setNight(t){$e=t,P=Oe(d.city,{night:$e}),T.triggerRepaint()},shade(t){return I||!q||!L?null:(te=ee&&T.getCenterElevation?.()||0,at(t,performance.now()),H>0?{tex:v.tex,m:ze,rows:ae,cx:v.cx,cy:v.cy,z:v.z,r:v.R,p:[H,2*v.R/Q,.35/v.D,1/Q]}:null)},setDetail(t){Re=t,Te=t?1:1.45,W=Math.max(W,Te),T.triggerRepaint()},pick(t){return new Promise(r=>{se={x:t.x,y:t.y,done:a=>{if(!a)return r(null);let s=a.tile,o=a.building,f=1/2**s.z;r({id:o.id,props:o.props,height:o.h,lngLat:[(s.x+o.cx/s.extent)*f*360-180,De((s.y+o.cy/s.extent)*f)],z:s.z})}},T.triggerRepaint(),setTimeout(()=>{se&&(se=null,r(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=z)return t.props;let r=2**z,a=Se(z,Math.floor(Ae(t.lngLat[0])*r),Math.floor(ke(t.lngLat[1])*r));a.state==="new"&&Me(a);for(let o=0;o<50&&(a.state==="loading"||a.state==="new");o++)await new Promise(f=>setTimeout(f,100));if(a.state!=="ready")return t.props;let s=Pe(a,t.id);return s>=0?{...t.props,...a.buildings[s].props}:t.props},setSelected(t){ye=t;for(let r of N.values())r.state==="ready"&&(r.sel=t!=null?Pe(r,t):-1);T.triggerRepaint()},busy:()=>J>0,near:(t,r,a)=>q?rt(t,r,a):[],stamp:()=>me,tinted:()=>!!oe,setTint(t){oe=t?t(e,{WALL_VERT:ce(We),ROOF_VERT:ce(Ve),FRAG:he,program:le}):null,T.triggerRepaint()}}}export{Ht as createCity3D};
