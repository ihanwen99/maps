import{b as k,g as P}from"./chunk.NHPWXC67.js";var z={sunAzimuth:225,sunElevation:40,sunColor:[1,.97,.9],sunStrength:.44,ambientLow:[.7,.71,.74],ambientHigh:[.78,.79,.82],skyTop:[.44,.65,.89],skyHorizon:[.93,.95,.97],fog:[.91,.94,.97],fogScale:14,fogMin:13e3},R={sunColor:[.55,.62,.85],sunStrength:.12,ambientLow:[.14,.16,.24],ambientHigh:[.2,.23,.33],skyTop:[.02,.04,.1],skyHorizon:[.08,.12,.2],fog:[.05,.07,.12]},c=[[-14,{sunColor:[.55,.64,.9],sunStrength:.13,ambientLow:[.17,.18,.27],ambientHigh:[.19,.22,.33],skyTop:[.03,.05,.13],skyHorizon:[.14,.16,.27],fog:[.09,.11,.19]}],[-8,{sunColor:[.55,.64,.9],sunStrength:.04,ambientLow:[.18,.2,.32],ambientHigh:[.22,.26,.41],skyTop:[.06,.1,.26],skyHorizon:[.3,.29,.44],fog:[.17,.19,.32]}],[-4,{sunColor:[1,.45,.36],sunStrength:0,ambientLow:[.25,.26,.4],ambientHigh:[.32,.34,.51],skyTop:[.14,.2,.45],skyHorizon:[.62,.46,.53],fog:[.39,.35,.47]}],[0,{sunColor:[1,.5,.27],sunStrength:.34,ambientLow:[.37,.36,.48],ambientHigh:[.45,.43,.56],skyTop:[.27,.36,.63],skyHorizon:[.9,.64,.54],fog:[.71,.57,.57]}],[4,{sunColor:[1,.64,.34],sunStrength:.62,ambientLow:[.48,.47,.56],ambientHigh:[.57,.55,.65],skyTop:[.36,.5,.77],skyHorizon:[.97,.8,.63],fog:[.86,.75,.67]}],[12,{sunColor:[1,.84,.62],sunStrength:.56,ambientLow:[.62,.62,.68],ambientHigh:[.7,.7,.76],skyTop:[.4,.58,.85],skyHorizon:[.98,.91,.81],fog:[.93,.9,.85]}],[30,null]],W=["sunColor","sunStrength","ambientLow","ambientHigh","skyTop","skyHorizon","fog"],v=o=>Math.min(1,Math.max(0,o)),y=(o,n,t)=>{let a=v((t-o)/(n-o));return a*a*(3-2*a)},w=(o,n,t)=>Array.isArray(o)?o.map((a,e)=>a+(n[e]-a)*t):o+(n-o)*t;function x(o,n){let t=o*Math.PI/180,a=n*Math.PI/180;return[Math.sin(t)*Math.cos(a),-Math.cos(t)*Math.cos(a),Math.sin(a)]}function E(o){let{base:n,dark:t,still:a}=o.of,e=k;if(a||e.time==null)Object.assign(o,n,t?R:null,{night:t?1:0,lamps:t?1:0,clock:-1,low:0,away:0,shadow:t?0:1,glow:[0,0,0],windows:0,gndA:t?[.2,.22,.3]:[1,1,1],gndS:[0,0,0],nk:t?[.25,.25,.25]:[1,1,1]}),o.sun=x(o.sunAzimuth,o.sunElevation);else{let i=e.alt,r=c.findIndex(([s])=>s>i),[u,l]=c[Math.max(0,r<0?c.length-1:r-1)],[_,g]=c[r<0?c.length-1:r],G=_>u?v((i-u)/(_-u)):0;Object.assign(o,n);for(let s of W)o[s]=w((l||n)[s],(g||n)[s],G);let h=e.weather,p=y(.4,.95,Math.max(h.cloud,h.rain,h.snow,h.fog*.8)),U=e.day;o.sunStrength*=1-p*.7;for(let s of["skyTop","skyHorizon","fog"])o[s]=w(o[s],o[s].map(()=>(o[s][0]+o[s][1]+o[s][2])/3),p*.6);if(o.sun=i>-4?x(e.az,Math.max(i,.8)):x(150,48),e.moon){let s=e.moon.light*(1-p),f=v(s*6),D=o.sun.map((m,K)=>m+(e.moon.dir[K]-m)*f),F=Math.hypot(...D)||1;o.sun=D.map(m=>m/F),o.sunStrength+=.2*s,o.ambientHigh=o.ambientHigh.map(m=>m*(1+.3*s)),o.ambientLow=o.ambientLow.map(m=>m*(1+.2*s))}o.night=1-U,o.lamps=Math.max(e.lamps,h.cloud*h.rain*.4),o.clock=((e.time-720)%1440+1440)%1440,o.windows=Math.max(1-y(-4.5,9,i),p*.35);let H=x(e.az,i),M=x(n.sunAzimuth,n.sunElevation);o.away=y(4,24,Math.acos(Math.max(-1,Math.min(1,H[0]*M[0]+H[1]*M[1]+H[2]*M[2])))*57.2958),o.low=1-y(2,13,i),o.shadow=y(1.2,6,i)*(1-p*.92),o.glow=[1,.46,.16].map(s=>s*e.warm*.5*(1-p));let S=Math.sin(n.sunElevation*Math.PI/180),j=Math.pow(Math.max(0,Math.sin(i*Math.PI/180))/S,.62),I=[0,1,2].map(s=>n.ambientHigh[s]+n.sunColor[s]*n.sunStrength*S);o.gndA=I.map((s,f)=>o.ambientHigh[f]/s),o.gndS=I.map((s,f)=>o.sunColor[f]*o.sunStrength*S*j/s*(i>-4?1:0));let O=s=>(s[0]+s[1]+s[2])/3,q=O(o.ambientHigh)/O(n.ambientHigh);o.nk=o.ambientHigh.map((s,f)=>w(q,s/n.ambientHigh[f],.8))}o.rev=(o.rev||0)+1}var T=new Set;function J(o,n){let t={};return Object.defineProperty(t,"of",{value:{base:{...z,...o&&o.light||{}},dark:!!n?.night,still:!n}}),E(t),n&&T.add(new WeakRef(t)),t}P(()=>{for(let o of T){let n=o.deref();n?E(n):T.delete(o)}});var C=0,Q=o=>{C=k.time==null?0:Math.cos((o-k.az)*Math.PI/180)},A=(o,n,t)=>{if(n.clock<0)return o;let a=o.map((i,r)=>Math.max(0,i+n.glow[r]*t*Math.max(0,C)**3-[.1,.05,0][r]*k.warm*t*Math.max(0,-C))),e=Math.max(...a);return e>.98?a.map(i=>i/e*.98*.86+.98*.14):a},N=(o,n)=>Math.max(o.fogMin,n*o.fogScale),b=o=>"#"+o.map(n=>Math.round(Math.max(0,Math.min(1,n))*255).toString(16).padStart(2,"0")).join("");function X(o){return{"sky-color":b(o.skyTop),"horizon-color":b(A(o.skyHorizon,o,.9)),"fog-color":b(A(o.fog,o,.6)),"sky-horizon-blend":.75,"horizon-fog-blend":.8,"fog-ground-blend":.45,"atmosphere-blend":0}}function Z(o){let n=c.findIndex(([g])=>g>o),t=n<0?c.length-1:n,a=Math.max(0,n<0?t:n-1),[e,i]=c[a],[r,u]=c[t],l=r>e?v((o-e)/(r-e)):0,_=g=>w((i||z)[g],(u||z)[g],l);return b(w(_("skyTop"),_("skyHorizon"),.42+.35*Math.max(0,1-Math.abs(o-1)/9)))}var $=`
vec3 cmShade(vec3 c) {
  float l = dot(c, vec3(.3,.59,.11)), k = smoothstep(.50, .18, l) * smoothstep(.015, .06, c.b - max(c.r, c.g));
  return mix(c, l * vec3(.95, 1., 1.09), .88 * k) * (1. + .55 * k * smoothstep(.36, .10, l));
}`,L=.06;function oo(o){let n=o.shaderSource.bind(o),t="color.a*=u_opacity;vec3 rgb=color.rgb;";o.shaderSource=(a,e)=>n(a,e.includes("u_spin_weights")&&e.includes(t)?e.replace(t,"color.a*=u_opacity;if(u_spin_weights.z>.0003)color.rgb=cmShade(color.rgb);vec3 rgb=color.rgb;").replace("uniform float u_fade_t;",`${$}
uniform float u_fade_t;`):e)}var V=`// 云影：这一点该乘上多少。p 和镜头 cam 是同一套坐标（米，哪套都行），影子照着镜头的相对位置去小图里查。没有云影时是 1
uniform sampler2D u_cloud; uniform vec4 u_cs; uniform vec2 u_csk; // u_cs：小图中心离镜头多远 x、y，一米占半张图的多少，强度｜u_csk：每高一米影子往哪挪几米
vec3 cmCloud(vec3 p, vec3 cam) {
  if (u_cs.w <= 0.) return vec3(1.);
  vec2 q = (p.xy - cam.xy - u_cs.xy - u_csk * p.z) * u_cs.z;
  return mix(vec3(1.), vec3(.62, .67, .75), textureLod(u_cloud, q * .5 + .5, 0.).r * (1. - smoothstep(.86, .98, max(abs(q.x), abs(q.y)))) * u_cs.w);
}
`,no=`
uniform vec3 u_sun; uniform vec3 u_sunCol; uniform vec3 u_ambLo; uniform vec3 u_ambHi;
uniform vec3 u_skyTop; uniform vec3 u_skyHor; uniform vec3 u_fog; uniform float u_fogDist; uniform float u_night;
// 沿 dir 方向看到的天空（dir.z 朝上）。地平线偏白，往上变蓝。朝下的方向给地平线的颜色，调用的人自己决定映什么。
#ifdef CLOCK
uniform vec3 u_glow; uniform vec3 u_gndA; uniform vec3 u_gndS; uniform vec3 u_nk; uniform float u_low; uniform float u_lamps; uniform float u_windows; uniform float u_clock;
vec3 cmSky(vec3 dir) { // 日出日落时太阳那一侧的天边更亮更暖
  float g = max(dot(dir, normalize(vec3(u_sun.xy, .06))), 0.);
  float g4 = g * g; g4 *= g4; float g8 = g4 * g4;
  return mix(u_skyHor, u_skyTop, pow(clamp(dir.z, 0., 1.), .55)) + u_glow * (g4 * .75 + g8 * g8 * g8) * (1. - .7 * clamp(dir.z * 2., 0., 1.));
}
#else
vec3 cmSky(vec3 dir) { return mix(u_skyHor, u_skyTop, pow(clamp(dir.z, 0., 1.), .55)); }
#endif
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
${V}`,d={k:0,x:0,y:0,r:1,sx:0,sy:0},Y=9,to=o=>o.replace(`#version 300 es
`,`#version 300 es
#define CLOCK
`);function eo(o,n,t,a){let e=(r,u,l=1)=>{n[r]&&o.uniform3f(n[r],u[0]*l,u[1]*l,u[2]*l)},i=(r,u)=>{n[r]&&o.uniform1f(n[r],u)};e("u_sun",t.sun),e("u_sunCol",t.sunColor,t.sunStrength),e("u_ambLo",t.ambientLow),e("u_ambHi",t.ambientHigh),e("u_skyTop",t.skyTop),e("u_skyHor",t.skyHorizon),e("u_fog",A(t.fog,t,.6)),i("u_fogDist",N(t,a)),i("u_night",+t.night),e("u_glow",t.glow),e("u_gndA",t.gndA),e("u_gndS",t.gndS),e("u_nk",t.nk),i("u_low",t.low),i("u_lamps",t.lamps),i("u_windows",t.windows),i("u_clock",t.clock),n.u_cs&&(o.uniform4f(n.u_cs,d.x,d.y,1/d.r,d.k),o.uniform2f(n.u_csk,d.sx,d.sy),o.uniform1i(n.u_cloud,Y))}export{x as a,J as b,Q as c,X as d,Z as e,$ as f,L as g,oo as h,V as i,no as j,d as k,Y as l,to as m,eo as n};
