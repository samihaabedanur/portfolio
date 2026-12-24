/* Samiha's avatar on the opening page: her own drawings, brought to life. Her eyes follow the mouse and blink, her head and hair move,
   and she waves, sketches, takes a picture, drinks coffee and thinks, one after the other. A click makes her wave. */
(() => {
  const cv = document.getElementById("samiha"), box = document.getElementById("sam"), gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) { box.hidden = true; return; }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = t => t * t * (3 - 2 * t);
  // each eye: centre, radii, tilt, highlight, box, lower lid
  const EYES = {"notes":[[305.4,448.8,28.2,42.0,0,-13.2,-15.6,7.2,245.0,373.0,382.0,521.0,475.2],[518.4,460.8,39.6,50.4,0,-19.8,-5.4,8.4,437.0,387.0,635.0,538.0,491.5]],"cup":[[302.9,592.8,28.6,39.6,0,-15.0,-11.0,7.9,229.0,524.0,357.0,647.0,609.0],[484.4,595.4,35.2,40.9,0,-16.5,-7.7,7.9,409.0,523.0,582.0,658.0,616.2]],"camera":[],"wave":[[322.7,566.8,31.5,41.4,0,-13.2,-14.7,8.4,243.0,492.0,380.0,624.0,583.0]],"book":[[301.1,576.3,27.7,37.8,0,-12.5,-15.4,7.5,229.0,508.0,354.0,630.0,591.7],[498.7,579.2,35.6,41.8,0,-17.6,-11.0,7.5,398.0,514.0,578.0,647.0,605.7]]};
  // the part of each picture that moves (centre, size, pivot), and the middle of the face
  const PART = { notes: [440, 960, 210, 640, 1120], cup: [359, 850, 240, 359, 1100], camera: [346, 640, 230, 346, 1000], wave: [115, 815, 230, 190, 1030], book: [250, 1010, 220, 300, 1200] };
  const FACE = { notes: [440, 460], cup: [385, 620], camera: [470, 620], wave: [420, 600], book: [385, 600] }, TURN = ["wave", "notes", "camera", "book", "cup"];
  const FS = `precision highp float;varying vec2 v;uniform sampler2D X;uniform vec4 A;uniform vec3 P;uniform vec2 L,Q,F;uniform float T,B,E,Z,G;uniform vec4 e0[2],e1[2],e2[2];
  vec4 tx(float i,vec2 q){vec2 u=q/vec2(960.,1200.);if(u.x<.002||u.x>.998||u.y<0.||u.y>1.)return vec4(0.);return texture2D(X,vec2((u.x+i)/3.,u.y));}
  void main(){vec2 q=(v-vec2(.5,1.))/.93*vec2(960.,1200.)+vec2(480.,1200.);float up=1.-q.y/1200.;
    q.y=1200.-(1200.-q.y)/(1.+.008*sin(T*1.7));q.x-=E*95.*up*up;q.x-=sin(T*1.5+q.y*.009)*5.*smoothstep(170.,430.,abs(q.x-480.))*smoothstep(.1,.35,up);
    vec2 f=(q-F)/vec2(250.,230.);q-=L*vec2(17.,12.)*exp(-dot(f,f)*1.3);
    float w=1.-smoothstep(A.z*.45,A.z*1.25,length(q-A.xy));float a=P.z*w,s=sin(a),c=cos(a);vec2 r=q-Q;q=mix(q,vec2(c*r.x+s*r.y,-s*r.x+c*r.y)+Q,step(.0001,w));q-=P.xy*w;
    vec4 o=tx(0.,q);vec3 m=tx(2.,q).rgb;vec3 k=o.rgb;
    for(int i=0;i<2;i++){vec4 b=e2[i];if(b.z<1.)continue;if(q.x>b.x&&q.x<b.z&&q.y>b.y&&q.y<b.w){vec4 h=e1[i];vec2 z=q;float cu=(q.x-(b.x+b.z)*.5)/((b.z-b.x)*.5);z.y=h.w+(q.y-h.w-B*9.*(1.-cu*cu))/max(1.-B,.13);
      vec3 mz=z.y>b.y&&z.y<b.w?tx(2.,z).rgb:vec3(0.);vec3 y=tx(0.,z).rgb;vec2 d=z-e0[i].xy-L*vec2(13.,9.);float t=radians(h.x),ct=cos(t),st=sin(t);vec2 n=vec2(ct*d.x+st*d.y,-st*d.x+ct*d.y)/e0[i].zw;float l=length(n);
      vec3 pu=mix(vec3(.02,.01,.03),vec3(.25,.15,.22),smoothstep(.3,.62,n.y)*(1.-smoothstep(.72,.84,l)));vec2 hl=d-h.yz;pu=mix(pu,vec3(1.),1.-smoothstep(6.5,8.5,length(hl)));
      y=mix(y,pu,(1.-smoothstep(.96,1.03,l))*mz.g);y=mix(y,vec3(.04,.02,.05),smoothstep(.55,.85,B));k=mix(mix(k,tx(1.,q).rgb,m.b),y,mz.b);}}
    
    if(G>.01){vec2 j=q-vec2(434.,548.);float st=exp(-dot(j,j)/2600.)+.9*exp(-abs(j.x)*.02-abs(j.y)*.25)+.9*exp(-abs(j.y)*.02-abs(j.x)*.25);st=clamp(st*G,0.,1.);k=mix(k,vec3(1.,.98,.93),st);o.a=max(o.a,st);}
    gl_FragColor=vec4(k,o.a)*Z;}`;
  const make = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, make(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}")); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, "a"); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = Object.fromEntries(["A", "P", "L", "Q", "F", "T", "B", "E", "Z", "G", "e0", "e1", "e2"].map(n => [n, gl.getUniformLocation(pr, n)])), tex = {};
  const load = n => { const i = new Image(); i.onload = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tex[n] = t; if (n === pose) { box.classList.add("here"); hold = performance.now() + 7000; } }; i.src = `images/me/${n}.webp`; };
  let pose = "wave", from = null, change = -1e4, hold = Infinity, turn = 0; load(pose); setTimeout(() => TURN.slice(1).forEach(load), 900);
  function want(p, ms) { const now = performance.now(); if (!tex[p] || now - change < 700) return; hold = now + ms; if (p === pose) return; from = pose; pose = p; change = now; }
  box.onclick = () => { want("wave", 4500); turn = 0; };
  let cx = innerWidth * .4, cy = innerHeight * .4, idle = -1e4, lx = 0, ly = 0, lean = 0, blink = 0, nextB = performance.now() + 2200, last = performance.now(), seen = true;
  for (const n of ["pointermove", "pointerdown"]) addEventListener(n, e => { cx = e.clientX; cy = e.clientY; idle = performance.now(); }, { passive: true });
  new IntersectionObserver(e => seen = e.at(-1).isIntersecting).observe(box);
  const act = (n, t) => { // what the moving hand does: shift x, y and turn
    if (reduce) return [0, 0, 0]; const on = (len, busy) => { const k = t % len; return smooth(clamp(k * 3)) * smooth(clamp((busy - k) * 3)); };
    if (n === "wave") return [0, 0, Math.sin(t * 7.5) * .17 * on(3.6, 2.8)]; if (n === "notes") { const k = on(4.6, 3.4); return [(Math.sin(t * 9) * 7 + Math.sin(t * 1.9) * 9) * k, Math.cos(t * 13) * 4 * k, 0]; }
    if (n === "cup") return [0, -26 * on(6, 2.4), 0]; if (n === "camera") return [0, 6 * on(4, .7), 0]; return [0, Math.sin(t * .9) * 6, Math.sin(t * .7) * .015];
  };
  function draw(n, a, t) {
    if (!tex[n] || a <= 0) return; gl.bindTexture(gl.TEXTURE_2D, tex[n]); const p = PART[n], e = EYES[n], [sx, sy, r] = act(n, t), z = [0, 1].map(i => e[i] || Array(13).fill(0));
    gl.uniform4f(u.A, p[0], p[1], p[2], 0); gl.uniform2f(u.Q, p[3], p[4]); gl.uniform3f(u.P, sx, sy, r); gl.uniform2f(u.F, ...FACE[n]); gl.uniform1f(u.Z, a);
    gl.uniform4fv(u.e0, z.flatMap(k => k.slice(0, 4))); gl.uniform4fv(u.e1, z.flatMap(k => [k[4], k[5], k[6], k[12]])); gl.uniform4fv(u.e2, z.flatMap(k => k.slice(8, 12)));
    const f = n === "camera" && !reduce ? (t % 4) - .35 : -1; gl.uniform1f(u.G, f > 0 && f < .45 ? Math.pow(1 - f / .45, 2) * .7 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    requestAnimationFrame(loop); if (document.hidden || window.WALKING || !seen) { last = now; return; } const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now;
    if (now > hold && !reduce) { const n = TURN[++turn % TURN.length]; if (tex[n]) want(n, n === "camera" ? 5000 : 7500); else hold = now + 2000; }
    const r = box.getBoundingClientRect(), px = Math.round(r.width * Math.min(devicePixelRatio || 1, 2) / 40) * 40; if (px && cv.width !== px) { cv.width = px; cv.height = px * 1.25; gl.viewport(0, 0, cv.width, cv.height); }
    // look at the mouse; look around when it rests
    const w = now - idle > 4500 && !reduce, tx = w ? Math.sin(t * .6) * .9 * Math.sin(t * .23) : clamp((cx - r.left - r.width / 2) / (innerWidth * .3), -1, 1), ty = w ? Math.sin(t * .43) * .5 : clamp((cy - r.top - r.height * .45) / (innerHeight * .35), -1, 1), e = 1 - Math.exp(-dt * 7); lx += (tx - lx) * e; ly += (ty - ly) * e;
    lean += (lx * .22 + (reduce ? 0 : Math.sin(t * .8) * .05) - lean) * (1 - Math.exp(-dt * 4));
    if (now > nextB) { const b = (now - nextB) / 190; blink = b < 1 ? Math.sin(Math.PI * b) : 0; if (b >= 1) nextB = now + (Math.random() < .2 ? 160 : 2200 + Math.random() * 3200); }
    gl.uniform2f(u.L, lx, ly); gl.uniform1f(u.T, reduce ? 0 : t); gl.uniform1f(u.B, reduce ? 0 : blink); gl.uniform1f(u.E, lean);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); const k = (now - change) / 1000; if (from && k < .6) draw(from, 1 - smooth(clamp((k - .22) / .34)), t); draw(pose, from ? smooth(clamp(k / .38)) : 1, t);
  }
  requestAnimationFrame(loop);
})();
