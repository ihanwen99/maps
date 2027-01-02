import{b as kt}from"./chunk.A4N7I3OC.js";import{d as tt}from"./chunk.SAIQPGGZ.js";import{b as ot,f as gt,j as Rt,m as rt,n as At}from"./chunk.XDJLK2EW.js";import"./chunk.NHPWXC67.js";var Qt=new Set([1008,1016,1017,1018,1023,1024,1025,1026,1048,1049,1054,1055,1056,1057,1058,1059,1060,1062,1063,1064,1065,1067,1068,1069,1070,1074,1080,1084,1088,1089,516,547,553,558,567]),at=new Map;function zt(h,R,oe){if(at.has(h))return at.get(h);let X=R||"",z=-1;if(!X){let re=oe?.h||0,H=String(oe?.props?.type||"");return/office|commercial/.test(H)?1:/hotel|hospital/.test(H)?2:/retail|shop/.test(H)?3:/school|church|civic|public/.test(H)?4:re>70?1:0}return Qt.has(h)?z=0:/旗杆|天线|金门大桥|苏特罗塔|科伊特塔|要塞点/.test(X)?z=6:/公寓|联排|排屋|木屋|盒子房|低层住宅|矮住宅|住房局|住宅为主|唐人街|铸铁楼|其他矮楼|林孔/.test(X)?z=0:/酒店|医院/.test(X)?z=2:/商业楼|店铺|铺面|剧院|车站|百货|交通中心|渡轮大厦|卡内基音乐厅$/.test(X)?z=3:/学校|教堂|公共|机构|图书馆|博物馆|艺术|市政厅|礼拜/.test(X)?z=4:/车库|仓库|厂房（|仓库和厂房|大棚|码头|设施/.test(X)?z=5:z=h>=499||/写字楼|办公楼|loft|玻璃幕墙/.test(X)?1:0,at.set(h,z),z}var ee=[1,.95,.86],te=[1,.8,.5],lt=[.8,.9,1],Ut={nyc:{1001:{from:258,to:400,kind:1,col:ee,k:.95},1002:{from:205,to:292,kind:2,col:ee,k:.95},1003:{from:404,to:560,kind:1,col:lt,k:.95},1004:{from:200,to:262,kind:1,col:te,k:.6},1007:{from:158,to:244,kind:1,col:te,k:.85},1011:{from:148,to:216,kind:1,col:ee,k:.85},1013:{from:262,to:370,kind:3,col:lt,k:.5},1014:{from:318,to:430,kind:3,col:ee,k:.55},1027:{from:122,to:180,kind:1,col:te,k:.75},1031:{from:214,to:285,kind:1,col:ee,k:.75},1032:{from:212,to:292,kind:1,col:ee,k:.7},1040:{from:118,to:174,kind:1,col:te,k:.8},1045:{from:150,to:198,kind:1,col:te,k:.8},1046:{from:78,to:106,kind:1,col:te,k:.9}},sf:{500:{from:190,to:262,kind:1,col:ee,k:.5},501:{from:288,to:328,kind:3,col:lt,k:.8},502:{from:0,to:66,kind:1,col:te,k:.8},503:{from:22,to:78,kind:1,col:ee,k:.8},525:{from:104,to:134,kind:1,col:te,k:.8},537:{from:30,to:96,kind:1,col:ee,k:.7},540:{from:0,to:52,kind:1,col:te,k:.75}}};var Ie=40075016686e-3,nt=4,Lt=`#ifdef HILLS
layout(location=9) in float a_g; uniform float u_skirt; // 海拔（分米）；墙脚往下埋多深
#define UP + a_g * 0.1
#define FOOT(lo) (lo < 0.05 ? -u_skirt : lo)
#else
#define UP
#define FOOT(lo) lo
#endif`,it=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit;
layout(location=1) in vec4 a_ab;
layout(location=2) in vec2 a_lt;
layout(location=3) in vec2 a_u;
layout(location=4) in vec2 a_d;
layout(location=5) in vec2 a_km;
layout(location=6) in float a_bldg;
layout(location=7) in vec2 a_fs;
layout(location=8) in vec4 a_col;
${Lt}
out vec3 v_p; out vec2 v_uv; out vec2 v_dist; out float v_top; out vec2 v_tuv;
flat out vec3 v_n; flat out vec4 v_par; flat out float v_floorH; flat out float v_bldg; flat out vec4 v_col; flat out float v_lo;
/*dl:h*/
void main() {
  v_col = a_col; v_lo = a_lt.x * 0.1; v_tuv = vec2(0.0);
  // 一段墙是一条折过来的带子，一排两个点：0 墙脚，1 墙顶外沿，（近处才往下画）2 压顶里沿，3 女儿墙朝里那一面的下沿
  // 一个三角形的朝向、种类只认一个点：LEAD 0 认第一个，1 认最后一个（见 onAdd）。face：0 墙，1 压顶，2 朝里那一面
  int row = gl_VertexID >> 1, face = row - LEAD; float cx = float(gl_VertexID & 1);
  vec2 e = a_ab.zw - a_ab.xy, p = a_ab.xy + e * cx, nn = normalize(vec2(e.y, -e.x) + vec2(1e-6, 0.0)); // 朝外的法线（外环面积为正，朝外是 (dy, -dx)）
  float lo = a_lt.x * 0.1, top = a_lt.y * 0.1, len = length(e) * u_unit;
  // 女儿墙：墙顶比屋面高出一截（每栋楼高度不一样，机房只有一道窄边，矮于两米的台阶不做）
  float par = top - lo < 2.0 ? 0.0 : a_km.x == 3.0 ? 0.22 : 0.55 + 0.5 * fract(a_fs.y * 0.0731);
  float z = row == 0 ? FOOT(lo) : row == 3 ? top : top + par;
  v_n = face < 1 ? vec3(nn, 0.0) : face == 1 ? vec3(0.0, 0.0, 1.0) : vec3(-nn, 0.0);
  if (row > 1 && par > 0.0) p -= nn * (0.28 / u_unit); // 没有女儿墙的三排点叠在一起，面积是零，不画
  /*dl:v*/
  v_p = vec3(p * u_unit, z UP);
  v_uv = vec2(mix(a_u.x, a_u.y, cx) / 64.0, z); v_top = top + par;
  v_dist = vec2(min(25.5, a_d.x * 0.1 + cx * len), min(25.5, a_d.y * 0.1 + (1.0 - cx) * len));
  float gf = floor(a_km.y / 16.0);
  // 两块的墙叠在同一个平面上时（数据里共用边没对齐），让高的那块往里缩几厘米，矮的在前面，不会互相抢出雪花点
  p -= nn * (a_lt.y * 0.00002 / u_unit);
  v_par = vec4(face > 0 ? 4.0 : a_km.x, a_km.y - gf * 16.0, gf, a_fs.y / 255.0);
  v_floorH = a_fs.x * 0.02; v_bldg = a_bldg;
  gl_Position = u_matrix * vec4(p, z UP, 1.0);
}`,st=`#version 300 es
precision highp float;
uniform mat4 u_matrix; uniform float u_unit; uniform vec3 u_uv;
layout(location=0) in vec2 a_pos;
layout(location=1) in float a_z;
layout(location=2) in float a_bldg;
layout(location=3) in vec2 a_ms;
layout(location=4) in float a_rc;
layout(location=10) in vec2 a_tilt; // 坡屋顶的坡面朝哪边斜（mesh-worker.js 的 slopes），平顶是 0
${Lt}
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
}`,ze=(h,R)=>h.replace(`
`,R?`
#define ROOF
#define TOP true
`:`
#define TOP false
`),Ue=`#version 300 es
precision highp float;
in vec3 v_p; in vec2 v_uv; in vec2 v_dist; in float v_top; in vec2 v_tuv;
flat in vec3 v_n; flat in vec4 v_par; flat in float v_floorH; flat in float v_bldg; flat in vec4 v_col; flat in float v_lo;
uniform vec3 u_cam; uniform vec4 u_clip; uniform float u_selected; uniform float u_detail;
uniform sampler2D u_roofTex; uniform float u_hasTex; uniform highp usampler2D u_look; uniform sampler2D u_noise; // u_noise：256 见方的随机数
uniform highp sampler2DShadow u_shTex; uniform mat3 u_shM; uniform vec3 u_shO; uniform vec4 u_shP; // u_shP：强度｜深度图一格多少米｜深度偏移｜一格占贴图的多少
#ifdef CLOCK
// 时间条在走时才编进来的一份（daylight.js）。没开时间条用的是原来那份，一个字都没变，画面也就一个像素都不变
uniform float u_shW; uniform vec4 u_crown[8]; uniform vec3 u_crownCol[8]; uniform sampler2D u_lampTex; uniform vec4 u_lampBox; // 太阳离照片那一刻多远｜塔顶的灯（从几米到几米、亮法、多亮）和颜色
#endif
out vec4 o;
${Rt}${gt}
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
float blot(vec2 p) { vec2 i = floor(p), f = p - i; return textureLod(u_noise, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; } // 一团一团的深浅：查随机数小图，四格之间由显卡去混
vec4 u4(uint x) { return vec4(uvec4(x, x >> 8, x >> 16, x >> 24) & 255u) * (1. / 255.); } // 一个整数拆成四个 0 到 1 的数
float box(float x, float lo, float hi, float w) { return clamp((x - lo) / w + .5, 0., 1.) * clamp((hi - x) / w + .5, 0., 1.); }
/*dl:h*/
void main() {
#ifdef ROOF
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard; // 一张照片只管一块，屋顶会跨出去。墙不用：按小格挑（visible），没有 discard 显卡才能先剔掉被挡住的
#endif
  float kind = v_par.x, seed = v_par.w; int mat = int(v_par.y + .5); float gf = v_par.z;
  vec3 N = v_n, Vd = normalize(u_cam - v_p);
  float d = length(u_cam - v_p);
  float far = smoothstep(1500., 8000., d);                     // 远处：明暗差、窗和墙的差都收掉，楼融成柔和的体块
  // 楼的影子：朝着太阳的墙、没有照片的屋顶才查。在影子里就去掉阳光那一份，天光也少一点。
  float nl = max(dot(N, u_sun), 0.), sh = !TOP && nl > .002 ? sunlit(v_p, N) : 1.;
#ifdef CLOCK
  sh *= high(v_uv.y);
#endif
  vec3 light = mix(cmLight(N) * mix(.93, 1., sh) - u_sunCol * nl * (1. - sh), u_ambHi * 1.18, far * .75);
  vec3 wall = v_col.rgb;                                       // 这栋楼的墙色：量出来的，或者画法表里挑的（屋顶这里是它的后备色）
  vec3 col;
  if (TOP) {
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
    // 这栋楼的画法：按楼号从画法贴图里取（mesh-worker.js 的 packLooks 写的，每栋 8 组、每组 4 个字节，两次取完）
    //  0 玻璃色+反光｜1 墙板色+窗型和标志｜2 窗宽、窗高、腰线和竖向分格、檐口｜3 窗框色+墙面反光
    //  4 顶部分段的起始高度、窗型、反光｜5 顶部墙色+开间米数｜6 底座分段的高度、窗型、窗宽｜7 底座墙色+窗高
    ivec2 lb = ivec2(int(mod(v_bldg, 128.)) * 2, int(v_bldg / 128.)); uvec4 Q0 = texelFetch(u_look, lb, 0), Q1 = texelFetch(u_look, lb + ivec2(1, 0), 0);
    vec4 L0 = u4(Q0.x), L1 = u4(Q0.y), L2 = u4(Q0.z), L3 = u4(Q0.w), L5 = u4(Q1.y);
    int fl = int(L1.a * 255. + .5), wt = fl - (fl / 8) * 8, b2 = int(L2.b * 255. + .5);
    bool arch = (fl / 8) % 2 == 1, hasTop = (fl / 16) % 2 == 1, hasBase = (fl / 32) % 2 == 1;
    float divx = float(fl / 64) + 1., divy = float(b2 / 16) + 1., band = float(b2 - (b2 / 16) * 16);
    vec3 glassC = L0.rgb, sp = L1.rgb, frameC = L3.rgb; float reflK = L0.a, shine = L3.a;
    float ww = L2.r, wh = L2.g, cornice = L2.a, bay = max(L5.a * 255. / 20., 1.);
    float z = v_uv.y;
    if (hasTop) { vec4 T = u4(Q1.x); if (z >= (T.r * 255. + T.g * 65280.) * .1) { wall = L5.rgb; sp = wall; wt = int(T.b * 255. + .5); shine = T.a; } }
    if (hasBase) { vec4 Bq = u4(Q1.z), Br = u4(Q1.w); if (z < (Bq.r * 255. + Bq.g * 65280.) * .1) { wall = Br.rgb; sp = wall; wt = int(Bq.b * 255. + .5); ww = Bq.a; wh = Br.a; } }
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
    float near = (1. - smoothstep(.12, .5, max(w.x, w.y))) * max(u_detail, 0.);   // 近处才画的细节：窗框、分格、每扇窗的差别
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
        if (near > 0. && cell.y >= 0. && px * py * m > .002) {  // 这个像素里没有窗就整段不算
          // 近处的窗是凹进去的：玻璃在墙面后面十几到四十厘米。视线穿过墙面以后落到玻璃上的哪一点（gq），落在窗洞外面就是看到了窗台、侧壁或者上沿
          vec2 lo = vec2(ax, ay), hi = vec2(bx, by), f0 = fract(c), pwd = w / (hi - lo); float fine = 1. - smoothstep(.17, .25, max(w.x, w.y)); gq = f0; // fine：一个开间不到四个像素，窗洞的深浅和窗框看不出来了，淡掉
          if (fine > 0.) {
            if (wt != 3) {
              float dp = (wt == 4 ? .40 : wt == 1 ? .10 : wt == 2 ? .16 : .21) * near * fine; vec2 sz = vec2(bm, fh);
              vec2 vt = vec2(dot(Vd, T), Vd.z) * dp / max(dot(Vd, N), .12) / sz, st = vec2(dot(u_sun, T), u_sun.z) * dp / max(dot(u_sun, N), .06) / sz; gq = f0 - vt;
              rvl = (1. - box(gq.x, lo.x, hi.x, w.x) * box(gq.y, lo.y, hi.y, w.y)) * fine;
              vec2 te = (f0 - mix(hi, lo, step(0., vt))) / (vt + vec2(vt.x < 0. ? -1e-5 : 1e-5, vt.y < 0. ? -1e-5 : 1e-5)); // 先碰到哪一面：侧壁还是窗台
              rvN = te.x < te.y ? T * sign(vt.x * bm) : vec3(0., 0., sign(vt.y));
              gsh = (1. - box(gq.x + st.x, lo.x, hi.x, w.x + .02) * box(gq.y + st.y, lo.y, hi.y, w.y + .02)) * near * fine; // 太阳照不进窗洞的那一块
            }
            // 窗扇的框和分格，画在玻璃那一层
            vec2 rl = (gq - lo) / (hi - lo), fw = vec2(.05 / abs(bm), .055 / fh) / (hi - lo);
            sash = max(1. - box(rl.x, fw.x, 1. - fw.x, pwd.x) * box(rl.y, fw.y, 1. - fw.y, pwd.y), max(divx > 1.5 ? 1. - pulse(rl.x * divx, .035, .965, pwd.x * divx) : 0., divy > 1.5 ? 1. - pulse(rl.y * divy, .035, .965, pwd.y * divy) : 0.)) * near * fine * (wide ? .8 : 1.);
          }
          vec2 rel = (gq - lo) / (hi - lo);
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
      float old = (mat == 1 || mat == 6 ? .25 : 1.) * (1. - smoothstep(.5, 2.2, wz)) * max(u_detail, 0.);
      if (old > 0. && win < .998) {
        float s = v_uv.x * abs(bm) + seed * 700.; wall *= 1. + old * ((blot(vec2(s / 6., z / 9.)) - .5) * .13 + (blot(vec2(s / 1.7, z / 2.6)) - .5) * .07);
        float drip = blot(vec2(s / .55, z / 16.)); wall *= 1. - old * smoothstep(.45, 1., drip) * (.07 + .16 * exp(-topD / 7.));
        if (!wide && wt != 5) wall *= 1. - .15 * near * hash(cell + 9.) * box(fract(c.x), ax, bx, w.x) * smoothstep(ay - .34, ay - .05, fract(c.y)) * step(fract(c.y), ay) * m;
      }
    } else if (kind == 2.) {                                     // 山墙：贴着邻楼高出来的一段，不开窗
      // 朝街的一面讲究，侧面多是便宜的红砖、灰黄砖。拆掉的邻楼留下一道印子，补过的几块颜色不同，贴着邻楼屋顶是一条防水的黑边
      bool skin = mat != 1 && mat != 6; float k = hash(vec2(seed * 911., 3.)), s = v_uv.x * abs(bm) + seed * 700., up = z - v_lo, topD = v_top - z;
      if (skin) wall = mix(wall, k < .38 ? vec3(.50,.35,.29) : k < .66 ? vec3(.60,.52,.43) : wall, .62);
      wall *= .92;
      float on = (skin ? 1. : .25) * (1. - smoothstep(.5, 2.2, wz)) * u_detail;
      if (on > 0.) {
        float mark = v_lo + 2.5 + 9. * hash(vec2(seed * 77., 5.)), has = step(.45, hash(vec2(seed * 313., 8.))) * step(mark + 2., v_top);
        wall *= 1. + on * ((blot(vec2(s / 5., z / 7.)) - .5) * .20 + (blot(vec2(s / 1.1, z / 1.5)) - .5) * .11);
        wall *= 1. + on * has * ((z < mark ? .5 : -.5) * .16 * (k - .5) * 2. - .16 * box(z, mark - .10, mark + .12, wz));
        vec2 pq = vec2(s / 6.5, z / 4.2), pc = floor(pq), pf = fract(pq); float ph = hash(pc + seed * 61.);
        wall *= 1. + on * step(ph, .16) * (ph < .08 ? .13 : -.13) * box(pf.x, .1, .5 + ph * 2.4, .03) * box(pf.y, .12, .88, .04);
        wall *= 1. - on * smoothstep(.45, 1., blot(vec2(s / .55, z / 16.))) * (.08 + .20 * exp(-topD / 5.));
        wall *= 1. - on * (.42 * box(up, -.2, .55, wz) + .10 * exp(-up / 1.6)); wall *= 1. + .10 * on * box(topD, .0, .45, wz);
        // 后来在侧墙上开的小窗，十来个格子里一扇
        win = step(hash(cell + seed * 41.), .10) * step(0., cell.y) * step(v_lo + .8, gfH + (cell.y + .26) * fh) * step(gfH + (cell.y + .74) * fh, v_top - 1.) * smoothstep(.7, 1., min(v_dist.x, v_dist.y))
            * pulse(c.x, .5 - .5 / abs(bm), .5 + .5 / abs(bm), w.x) * pulse(c.y, .28, .72, w.y) * (skin ? 1. : 0.) * step(4., v_dist.x + v_dist.y) * on;
      }
    }
    else if (kind == 5.) { wall = v_col.rgb * .90; }             // 看台的台阶：颜色就是座位的颜色
    else if (kind == 4.) { wall = mix(wall, vec3(.66,.65,.63), .30) * (N.z > .5 ? .72 : .90); } // 女儿墙的压顶和内侧：和墙一个色调的石板，压顶朝天最亮，往下收一点
    else {                                                       // 屋顶机房：颜色跟着本楼，中间一段是百叶（有的开间是实板）
      wall = mix(wall, vec3(.62,.62,.63), .28) * .93;
      float lv = pulse(z / .26, 0., .48, wz / .26) * box(z, v_lo + .45, v_top - .75, wz) * step(.3, hash(vec2(floor(v_uv.x * .5), seed * 37.)));
      wall *= 1. - .34 * lv;
    }
    // ── 玻璃：有光泽的只有它（和写了 shine 的金属、抛光石）。石材、砖只有明暗。
    float up = clamp(z / 150., 0., 1.);
    // 反射里看到什么：仰角高于「对面楼的轮廓线」的是天，低于的是对面的楼和街。越高的楼层轮廓线越低。

#ifdef CLOCK
    vec3 nk = u_nk;
#else
    float nk = u_night > .5 ? .25 : 1.;
#endif
    vec3 city = mix(vec3(.34,.37,.41), vec3(.58,.62,.67), up) * nk, refl = vec3(0.), glass = vec3(0.); float h = 0., h2 = 0.;
    if (win > .002 || (wt == 3 && spm > .002)) {                 // 这个像素里没有玻璃就整段不算
    h = hash(cell + seed * 91.); h2 = hash(cell.yx + seed * 17.);
    // 每块玻璃的朝向差一点点：反光各不相同，镜头一动亮光跟着走
    vec3 Ng = normalize(N + (T * (h - .5) * .10 + vec3(0., 0., 1.) * (h2 - .5) * .07) * near);
    vec3 R = reflect(-Vd, Ng);
    bool plain = u_detail < 0. && !wide;                         // 对岸远处的砖石楼：一扇窗只有一两个像素，倒影取个平均
#ifdef CLOCK
    refl = mix(city, u_skyHor, .3); float gl0 = smoothstep(.85, .97, u_night); vec3 dark = refl; if (gl0 < 1. && !plain) { // 天黑透以后玻璃里只剩一点暗影，对面楼的轮廓不用算
#else
    refl = mix(city, u_skyHor * nk, .3); if (!plain) {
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
    refl = mix(mix(open, mix(vec3(.50,.52,.55) * (.7 + .4 * o2) * oppL, u_skyHor * nk, .22), q2), vec3(.47,.46,.46) * (.6 + .6 * o1) * oppL, q1);
#ifdef CLOCK
    refl = mix(refl, dark, gl0);
#endif
    }
    refl *= 1. + (h - .5) * .11 * near;                          // 每块玻璃亮度差一点（多了像马赛克）
    float fres = .06 + .94 * pow(1. - max(dot(Ng, Vd), 0.), 4.);
    float k = clamp(fres * 1.25 + reflK * (wt == 3 ? .74 : wt == 1 ? .60 : .40), 0., .97);   // 石墙、砖墙上的窗正着看是深的，斜着看才反天光
    // 窗里：有的房间拉着帘子偏亮，有的是暗的。底色是这栋楼玻璃的固有色。
    vec3 inside = glassC * mix(.50, 1.40, mix(.30, h * h, near));
    if (blind > 0.) inside = mix(inside, mix(vec3(.80,.77,.70), vec3(.58,.57,.55), fract(h2 * 7.3)) * (u_ambHi * .55 + u_sunCol * nl * sh * .45 * (1. - gsh)), blind * .9);
    inside *= 1. - .35 * gsh * sh;
    glass = mix(inside, refl * mix(vec3(1.), glassC * 1.9, wt == 3 ? .42 : .15), k);
    glass *= 1. - (wt == 4 ? .45 : .30) * near * smoothstep(by - .16, by, gq.y) * step(0., c.y);   // 窗洞上沿的阴影，深框的更重
    // 光泽：太阳在玻璃上的亮点。三层叠起来：整面墙一片柔和的亮（半角高光，从天上往下看也看得到）、
    // 朝向正好的那几块玻璃各自闪一下（每块的角度偏差放大了算，镜头一转换一批）、正对反射方向时的一个尖点。
#ifdef CLOCK
    if (gl0 < 1. && !plain) {
#else
    if (!plain) {
#endif
    vec3 Hh = normalize(u_sun + Vd);
    float sheen = pow(max(dot(N, Hh), 0.), 14.) * .42;
    vec3 Ns = normalize(N + T * (h - .5) * .55 + vec3(0., 0., 1.) * (h2 - .5) * .45);
    float sparkle = pow(max(dot(reflect(-Vd, Ns), u_sun), 0.), 48.) * 1.6 * near;
    float pin = pow(max(dot(R, u_sun), 0.), 200.) * 3.;

#ifdef CLOCK
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * sh; }
#else
    glass += u_sunCol * (sheen * (.5 + reflK) + (sparkle + pin) * (1. - far)) * (u_night > .5 ? 0. : sh); }
#endif
    }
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
    int lb1 = int(v_bldg); vec4 lamp = u4(texelFetch(u_look, ivec2((lb1 & 1023) >> 2, textureSize(u_look, 0).y - 1 - lb1 / 1024), 0)[lb1 & 3]) * 255.; // 这栋楼的用途、塔顶灯的序号（lightsInto 写的）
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
    float px = max(fwidth(v_uv.x) + fwidth(v_uv.y), .02), rim = TOP ? 0. : 1. - smoothstep(px * 1.1, px * 2.6, min(min(v_dist.x, v_dist.y), v_top - v_uv.y));
    col = mix(mix(col, vec3(1.,.54,.14), .46) * 1.16 + vec3(.10,.04,0.), vec3(1.,.94,.74), rim * .9);
  } else if (u_selected != -1.) col *= .82;                    // 别的楼压暗一点，点中的更显眼
  col = cmFog(col, d);
  o = vec4(cmTone(col) * cmCloud(v_p, u_cam), 1.);
}`,Nt=`#version 300 es
precision highp float;
in vec3 v_p; flat in float v_bldg;
uniform vec4 u_clip; uniform float u_slot;
out vec4 o;
void main() {
  if (v_p.x < u_clip.x || v_p.y < u_clip.y || v_p.x > u_clip.z || v_p.y > u_clip.w) discard;
  float b = v_bldg; float hi = floor(b / 256.);
  o = vec4((b - hi * 256.) / 255., hi / 255., u_slot / 255., 1.);
}`;function _e(h,R,oe){let X=(ae,F)=>{let I=h.createShader(ae);if(h.shaderSource(I,F),h.compileShader(I),!h.getShaderParameter(I,h.COMPILE_STATUS))throw new Error("着色器编译不过："+h.getShaderInfoLog(I));return I},z=h.createProgram();if(h.attachShader(z,X(h.VERTEX_SHADER,R)),h.attachShader(z,X(h.FRAGMENT_SHADER,oe)),h.linkProgram(z),!h.getProgramParameter(z,h.LINK_STATUS))throw new Error("着色器链接不过："+h.getProgramInfoLog(z));let re={},H=h.getProgramParameter(z,h.ACTIVE_UNIFORMS);for(let ae=0;ae<H;ae++){let F=h.getActiveUniform(z,ae);re[F.name]=h.getUniformLocation(z,F.name)}return{p:z,u:re}}var ce={far:2100,tris:45e4,mb:30,plain:1500};function ao(h){let{map:R,cityId:oe,sourceKey:X,source:z}=h,re=z.minzoom??12,H=z.maxzoom??15,ae=z.bounds||h.bounds,F=new Map,I=(t,l,a,i)=>i?`${i}:${t}/${l}/${a}`:`${t}/${l}/${a}`,$=matchMedia("(pointer: coarse)").matches,ft=($?110:260)*1048576,ct=$?15e5:32e5,Se=$?980:760,e=null,pe=null,Z=null,Ne=null,G=null,Q=[],ue=null,Dt=0,le=0,Ee=0,P=0,Mt=performance.now(),ne=!0,xe=!!h.ground,me=0,Oe=1,Te=t=>t.replace(`
`,`
#define LEAD ${Oe}
${h.hills?`#define HILLS
`:""}`),ie=null,j=1,ye=1,ut=!1,Le=null,he=null,W=!1,V=[],xt=0,be=new Map,mt=new Map,De=null,D={tiles:0,tris:0,loading:0,mb:0},q=ot(h.city,{night:!1}),ge=1,J=h.roofSource||null,ve=new Map,vt=$?32:150,Be=0,Re=0,Xe=0,He=0,se=$?1024:2048,Ft=$?1500:2200,p=null,we=0,K=0,qe=0,de=[[0,0,0],[0,0,0],[0,0,0]],Ge=new Float32Array(9),Pt=(t,l,a)=>{let i=I(t,l,a),o=ve.get(i);return o||(o={z:t,x:l,y:a,state:"new",used:0},ve.set(i,o)),o};async function Ct(t){t.state="loading",Be++;try{let{data:l}=await tt(oe,J.key,t.z,t.x,t.y);if(W)return;if(!l){t.state="empty";return}let a=await createImageBitmap(new Blob([l]),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(W)return;t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),a.close?.(),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.state="ready",Re++}catch{t.state="error",t.retryAt=performance.now()+5e3}finally{Be--,W||R.triggerRepaint()}}function dt(t,l,a){let i=Pt(t,l,a);if(i.used=P,i.state==="ready")return i;if((i.state==="new"||i.state==="error"&&performance.now()>i.retryAt)&&Be<4&&Ct(i),i.state==="empty"&&t>(J.source.minzoom??0))return dt(t-1,l>>1,a>>1);for(let o=t-1;o>=(J.source.minzoom??0);o--){let f=ve.get(I(o,l>>t-o,a>>t-o));if(f&&f.state==="ready")return f.used=P,f}return null}let It=(J?.source.parts||[]).map(t=>({lo:t.minzoom,hi:t.maxzoom,z:t.tiles&&+t.tiles[0].split("/")[0],has:t.tiles&&new Set(t.tiles)})),St=(t,l,a)=>{let i=It.filter(o=>t>=o.lo&&t<=o.hi);return!i.length||i.some(o=>!o.has||o.has.has(`${o.z}/${l>>t-o.z}/${a>>t-o.z}`))},We=(t,l,a,i,o)=>t[o]*l+t[4+o]*a+t[8+o]*i+t[12+o];function Ot(t,l,a,i,o){let f=0,u=0,c=0,v=0;for(let g=0;g<8;g++){let n=g&1?i:l,T=g&2?o:a,d=g&4?560:0,E=We(t,n,T,d,3),w=We(t,n,T,d,0),r=We(t,n,T,d,1);w<-E&&f++,w>E&&u++,r<-E&&v++,r>E&&c++}return f===8||u===8||c===8||v===8}function Bt(t,l,a,i){let o=J.source.minzoom??0,f=J.source.maxzoom??16,u=[];if(a.z>f)return[[a.z,a.x,a.y]];let c=$?2.2:1.6,v=a.z>=H?f:Math.min(f,Math.max(o,a.z)),g=(n,T,d)=>{let E=1/2**n,w=T*E,r=d*E;if(Ot(t,w,r,w+E,r+E))return;let s=a.unit*a.extent*2**a.z,m=Math.max(w-l[0],0,l[0]-w-E)*s,x=Math.max(r-l[1],0,l[1]-r-E)*s,_=Math.max(30,Math.hypot(m,x,Math.max(0,l[2]-120)));if(n<v&&(n<o||E*s/512*i/_>c)&&St(n+1,T*2,d*2)){for(let y=0;y<4;y++)g(n+1,T*2+(y&1),d*2+(y>>1));return}u.push([n,T,d])};return g(a.z,a.x,a.y),u}let Me=t=>(t+180)/360,Fe=t=>{let l=t*Math.PI/180;return(1-Math.log(Math.tan(l)+1/Math.cos(l))/Math.PI)/2},Ve=t=>Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI,_t=t=>({bx0:Me(t[0]),bx1:Me(t[2]),by0:Fe(t[3]),by1:Fe(t[1])}),U=[{src:X,minZ:re,maxZ:H,..._t(ae),from:0,bias:1,tris:0,bytes:0},...(h.also||[]).map(t=>({src:t.key,minZ:t.source.minzoom??12,maxZ:t.source.maxzoom??15,..._t(t.source.bounds||ae),from:t.from??13.5,flat:!t.roof,bias:ce.far/Se,tris:0,bytes:0}))],Pe=!1,Ke=null;function Xt(t,l){let a=l.buildings.length,i=Math.max(1,Math.ceil(a/1024)),o=l.lookRows+i,f=new Uint8Array(1024*o*4);return f.set(new Uint8Array(l.looks)),t.crowns=[],l.buildings.forEach((u,c)=>{let v=((o-1-(c>>10))*1024+(c&1023))*4,g=Number(u.props?.lk)||0,n=Ut[oe]?.[g];if(f[v]=zt(g,mt.get(g),u),n){let T=t.crowns.indexOf(n);T<0&&t.crowns.length<8&&(T=t.crowns.push(n)-1),f[v+1]=T+1}}),{px:f,rows:o}}let pt=null,Ht=()=>pt||(pt=qt());async function qt(){ue=await import("./mesh-worker.6NUEVM4F.js");let t=null,l=null;if(h.looksUrl)try{let a=await fetch(h.looksUrl);a.ok&&({looks:t,own:l}=await a.json())}catch{}t&&(ue.setLooks(t,l),mt=new Map(t.map(a=>[a.id,a.name])));try{let a=(navigator.hardwareConcurrency||4)>4?2:1;for(let i=0;i<a;i++){let o=new Worker(ue.selfUrl,{type:"module"});o.onmessage=f=>{let u=be.get(f.data.id);u&&(be.delete(f.data.id),u(f.data))},o.onerror=()=>{Q=Q.filter(f=>f!==o);for(let[f,u]of be)be.delete(f),u({error:"Worker 起不来"})},t&&o.postMessage({type:"looks",looks:t,own:l}),Q.push(o)}}catch{Q=[]}}function Gt(t,l){return h.hide&&(l={...l,hide:h.hide}),Q.length?new Promise(a=>{let i=++Dt;be.set(i,a),Q[i%Q.length].postMessage({id:i,bytes:t,opts:l},[t])}):Promise.resolve().then(()=>ue.buildTile(new Uint8Array(t),l)||{empty:!0})}let ht=(t,l,a)=>t.forEach(([i,o,f,u])=>{e.enableVertexAttribArray(i),e.vertexAttribPointer(i,o,f,!1,l,u),e.vertexAttribDivisor(i,a)});function Ye(t,l){let a=t.vaos.get(l);if(a)return a;a=e.createVertexArray(),t.vaos.set(l,a),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,t.wbo);let i=l*t.ws;return ht([[1,4,e.SHORT,i],[2,2,e.UNSIGNED_SHORT,i+8],[3,2,e.UNSIGNED_SHORT,i+12],[4,2,e.UNSIGNED_BYTE,i+16],[5,2,e.UNSIGNED_BYTE,i+18],[6,1,e.UNSIGNED_SHORT,i+20],[7,2,e.UNSIGNED_BYTE,i+22],...t.ws>28?[[9,1,e.SHORT,i+28]]:[]],t.ws,1),e.enableVertexAttribArray(8),e.vertexAttribPointer(8,4,e.UNSIGNED_BYTE,!0,t.ws,i+24),e.vertexAttribDivisor(8,1),e.bindBuffer(e.ARRAY_BUFFER,null),a}let fe=new Float64Array(16),Wt=[0,64];function wt(t,l,a,i){let o=a[2]-a[0],f=a[0]<0?1:Math.round(t.extent/o),[u,c]=f>1?ue.cellSpan(f,Math.round(a[0]/o),Math.round(a[1]/o)):Wt;if(ie)return[u,c];let v=t.box,g=i&&t.nWalls>1500?(i[0]>t.extent/2?1:0)|(i[1]>t.extent/2?2:0):0,n=[];for(let d=0;d<4;d++){let E=d>>1,w=d&1?-1:1;for(let r=0;r<4;r++)fe[d*4+r]=l[r*4+3]+w*l[r*4+E]}let T=(d,E)=>{let w=1<<6-2*d,r=E*w;if(r>=c||r+w<=u)return;let s=(ue.LEVELS[d]+E)*6,m=v[s],x=v[s+1],_=v[s+2],y=v[s+3];if(_<m||_<a[0]||y<a[1]||m>a[2]||x>a[3])return;let k=(m+_)/2,A=(x+y)/2,N=(_-m)/2,S=(y-x)/2,M=(v[s+4]+v[s+5])/2,C=(v[s+5]-v[s+4])/2+nt,O=!0;for(let b=0;b<16;b+=4){let B=fe[b]*k+fe[b+1]*A+fe[b+2]*M+fe[b+3],Ae=Math.abs(fe[b])*N+Math.abs(fe[b+1])*S+Math.abs(fe[b+2])*C;if(B+Ae<0)return;B<Ae&&(O=!1)}if(d<3&&(!O||!d&&g||w>c-u)){for(let b=0;b<4;b++)T(d+1,E*4+(b^g));return}let L=n.length;L&&n[L-1]<=r&&t.wAt[r]-t.wAt[n[L-1]]+(t.rAt[r]-t.rAt[n[L-1]])/6<240?n[L-1]=r+w:n.push(r,r+w)};return T(0,0),n}async function $e(t){t.state="loading",le++;try{await Ht();let{data:l}=await tt(oe,U[t.s].src,t.z,t.x,t.y);if(W)return;if(!l){t.state="empty";return}let a=Ve((t.y+.5)/2**t.z),i=Ie*Math.cos(a*Math.PI/180)/2**t.z,o=await Gt(l.slice(0),{layer:"buildings",unit:i/4096,ground:xe,tile:[t.z,t.x,t.y]});if(W||t.state!=="loading")return;if(o.error)throw new Error(o.error);if(o.empty||!o.count){t.state="empty";return}t.extent=o.extent,t.unit=i/o.extent,t.ws=o.ws,t.wAt=o.wAt,t.rAt=o.rAt,t.box=o.box,t.vaos=new Map,t.wbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.wbo),e.bufferData(e.ARRAY_BUFFER,o.walls,e.STATIC_DRAW),t.wvao=Ye(t,0),t.rvao=e.createVertexArray(),e.bindVertexArray(t.rvao),t.rbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,t.rbo),e.bufferData(e.ARRAY_BUFFER,o.roofs,e.STATIC_DRAW),ht([[0,2,e.SHORT,0],[1,1,e.UNSIGNED_SHORT,4],[2,1,e.UNSIGNED_SHORT,6],[3,2,e.UNSIGNED_BYTE,8],[4,1,e.UNSIGNED_SHORT,10],...o.rs>12?[[9,1,e.SHORT,12],[10,2,e.BYTE,14]]:[]],o.rs,0),t.ibo=e.createBuffer(),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.ibo),e.bufferData(e.ELEMENT_ARRAY_BUFFER,o.indices,e.STATIC_DRAW),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),t.look=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.look),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);let f=Xt(t,o);e.texImage2D(e.TEXTURE_2D,0,e.RGBA32UI,256,f.rows,0,e.RGBA_INTEGER,e.UNSIGNED_INT,new Uint32Array(f.px.buffer)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t.nWalls=o.nWalls,t.count=o.count,t.buildings=o.buildings,t.maxH=o.maxH,t.bytes=o.walls.byteLength+o.roofs.byteLength+o.indices.byteLength,Ee+=t.bytes,U[t.s].bytes+=t.bytes,kt(o.walls,o.roofs,o.indices.buffer),t.sel=Le!=null?Ze(t,Le):-1,t.state="ready",we++}catch(l){t.state="error",t.retryAt=performance.now()+4e3,h.onError?.(l)}finally{le--,W||R.triggerRepaint()}}function Ze(t,l){return t.ids||(t.ids=new Map,t.buildings.forEach((a,i)=>{a.id!=null&&t.ids.set(a.id,i)})),t.ids.get(l)??-1}function Ce(t){if(t.wvao){for(let l of t.vaos.values())e.deleteVertexArray(l);t.vaos=null,e.deleteVertexArray(t.rvao),e.deleteBuffer(t.wbo),e.deleteBuffer(t.rbo),e.deleteBuffer(t.ibo),e.deleteTexture(t.look),t.dl&&e.deleteTexture(t.dl),t.dl=null,Ee-=t.bytes,U[t.s].bytes-=t.bytes,we++}t.wvao=null,t.state="gone"}let Qe=(t,l,a,i=0)=>{let o=I(t,l,a,i),f=F.get(o);return f||(f={z:t,x:l,y:a,s:i,state:"new",used:0},F.set(o,f)),f};function Vt(t){let l=[[t[0],t[4],t[8]],[t[1],t[5],t[9]],[t[3],t[7],t[11]]],a=[-t[12],-t[13],-t[15]],i=f=>f[0][0]*(f[1][1]*f[2][2]-f[1][2]*f[2][1])-f[0][1]*(f[1][0]*f[2][2]-f[1][2]*f[2][0])+f[0][2]*(f[1][0]*f[2][1]-f[1][1]*f[2][0]),o=i(l);return o?[0,1,2].map(f=>i(l.map((u,c)=>{let v=u.slice();return v[f]=a[c],v}))/o):[.5,.5,.1]}function Et(t,l,a,i=0){let o=[],{minZ:f,maxZ:u,bx0:c,bx1:v,by0:g,by1:n}=U[i],T=Se*(i?U[i].bias:j)*(ne?2.4:1),d=Ie*Math.cos(Ve(Math.min(1,Math.max(0,l[1])))*Math.PI/180),E=(s,m,x,_,y)=>{let k=0,A=0,N=0,S=0,M=0;for(let C=0;C<8;C++){let O=C&1?x:s,L=C&2?_:m,b=C&4?y:0,B=t[0]*O+t[4]*L+t[8]*b+t[12],Ae=t[1]*O+t[5]*L+t[9]*b+t[13],ke=t[3]*O+t[7]*L+t[11]*b+t[15];ke<=0&&M++,B<-ke&&k++,B>ke&&A++,Ae<-ke&&N++,Ae>ke&&S++}return M===8||k===8||A===8||N===8||S===8},w=(s,m,x)=>{let _=1/2**s,y=m*_,k=x*_,A=y+_,N=k+_;if(A<c||y>v||N<g||k>n||E(y,k,A,N,600))return;let S=Math.max(y-l[0],0,l[0]-A),M=Math.max(k-l[1],0,l[1]-N),C=Math.hypot(S*d,M*d,l[2]),O=_*d/Math.max(C,1)*a;if(s<u&&O>T){for(let L=0;L<4;L++)w(s+1,m*2+(L&1),x*2+(L>>1));return}o.push({t:Qe(s,m,x,i),d:C})},r=2**f;for(let s=Math.floor(c*r);s<=Math.floor(v*r);s++)for(let m=Math.floor(g*r);m<=Math.floor(n*r);m++)w(f,s,m);return o}function Kt(t,l,a){let i=1/2**l.z,o=i/l.extent,f=l.x*i,u=l.y*i;for(let c=0;c<4;c++)a[c]=t[c]*o,a[4+c]=t[4+c]*o,a[8+c]=t[8+c],a[12+c]=t[c]*f+t[4+c]*u+t[12+c];return a}let Y=new Float32Array(16),je=new Float32Array(32),Tt=new Float32Array(24),Je=t=>me?[t[0],t[1],Math.max(20,t[2]-me)]:t;function et(t,l,a,i){let o=0;for(let u of U)u.tris=0;let f=e.drawingBufferHeight/2/Math.tan((R.getVerticalFieldOfView?.()||36.87)*Math.PI/360);Xe=He=0;for(let u of["wall","roof"]){let c=!a&&ie?.progs[u]||(!a&&q.clock>=0?$t()[u]:Z[u+(a?"Pick":"")]);e.useProgram(c.p),i?.(c),e.vertexAttrib1f(9,0),e.vertexAttrib2f(10,0,0),e.uniform1f(c.u.u_skirt,xe?nt:0),e.frontFace(u==="wall"!=!!h.cw?e.CW:e.CCW);for(let v=0;v<V.length;v++){let g=V[v],{t:n,clip:T}=g,d=Kt(t,n,Y),E=u==="wall"?g.see=wt(n,d,T,[(l[0]*2**n.z-n.x)*n.extent,(l[1]*2**n.z-n.y)*n.extent]):g.see;if(!E.length)continue;if(e.uniformMatrix4fv(c.u.u_matrix,!1,d),e.uniform1f(c.u.u_unit,n.unit),a)e.uniform1f(c.u.u_slot,v+1);else{U[1]&&e.uniform1f(c.u.u_detail,n.s&&n.d>ce.plain?-1:ge);let r=n.unit*n.extent*2**n.z;if(e.uniform3f(c.u.u_cam,(l[0]-n.x/2**n.z)*r,(l[1]-n.y/2**n.z)*r,l[2]),e.uniform1f(c.u.u_selected,Le==null?-1:n.sel>=0?n.sel:-2),ie?.tile(c,n),q.clock>=0&&u==="wall"&&n.crowns?.length&&(je.fill(0),n.crowns.forEach((s,m)=>{je.set([s.from,s.to,s.kind,s.k],m*4),Tt.set(s.col,m*3)}),e.uniform4fv(c.u["u_crown[0]"],je),e.uniform3fv(c.u["u_crownCol[0]"],Tt)),q.clock>=0&&u==="wall"){let s=q.lamps>0?De:null;s?e.uniform4f(c.u.u_lampBox,(s.x-n.x/2**n.z)*r,(s.y-n.y/2**n.z)*r,s.r,1):e.uniform4f(c.u.u_lampBox,0,0,1,0)}if(K>0){let s=(n.x/2**n.z-p.cx)*r,m=(n.y/2**n.z-p.cy)*r,x=de.map(_=>(_[0]*s+_[1]*m-_[2]*p.z)*.5+.5);e.uniform3f(c.u.u_shO,x[0],x[1],x[2])}}if(e.uniform4f(c.u.u_clip,T[0]*n.unit,T[1]*n.unit,T[2]*n.unit,T[3]*n.unit),u==="wall"){a||(e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,n.look));let r=!a&&ge&&n.z>=H-($?0:1)&&(!n.s||n.d<900)?8:4;o+=n.nWalls*2,U[n.s].tris+=n.nWalls*2;for(let s=0;s<E.length;s+=2){let m=n.wAt[E[s]],x=n.wAt[E[s+1]]-m;x&&(e.bindVertexArray(Ye(n,m)),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,r,x),He++)}continue}e.bindVertexArray(n.rvao),o+=n.count/3,U[n.s].tris+=n.count/3;let w=(r,s)=>{for(let m=0;m<E.length;m+=2){let x=n.rAt[Math.max(r,E[m])],_=n.rAt[Math.min(s,E[m+1])]-x;E[m]<s&&E[m+1]>r&&_>0&&(e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,x*4),Xe++)}};if(a||ie?.flat||!J||ne||U[n.s].flat||n.z<(J.source.minzoom??0)){a||e.uniform1f(c.u.u_hasTex,0),w(0,64);continue}for(let[r,s,m]of Bt(t,Je(l),n,f)){let x=2**(r-n.z),_=n.extent/x,y=s-n.x*x,k=m-n.y*x,A=Math.max(T[0],x>1?y*_:-1e9),N=Math.max(T[1],x>1?k*_:-1e9),S=Math.min(T[2],x>1?(y+1)*_:1e9),M=Math.min(T[3],x>1?(k+1)*_:1e9),[C,O]=ue.cellSpan(x,y,k);if(S<=A||M<=N||n.rAt[C]===n.rAt[O])continue;let L=Math.max(0,r-(J.source.maxzoom??16)),b=dt(r-L,s>>L,m>>L);if(b){let B=2**(n.z-b.z);e.uniform3f(c.u.u_uv,(b.x*B-n.x)*n.extent,(b.y*B-n.y)*n.extent,n.extent*B),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b.tex),e.uniform1i(c.u.u_roofTex,0),e.uniform1f(c.u.u_hasTex,1)}else e.uniform1f(c.u.u_hasTex,0);x>1&&e.uniform4f(c.u.u_clip,A*n.unit,N*n.unit,S*n.unit,M*n.unit),w(C,O)}}}return e.bindVertexArray(null),o}function yt(t,l,a){let i=t-a,o=t+a,f=l-a,u=l+a,c=[];for(let v=0;v<(Pe?U.length:1);v++){let{minZ:g,maxZ:n,bx0:T,bx1:d,by0:E,by1:w}=U[v],r=(x,_,y,k)=>{let A=1/2**x,N=_*A,S=y*A;if(N>o||N+A<i||S>u||S+A<f||N+A<T||N>d||S+A<E||S>w)return!0;let M=F.get(I(x,_,y,v)),C=!!M&&M.state==="ready";if(x<n){let O=[],L=[];for(let b=0;b<4;b++)r(x+1,_*2+(b&1),y*2+(b>>1),O)||L.push(b);if(L.length<4){for(let b of O)k.push(b);if(C){let b=M.extent/2;for(let B of L)k.push({t:M,clip:[(B&1)*b,(B>>1)*b,(B&1)*b+b,(B>>1)*b+b]})}return!0}}return C?(k.push({t:M,clip:[-1,-1,M.extent+1,M.extent+1]}),!0):!!M&&M.state==="empty"},s=[],m=2**g;for(let x=Math.floor(Math.max(i,T)*m);x<=Math.floor(Math.min(o,d)*m);x++)for(let _=Math.floor(Math.max(f,E)*m);_<=Math.floor(Math.min(u,w)*m);_++)r(g,x,_,s);for(let x of s)c.push(x)}return c}function Yt(t,l,a,i){p.full||(e.bindTexture(e.TEXTURE_2D,p.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,se,se,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.bindTexture(e.TEXTURE_2D,null),p.full=!0,p.attach=!0);let o=q.sun,f=Math.hypot(o[0],o[1])||1,u=[-o[1]/f,o[0]/f,0],c=[o[1]*u[2]-o[2]*u[1],o[2]*u[0]-o[0]*u[2],o[0]*u[1]-o[1]*u[0]],v=a+700;for(let w=0;w<3;w++)de[0][w]=u[w]/a,de[1][w]=c[w]/a,de[2][w]=-o[w]/v;for(let w=0;w<3;w++)for(let r=0;r<3;r++)Ge[r*3+w]=de[w][r]*.5;Object.assign(p,{cx:t,cy:l,z:me,R:a,D:v,stamp:we,sun:o,at:performance.now(),ok:!0});let g=yt(t,l,a*1.45/i);if(p.none=!g.length,p.none)return;let n=R.painter?.context,T=n?n.bindFramebuffer.current:e.getParameter(e.FRAMEBUFFER_BINDING),d=n?n.viewport.current:e.getParameter(e.VIEWPORT),E=n?n.depthRange.current:e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,p.f),e.viewport(0,0,se,se),e.depthRange(0,1),p.attach&&(p.attach=!1,e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,p.tex,0)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.5,3);for(let w of["wall","roof"]){let r=Z[w+"Pick"];e.useProgram(r.p),e.uniform1f(r.u.u_slot,0),e.vertexAttrib1f(9,0),e.vertexAttrib2f(10,0,0),e.uniform1f(r.u.u_skirt,xe?nt:0);for(let{t:s,clip:m}of g){s.used=P;let x=s.unit,_=x*s.extent*2**s.z,y=(s.x/2**s.z-t)*_,k=(s.y/2**s.z-l)*_;for(let A=0;A<3;A++){let N=de[A];Y[A]=N[0]*x,Y[4+A]=N[1]*x,Y[8+A]=N[2],Y[12+A]=N[0]*y+N[1]*k-N[2]*me}Y[3]=Y[7]=Y[11]=0,Y[15]=1,e.uniformMatrix4fv(r.u.u_matrix,!1,Y),e.uniform1f(r.u.u_unit,x),e.uniform4f(r.u.u_clip,m[0]*x,m[1]*x,m[2]*x,m[3]*x),w==="wall"?(e.bindVertexArray(s.wvao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,s.nWalls)):(e.bindVertexArray(s.rvao),e.drawElements(e.TRIANGLES,s.count,e.UNSIGNED_INT,0))}}e.bindVertexArray(null),e.disable(e.POLYGON_OFFSET_FILL),e.bindFramebuffer(e.FRAMEBUFFER,T),e.viewport(d[0],d[1],d[2],d[3]),e.depthRange(E[0],E[1]),D.shadowTiles=g.length,D.shadowDraws=(D.shadowDraws||0)+1}function bt(t,l){if(K=0,p&&p.can&&ge>0&&q.shadow>.01&&!ne&&!ie?.past){let a=R.getCenter(),i=Me(a.lng),o=Fe(a.lat),f=Ie*Math.cos(a.lat*Math.PI/180),u=Math.hypot((t[0]-i)*f,(t[1]-o)*f,t[2]-me),c=Math.min(Ft,Math.max(350,u*1.15)),v=1-Math.min(1,Math.max(0,(u-4200)/1800));if(v>0){let g=!p.ok||p.sun!==q.sun||Math.hypot(i-p.cx,o-p.cy)*f>p.R*.2||c>p.R*1.3||c<p.R*.62;if(g||p.stamp!==we)if(!p.ok||l-p.at>(g?120:300))try{Yt(i,o,c,f)}catch(n){p.can=!1,h.onError?.(n)}else clearTimeout(qe),qe=setTimeout(()=>!W&&R.triggerRepaint(),150);p.ok&&p.can&&!p.none&&(K=v*q.shadow)}}}let $t=()=>Ne||(Ne={wall:_e(e,Te(it),ze(rt(Ue))),roof:_e(e,Te(st),ze(rt(Ue),!0))});function Zt(t,l,a){G||(G={f:e.createFramebuffer(),c:e.createTexture(),d:e.createRenderbuffer()},e.bindTexture(e.TEXTURE_2D,G.c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.bindRenderbuffer(e.RENDERBUFFER,G.d),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,1,1));let i=e.getParameter(e.FRAMEBUFFER_BINDING),o=e.getParameter(e.VIEWPORT),f=e.getParameter(e.DEPTH_RANGE);e.bindFramebuffer(e.FRAMEBUFFER,G.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,G.c,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,G.d),e.viewport(0,0,1,1),e.depthRange(0,1),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let u=R.getCanvas().clientWidth,c=R.getCanvas().clientHeight,v=t.x/u*2-1,g=1-t.y/c*2,n=new Array(16);for(let d=0;d<4;d++){let E=l[d*4],w=l[d*4+1],r=l[d*4+3];n[d*4]=u*(E-v*r),n[d*4+1]=c*(w-g*r),n[d*4+2]=l[d*4+2],n[d*4+3]=r}et(n,a,!0);let T=new Uint8Array(4);if(e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,T),e.bindFramebuffer(e.FRAMEBUFFER,i),e.viewport(o[0],o[1],o[2],o[3]),e.depthRange(f[0],f[1]),T[2]>0&&V[T[2]-1]){let d=V[T[2]-1].t,E=d.buildings[T[0]+T[1]*256];if(E)return{tile:d,building:E}}return null}return{layer:{id:h.id||"cm-city3d",type:"custom",renderingMode:"3d",onAdd(t,l){e=l;let a=e.getExtension("WEBGL_provoking_vertex");a?(a.provokingVertexWEBGL(a.FIRST_VERTEX_CONVENTION_WEBGL),Oe=0):Oe=1;let[i,o]=[it,st].map(Te);Z={wall:_e(e,i,ze(Ue)),roof:_e(e,o,ze(Ue,!0)),wallPick:_e(e,i,Nt),roofPick:_e(e,o,Nt)};{let f=new Uint8Array(65536),u=7;for(let c=0;c<f.length;c++){u=u+1831565813|0;let v=Math.imul(u^u>>>15,1|u);v=v+Math.imul(v^v>>>7,61|v)^v,f[c]=(v^v>>>14)>>>24}pe=e.createTexture(),e.bindTexture(e.TEXTURE_2D,pe),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,f);for(let[c,v]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.REPEAT],[e.TEXTURE_WRAP_T,e.REPEAT]])e.texParameteri(e.TEXTURE_2D,c,v);e.bindTexture(e.TEXTURE_2D,null)}try{p={f:e.createFramebuffer(),tex:e.createTexture(),full:!1,ok:!1,cx:0,cy:0,R:0,at:0};let f=e.getParameter(e.FRAMEBUFFER_BINDING);e.bindTexture(e.TEXTURE_2D,p.tex),e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,1,1,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,p.f),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,p.tex,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),p.can=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,f),e.bindTexture(e.TEXTURE_2D,null)}catch{p=null}},onRemove(){W=!0;for(let t of F.values())Ce(t);F.clear();for(let t of ve.values())t.tex&&e.deleteTexture(t.tex);if(ve.clear(),Q.forEach(t=>t.terminate()),Q=[],G&&(e.deleteFramebuffer(G.f),e.deleteRenderbuffer(G.d),e.deleteTexture(G.c),G=null),p&&(e.deleteFramebuffer(p.f),e.deleteTexture(p.tex),p=null),clearTimeout(qe),Z){for(let t of[...Object.values(Z),...Object.values(Ne||{})])e.deleteProgram(t.p);Z=Ne=null}pe&&(e.deleteTexture(pe),pe=null)},render(t,l){if(W||!Z)return;P++;let a=l.modelViewProjectionMatrix,i=512*2**R.getZoom(),o=new Array(16);for(let r=0;r<4;r++)o[r]=a[r]*i,o[4+r]=a[4+r]*i,o[8+r]=a[8+r],o[12+r]=a[12+r];let f=Vt(o);ie?.frame(o,f);let c=(R.getCanvas().clientHeight||800)/2/Math.tan((l.fov||.6435)/2);me=xe&&R.getCenterElevation?.()||0;let v=Et(o,Je(f),c),g=R.getZoom();if(!Pe&&!ne&&le===0&&v.every(({t:r})=>r.state==="ready"||r.state==="empty")&&(Pe=!0),Pe&&!D.solo){for(let r=1;r<U.length;r++)if(g>=U[r].from)for(let s of Et(o,Je(f),c,r))v.push(s)}V=[],v.sort((r,s)=>r.d-s.d);let n=performance.now(),d=(R.isMoving()&&R.isZooming()?0:4)-le;for(let{t:r,d:s}of v){if(r.used=P,r.d=s,(r.state==="new"||r.state==="error"&&n>r.retryAt)&&d>0&&(d--,$e(r)),r.state==="ready"){V.push({t:r,clip:[-1,-1,r.extent+1,r.extent+1]});continue}if(r.state!=="empty")for(let m=r.z-1;m>=U[r.s].minZ;m--){let x=r.z-m,_=F.get(I(m,r.x>>x,r.y>>x,r.s));if(!_||_.state!=="ready")continue;let y=_.extent/2**x,k=(r.x-(_.x<<x))*y,A=(r.y-(_.y<<x))*y;_.used=P,V.push({t:_,clip:[k,A,k+y,A+y]});break}}if(P===1||P%120===0){let r=2**re,{bx0:s,bx1:m,by0:x,by1:_}=U[0];for(let y=Math.floor(s*r);y<=Math.floor(m*r);y++)for(let k=Math.floor(x*r);k<=Math.floor(_*r);k++){let A=Qe(re,y,k);A.keep=!0,A.state==="new"&&$e(A)}}if(V.length>250&&(V.length=250),bt(f,n),D.shadow=K,e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.STENCIL_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(h.cw?e.CW:e.CCW),he){let r=he;he=null;let s=null;try{s=Zt(r,o,f)}catch(m){h.onError?.(m)}r.done(s)}h.behind?.frame(o,{on:!ne&&R.getPitch()>18&&R.getZoom()>14,key:`${we}/${V.length}/${h.behind.rev}`,ppm:i/(Ie*Math.cos(R.getCenter().lat*Math.PI/180)),draw:()=>{et(o,f,!0);for(let r of h.behind.more)r(o,f)}});let E=f[2];if(De=q.clock>=0&&h.lit?.()||null,q.clock>=0&&(e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,De?De.tex:null)),p&&(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,p.tex)),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,pe),xt=et(o,f,!1,r=>{At(e,r.u,q,E),e.uniform1f(r.u.u_detail,ge),e.uniform1i(r.u.u_look,1),e.uniform1i(r.u.u_noise,7),e.uniform1i(r.u.u_shTex,2),e.uniform4f(r.u.u_shP,K,K>0?2*p.R/se:0,K>0?.35/p.D:0,1/se),K>0&&e.uniformMatrix3fv(r.u.u_shM,!1,Ge),e.uniform1f(r.u.u_shW,q.away),r.u.u_lampTex&&e.uniform1i(r.u.u_lampTex,3)}),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),Re>vt&&P%20===0){let r=[...ve.values()].filter(s=>s.tex&&s.used<P-2).sort((s,m)=>s.used-m.used);for(let s of r){if(Re<=vt*.8)break;e.deleteTexture(s.tex),s.tex=null,ve.delete(I(s.z,s.x,s.y)),Re--}}e.disable(e.CULL_FACE);let w=U[0].tris;w>ct&&j<2.5?j*=1.12:w<ct*.6&&j>ye&&(j=Math.max(ye,j/1.06));for(let r=1;r<U.length;r++){let s=U[r],m=$?ce.tris:ce.tris*3,x=ce.far/Se*ye;if(s.tris>m&&s.bias<5?s.bias*=1.12:(s.tris<m*.6&&s.bias>x||s.bias<x)&&(s.bias=Math.max(x,s.bias/1.06)),s.bytes>ce.mb*1048576&&P%30===0)for(let _ of[...F.values()].filter(y=>y.s===r&&y.wvao&&y.used<P-2).sort((y,k)=>y.used-k.used)){if(s.bytes<ce.mb*838860)break;Ce(_),F.delete(I(_.z,_.x,_.y,r))}}if(Ee>ft&&P%30===0){let r=[...F.values()].filter(s=>s.wvao&&!s.keep&&s.used<P-2).sort((s,m)=>s.used-m.used);for(let s of r){if(Ee<ft*.8)break;Ce(s),F.delete(I(s.z,s.x,s.y,s.s))}}if(D.want=v.length,D.bare=v.every(({t:r})=>r.state==="empty"),D.f64=a instanceof Float64Array,ne){let r=performance.now()-Mt;r>1500&&le===0&&!R.isMoving()&&R.loaded()||r>9e3?(ne=!1,R.triggerRepaint()):le===0&&setTimeout(()=>!W&&R.triggerRepaint(),400)}D.tex=Re,D.roofDraws=Xe,D.wallDraws=He,D.warm=ne,D.tiles=V.length,D.tris=xt,D.loading=le,D.mb=Ee/1048576,D.bias=j,U[1]&&(D.also=U.slice(1).map(r=>({tris:r.tris,mb:r.bytes/1048576,bias:r.bias}))),D.sets=U,D.cap=ce}},state:D,setGround(t){if(xe!==!!t){xe=!!t;for(let l of F.values())Ce(l);F.clear(),P=0,R.triggerRepaint()}},setNight(t){ut=t,q=ot(h.city,{night:ut}),R.triggerRepaint()},shade(t){return W||!Z||!P?null:(me=xe&&R.getCenterElevation?.()||0,bt(t,performance.now()),K>0?{tex:p.tex,m:Ge,rows:de,cx:p.cx,cy:p.cy,z:p.z,r:p.R,p:[K,2*p.R/se,.35/p.D,1/se]}:null)},setDetail(t){ge=t,ye=t?1:1.45,j=Math.max(j,ye),R.triggerRepaint()},pick(t){return new Promise(l=>{he={x:t.x,y:t.y,done:a=>{if(!a)return l(null);let i=a.tile,o=a.building,f=1/2**i.z;Ke={id:o.id,s:i.s},l({id:o.id,props:o.props,height:o.h,lngLat:[(i.x+o.cx/i.extent)*f*360-180,Ve((i.y+o.cy/i.extent)*f)],z:i.z})}},R.triggerRepaint(),setTimeout(()=>{he&&(he=null,l(null))},1500)})},async fullProps(t){if(t.id==null||t.z>=H)return t.props;let l=2**H;for(let a of Ke?.id===t.id?[Ke.s]:U.map((i,o)=>o)){let i=Qe(H,Math.floor(Me(t.lngLat[0])*l),Math.floor(Fe(t.lngLat[1])*l),a);i.state==="new"&&$e(i);for(let f=0;f<50&&(i.state==="loading"||i.state==="new");f++)await new Promise(u=>setTimeout(u,100));let o=i.state==="ready"?Ze(i,t.id):-1;if(o>=0)return{...t.props,...i.buildings[o].props}}return t.props},setSelected(t){Le=t;for(let l of F.values())l.state==="ready"&&(l.sel=t!=null?Ze(l,t):-1);R.triggerRepaint()},busy:()=>le>0,walls(t,l,a){let i=wt(t,l,a),o=[];for(let f=0;f<i.length;f+=2){let u=t.wAt[i[f]],c=t.wAt[i[f+1]]-u;c&&o.push([Ye(t,u),c])}return o},near:(t,l,a)=>Z?yt(t,l,a):[],stamp:()=>we,tinted:()=>!!ie,setTint(t){ie=t?t(e,{WALL_VERT:Te(it),ROOF_VERT:Te(st),FRAG:Ue,half:ze,program:_e}):null,R.triggerRepaint()}}}export{ao as createCity3D};
