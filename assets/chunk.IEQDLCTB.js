function f(e,n,v){let c=e.createProgram();for(let[r,o]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,v]]){let t=e.createShader(r);e.shaderSource(t,o),e.compileShader(t),e.attachShader(c,t),e.deleteShader(t)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){let r=[e.getProgramInfoLog(c),...e.getAttachedShaders(c).map(o=>e.getShaderInfoLog(o))].join(`
`);throw e.deleteProgram(c),new Error("雪山着色器编不过："+r)}let a={};for(let r=0,o=e.getProgramParameter(c,e.ACTIVE_UNIFORMS);r<o;r++){let t=e.getActiveUniform(c,r).name.replace(/\[0\]$/,"");a[t]=e.getUniformLocation(c,t)}return{p:c,u:a}}var m=`
vec2 coatHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
vec3 coat(float r) { const vec3 C[12] = vec3[12](vec3(.76, .10, .12), vec3(.93, .40, .07), vec3(.94, .74, .12), vec3(.52, .70, .16), vec3(.04, .50, .54), vec3(.14, .45, .80), vec3(.09, .15, .36), vec3(.42, .17, .50), vec3(.88, .26, .47), vec3(.08, .09, .11), vec3(.42, .44, .47), vec3(.10, .30, .24)); return C[int(fract(r) * 11.99)]; }
vec3 pants(float r) { const vec3 C[6] = vec3[6](vec3(.07, .08, .10), vec3(.11, .12, .15), vec3(.09, .13, .25), vec3(.36, .31, .24), vec3(.24, .25, .27), vec3(.45, .12, .13)); return C[int(fract(r) * 5.99)]; }
`,p=`
uniform vec3 u_zb;
vec4 cmDepth(vec4 p) { float W = p.w; if (W > 0.) { float zn = p.z / W + u_zb.x / (W + u_zb.y + W * u_zb.z) * (u_zb.y + W * u_zb.z) / W; p.z = (zn > .9999 ? 1. - .0001 / (1. + (zn - .9999) * 2e4) : zn) * W; } return p; }
`;export{f as a,m as b,p as c};
