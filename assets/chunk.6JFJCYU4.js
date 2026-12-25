var c={sunAzimuth:225,sunElevation:40,sunColor:[1,.97,.9],sunStrength:.44,ambientLow:[.7,.71,.74],ambientHigh:[.78,.79,.82],skyTop:[.44,.65,.89],skyHorizon:[.93,.95,.97],fog:[.91,.94,.97],fogScale:14,fogMin:13e3},f={sunColor:[.55,.62,.85],sunStrength:.12,ambientLow:[.14,.16,.24],ambientHigh:[.2,.23,.33],skyTop:[.02,.04,.1],skyHorizon:[.08,.12,.2],fog:[.05,.07,.12]};function m(t,n){let o=t*Math.PI/180,u=n*Math.PI/180;return[Math.sin(o)*Math.cos(u),-Math.cos(o)*Math.cos(u),Math.sin(u)]}function g(t,{night:n=!1}={}){let o={...c,...t&&t.light||{},...n?f:{}};return o.night=!!n,o.sun=m(o.sunAzimuth,o.sunElevation),o}var a=(t,n)=>Math.max(t.fogMin,n*t.fogScale);var h=`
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
`;function _(t,n,o,u){let i=(e,r,s=1)=>{n[e]&&t.uniform3f(n[e],r[0]*s,r[1]*s,r[2]*s)};i("u_sun",o.sun),i("u_sunCol",o.sunColor,o.sunStrength),i("u_ambLo",o.ambientLow),i("u_ambHi",o.ambientHigh),i("u_skyTop",o.skyTop),i("u_skyHor",o.skyHorizon),i("u_fog",o.fog),n.u_fogDist&&t.uniform1f(n.u_fogDist,a(o,u)),n.u_night&&t.uniform1f(n.u_night,o.night?1:0)}export{m as a,g as b,h as c,_ as d};
