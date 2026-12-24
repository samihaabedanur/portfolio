/* The living background. It opens as soft gradients with large blurred clouds, turns into square pixels from the top right corner, and changes with the page.
   The green part has trees and grass drawn on the same pixel grid. Casa Batlló, Casa Milà and the cathedral of the Gothic Quarter take turns on the About page, always in pixels. */
(() => {
  const PAL = { // base, then four drifting colours
    home:    ["#e9e5ff", "#9d8cff", "#ff93a0", "#ffba85", "#7fb8ff"],
    about:   ["#e8f2fb", "#a9c8f2", "#cfe1ff", "#fbf5d6", "#dcd9fb"],
    cv:      ["#fdf3ea", "#ffab7d", "#ffcfae", "#ffe6c2", "#fff2ea"],
    work:    ["#f3f8ec", "#a9d9ae", "#d3ebb9", "#fdf3c9", "#c8e8df"],
    ai:      ["#fbf1f3", "#f7bcd0", "#ffd9e2", "#dfe0ff", "#fdf1f5"],
    contact: ["#f7ecf8", "#c0b1fb", "#ffbdb2", "#ffd3e8", "#cfe1ff"],
  };
  const SCENE = { home: 0, about: 1 }, WASH = [.26, .5], DRIFT = [1, .7]; // the blurred clouds: how strong and how fast
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = t => t * t * (3 - 2 * t);
  const cv = document.getElementById("bg"), gl = cv.getContext("webgl", { antialias: false, alpha: false });
  const BG = window.BG = { mode: "auto", dots: 0, look: { x: .5, y: .5 } };
  if (!gl) { cv.remove(); return; }
  const FS = `precision highp float;
  uniform vec2 R,M;uniform float T,K,D,C,F,S,L,H;uniform vec2 HM;uniform vec3 A[5],B[5];uniform sampler2D N,G,Y,Z,I,J;uniform vec4 V,W,O;uniform vec2 Q,E;uniform sampler2D X1;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  vec3 field(vec3 c[5],vec2 p,float s){vec3 o=c[0];p+=.16*vec2(n(p*1.6+T*.05+s),n(p*1.6-T*.04+s+9.))-.08;
    for(int i=1;i<5;i++){float j=float(i);vec2 q=vec2(.5+.48*sin(j*2.1+s+T*.055*(1.+j*.22)),.5+.46*cos(j*1.7+s*1.3+T*.047*(1.+j*.18)));q+=(M-.5)*.08*(j-2.5);
      vec2 d=(p-q)*vec2(max(1.,R.x/R.y*.72),1.);o=mix(o,c[i],.9*exp(-dot(d,d)*(4.6+j*.7)));}return o;}
  vec4 fam(vec2 p){float a=R.x/R.y,w=a>1.?.92/a:1.35;vec2 u=vec2((p.x-F)/w+.5,p.y/.92+.02);u.x+=(M.x-.5)*-.02;u.y+=S*.05;
    vec2 v=u+vec2((M.x-.5)*.012,(M.y-.5)*.006);float e=.3+1.5*(1.-smoothstep(.0,.3,u.y));
    float b=0.,f=0.;if(u.x>.0&&u.x<1.&&u.y<1.&&u.y>0.)b=texture2D(N,vec2(u.x,1.-u.y),e*.6).a;if(v.x>.0&&v.x<1.&&v.y<1.&&v.y>0.)f=texture2D(G,vec2(v.x,1.-v.y),e*.35).a;
    float g=smoothstep(.0,.26,u.y);return vec4(b*g,f*g,u.y,0.);}
  vec4 scn(sampler2D t,vec2 p,float dr,float k){float a=R.x/R.y,g=smoothstep(.0,.8,p.y);vec2 u=vec2((p.x-.5)*min(a,2.)*.5+.5,1.-p.y);u.x+=T*.0035*dr+(M.x-.5)*.03+(1.-dr)*sin(T*.7+p.x*9.)*.004*g;u.y+=k+(M.y-.5)*.012;if(u.y<0.||u.y>1.)return vec4(0.);u.x=fract(u.x);return texture2D(t,u);}
  vec3 land(vec3 c,vec2 p,float up,float k){vec2 id=floor(p*R/(z0*.5)+.01);id.y+=floor(up*Q.y);id.x+=floor((M.x-.5)*-4.+.5);
    vec4 b=texture2D(I,(id+.5)/Q);float sw=floor(sin(T*.8+id.x*.045)*2.4*smoothstep(4.,Q.y*.16,id.y)+.5);vec4 f=texture2D(J,(id+vec2(sw+.5,.5))/Q);
    float far=1.-smoothstep(.35,.85,p.y)*.35;b*=.08*k*far*step(0.,id.y);f*=(.26-.18*smoothstep(.05,.2,p.y))*k*step(0.,id.y);c=c*(1.-b.a)+b.rgb;return c*(1.-f.a)+f.rgb;}
  // the opening page: large soft clouds in lighter tints of the same colours
  vec3 sky(vec3 c,vec3 k,vec2 p,float a){vec2 q=vec2(p.x*R.x/R.y,p.y*1.7)*1.5+vec2(T*.016,0.);q+=.55*vec2(n(q*1.3+4.),n(q*1.3+11.));
    float f=n(q)*.5+n(q*2.1+3.)*.26+n(q*4.3+7.)*.14+n(q*8.7+T*.03)*.1,m=smoothstep(.45,.64,f),e=smoothstep(.38,.5,f)*(1.-m);
    c=mix(c,mix(k,c*c,.35),e*.34*a);return mix(c,mix(k,vec3(1.),.74),m*.8*a);}
  vec3 col(vec2 p){float w=smoothstep(0.,1.,K*2.1-(p.y*.75+n(p*2.2+3.)*.45));vec3 c=mix(field(A,p+vec2(0.,-K*.35),1.),field(B,p+vec2(0.,(1.-K)*.35),4.),w);
    vec4 y=scn(Y,p,V.z,-K*.18)*V.x*(1.-w)*(1.-smoothstep(.55,1.,K)),z=scn(Z,p,V.w,(1.-K)*.18)*V.y*w;c=c*(1.-y.a)+y.rgb;c=c*(1.-z.a)+z.rgb;if(HM.x>0.)c=sky(c,field(A,p+vec2(.22,-.16),1.),p,HM.x*(1.-w));if(HM.y>0.)c=sky(c,field(B,p+vec2(.22,-.16),4.),p,HM.y*w);if(E.x>0.)c=land(c,p,0.,(1.-w)*(1.-smoothstep(.55,1.,K)));if(E.y>0.)c=land(c,p,(1.-K)*.3,w);
    return c;}
  mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
  float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
  float box(vec2 q,float r,float aa){return smoothstep(r+aa,r-aa,max(abs(q.x),abs(q.y)));}
  // the change between gradient and pixels is a wave from the top right to the bottom left: where a point lies from it, and how far a square has changed
  float wave(vec2 p){return (1.-p.x)*.45+(1.-p.y)*.55+(n(p*3.+T*.12)-.5)*.2-(H*1.7-.35);}
  float pr(vec2 id,float cell){return H>0.?mix(D,1.-D,smoothstep(.05,-.16,wave((id+.5)*cell/R))):D;}
  void main(){vec2 fc=gl_FragCoord.xy;float core=0.,halo=0.;
    if(H>0.){float d=wave(fc/R);fc+=vec2(.8,1.)*z0*2.5*exp(-d*d*42.)*sin(d*16.);} // it bends the colours a little, like water
    // the cursor: a white hole that bends the page's colours and squares around itself
    if(O.z>.003){vec2 q=fc-O.xy;float d=length(q)/O.w,g=O.z*exp(-d*d*1.1);q=rot(g*2.)*q*(1.+g*1.15/(d+.3));fc=O.xy+q;
      core=O.z*(smoothstep(.36,.04,d)+.75*exp(-pow((d-.46)*11.,2.)));halo=O.z*exp(-pow((d-.72)*3.6,2.));}
    vec2 p=fc/R;vec3 c=col(p),base=c;
    if(D>.002||H>0.){
      vec2 g=fc/z0,id=floor(g);float q=pr(id,z0),on=smoothstep(0.,1.,q);
      if(on>.002){vec3 k=col((id+.5)*z0/R);
        float wv=n((id+.5)*z0/R*vec2(R.x/R.y,1.)*3.2+vec2(T*.1,-T*.06)),l=dot(k,vec3(.3,.5,.2)),rr=clamp(.13+.24*wv+.55*(.9-l),.1,.42)*on;
        float m=box(fract(g)-.5,rr,.8/z0)*smoothstep(.02,.16,rr);
        vec3 ink=pow(k,vec3(2.3))*.97,paper=mix(k,vec3(1.),.32*on);c=mix(paper,ink,m*mix(.42,.85,smoothstep(.35,.85,p.x))*on);}
    }
    // the building is always made of pixels, on the same grid and in the same colours as the page behind it, only a little deeper
    if(C>.001){vec2 g=fc/z0,q=(floor(g)+.5)*z0/R;vec4 s=fam(q);vec3 deep=pow(col(q),vec3(3.7));
      float a=max(s.x*.3,s.y*.58);c=mix(c,deep,a*C*mix(.22,1.,box(fract(g)-.5,.42,.8/z0)));}
    c=mix(c,pow(c,vec3(2.)),halo*.14);c=mix(c,vec3(1.),clamp(core,0.,1.)*.15);
    // the title bends only a little, so it can always be read
    fc=mix(gl_FragCoord.xy,fc,.16);p=fc/R;
    // the title: tinted glass in the colours behind it, built from smaller squares once the page is in pixels
    if(W.z>.5){vec2 v=vec2(p.x,(fc.y-W.x)/W.y);if(v.y>0.&&v.y<1.){
      vec2 g=fc/W.w,id=floor(g),cv=(id+.5)*W.w;vec3 tx=texture2D(X1,vec2(cv.x/R.x,1.-(cv.y-W.x)/W.y)).rgb;
      float s=texture2D(X1,vec2(v.x,1.-v.y)).r,e=texture2D(X1,vec2(v.x,1.-v.y)+vec2(-2.,-2.)/vec2(R.x,W.y)).r,a=s;
      float on=max(step(.36,tx.g),step(.36,tx.b)),x=max(smoothstep(.36,.56,tx.g),smoothstep(.36,.56,tx.b)*(.56+.44*cos(T*6.2832)))*box(fract(g)-.5,.45,.7/W.w);
      float gr=lum(base);vec3 dp=clamp(vec3(gr)+(base-gr)*4.2,0.,1.);dp.g*=.42;dp*=min(1.,.27/max(lum(dp),.05));dp=mix(dp,vec3(.24,.08,.56),.34);
      float sh=exp(-pow((fract(p.x*.9+p.y*.45-T*.085)-.5)*8.,2.));vec3 lit=mix(dp,mix(base,vec3(1.),.35),sh*mix(.38,.16,on));
      lit+=max(0.,s-e)*.32*(1.-on)+(h(id+floor(T*2.))-.5)*.16*on;c=mix(c,lit,max(a,x)*.9);}}
    c=mix(c,vec3(1.),L);
    // small pixels in bright colours grow on the wave itself
    if(H>0.){vec2 g=gl_FragCoord.xy/z0,id=floor(g),q=(id+.5)*z0/R;float d=wave(q),r=h(id+3.),b=exp(-d*d*(d>0.?150.:38.)),s=smoothstep(.0,1.,b*(.55+.75*r));
      vec3 k=field(B,q,4.);float l=lum(k);k=clamp(vec3(l)+(k-l)*2.6,0.,1.);k=mix(k*k,mix(vec3(.42,.36,.96),vec3(.98,.46,.62),smoothstep(.15,.85,q.x+.25*sin(T*.4+q.y*4.))),.82);
      c=mix(c,k,box(fract(g)-.5,.46*s,.8/z0)*smoothstep(.06,.3,s)*.62);c+=.05*exp(-pow((d-.05)*16.,2.));}
    c+=(h(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`;
  const make = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const P = gl.createProgram(); gl.attachShader(P, make(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}")); gl.attachShader(P, make(gl.FRAGMENT_SHADER, FS.replace("uniform float T,", "uniform float z0,T,"))); gl.linkProgram(P); gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(P, "a"), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(P, n), u = Object.fromEntries(["R", "M", "T", "K", "D", "C", "F", "S", "A", "B", "N", "G", "z0", "L", "Y", "Z", "V", "I", "J", "Q", "E", "W", "O", "X1", "H", "HM"].map(n => [n, U(n)]));

  /* three buildings of Barcelona, each drawn from scratch as two layers: the body with its openings, and the details that sit on it */
  const X = 1024, TAU = Math.PI * 2;
  const layer = draw => { const c = document.createElement("canvas"); c.width = c.height = X; const g = c.getContext("2d"); g.fillStyle = g.strokeStyle = "#fff"; g.lineCap = g.lineJoin = "round"; draw(g); return c; };
  const path = (g, d, how = "fill") => g[how](new Path2D(d)), carve = (g, f) => { g.save(); g.globalCompositeOperation = "destination-out"; f(); g.restore(); };
  const oval = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, TAU); g.fill(); }, round = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const lancet = (g, x, y, w, h) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * .62); g.quadraticCurveTo(x - w / 2, y - h * .86, x, y - h); g.quadraticCurveTo(x + w / 2, y - h * .86, x + w / 2, y - h * .62); g.lineTo(x + w / 2, y); g.closePath(); };

  function batllo() {
    const roof = "M236 372C262 338 300 330 336 336C392 344 410 300 470 268C540 230 640 226 712 268C764 298 792 338 800 384", cols = [310, 424, 512, 600, 714], rows = [446, 556, 666];
    const body = layer(g => { path(g, roof + "L796 1024L236 1024Z"); path(g, "M318 350C300 300 306 262 326 232C322 214 326 198 340 186C354 198 358 214 354 232C374 262 380 300 362 350Z");
      carve(g, () => { for (const y of rows) for (const x of cols) round(g, x - 29, y - 40, 58, 66, 20);
        for (const [x, w] of [[322, 58], [512, 124], [702, 58]]) oval(g, x, 806, w, 62); for (const [x, w] of [[300, 46], [408, 48], [512, 44], [616, 48], [724, 46]]) { g.beginPath(); g.ellipse(x, 962, w, 62, 0, Math.PI, 0); g.lineTo(x + w * .8, 1024); g.lineTo(x - w * .8, 1024); g.fill(); } oval(g, 340, 292, 9, 14); }); });
    const more = layer(g => {
      g.save(); g.clip(new Path2D(roof + "L780 392C700 352 600 338 500 352C420 364 330 392 250 392Z")); g.lineWidth = 4; for (let r = 0; r < 9; r++) for (let i = -1; i < 23; i++) { g.beginPath(); g.arc(230 + i * 27 + (r % 2) * 13.5, 218 + r * 21, 13.5, 0, Math.PI); g.stroke(); } g.restore();
      g.lineWidth = 15; path(g, roof, "stroke"); for (let i = 0; i < 13; i++) { const t = i / 12, x = 420 + t * 350, y = 292 - Math.sin(Math.PI * (t * .86 + .12)) * 56 + t * 22; oval(g, x, y, 15, 12); }
      round(g, 335, 96, 10, 92, 5); round(g, 306, 122, 68, 15, 7); oval(g, 340, 100, 11, 13); oval(g, 306, 129, 11, 11); oval(g, 374, 129, 11, 11); oval(g, 340, 184, 17, 20);
      for (const y of rows) for (const x of cols) { const b = y + 28; path(g, `M${x - 41} ${b - 16}C${x - 45} ${b + 26} ${x - 24} ${b + 36} ${x} ${b + 28}C${x + 24} ${b + 36} ${x + 45} ${b + 26} ${x + 41} ${b - 16}C${x + 20} ${b - 6} ${x - 20} ${b - 6} ${x - 41} ${b - 16}Z`); carve(g, () => { oval(g, x - 17, b + 9, 11, 9, .25); oval(g, x + 17, b + 9, 11, 9, -.25); }); }
      g.lineWidth = 9; for (const [x, w] of [[322, 58], [512, 124], [702, 58]]) { g.beginPath(); g.ellipse(x, 806, w + 5, 67, 0, 0, TAU); g.stroke(); }
      for (const x of [322, 450, 512, 574, 702]) { path(g, `M${x - 9} 742C${x - 2} 780 ${x - 2} 828 ${x - 10} 870L${x + 10} 870C${x + 2} 828 ${x + 2} 780 ${x + 9} 742Z`); oval(g, x, 806, 8, 9); }
      g.lineWidth = 12; path(g, "M240 884C330 866 400 900 512 882C624 900 700 866 794 884", "stroke"); for (const x of [354, 460, 564, 670]) path(g, `M${x - 16} 1024C${x - 6} 980 ${x - 6} 940 ${x - 18} 896L${x + 18} 896C${x + 6} 940 ${x + 6} 980 ${x + 16} 1024Z`);
      for (let i = 0; i < 90; i++) { const x = 252 + (i * 197) % 530, y = 400 + (i * 113) % 330; if (cols.some(c => Math.abs(c - x) < 46) && rows.some(r => y > r - 48 && y < r + 72)) continue; g.globalAlpha = .55; oval(g, x, y, 4 + i % 4, 4 + i % 3); } }); // the coloured glass discs
    return [body, more];
  }

  function mila() {
    const wave = (y, a, k = 0) => { let d = ""; for (let x = 60; x <= 964; x += 8) { const t = (x - 60) / 904; d += `${x === 60 ? "M" : "L"}${x} ${(y + a * Math.sin(t * TAU * 2.5 + .6 + k) + Math.sin(t * Math.PI) * -14).toFixed(1)}`; } return d; };
    const floors = [512, 604, 696, 788, 880], stack = (g, x, y, s) => { path(g, `M${x - 20 * s} ${y}C${x - 10 * s} ${y - 40 * s} ${x - 19 * s} ${y - 62 * s} ${x - 13 * s} ${y - 84 * s}C${x - 19 * s} ${y - 112 * s} ${x - 9 * s} ${y - 130 * s} ${x} ${y - 134 * s}C${x + 9 * s} ${y - 130 * s} ${x + 19 * s} ${y - 112 * s} ${x + 13 * s} ${y - 84 * s}C${x + 19 * s} ${y - 62 * s} ${x + 10 * s} ${y - 40 * s} ${x + 20 * s} ${y}Z`); };
    const slim = g => { g.translate(512, 1024); g.scale(.72, .84); g.translate(-512, -1024); }, body = layer(g => { slim(g); path(g, wave(436, 17) + "L964 1024L60 1024Z"); for (const [x, y, w] of [[250, 432, 74], [530, 410, 84], [800, 436, 74]]) path(g, `M${x - w} ${y + 24}C${x - w * .6} ${y - 40} ${x - w * .5} ${y - 100} ${x - 12} ${y - 136}L${x + 12} ${y - 136}C${x + w * .5} ${y - 100} ${x + w * .6} ${y - 40} ${x + w} ${y + 24}Z`);
      carve(g, () => { floors.forEach((y, r) => { for (let i = 0; i < 9; i++) { const x = 116 + i * 99, t = (x - 60) / 904, Y = y + 17 * Math.sin(t * TAU * 2.5 + .6) - Math.sin(t * Math.PI) * 14, w = 50 + ((i * 7 + r * 5) % 4) * 8; if (r === 4 && i === 4) continue; round(g, x - w / 2, Y - 26, w, 54, 19); } }); g.beginPath(); g.ellipse(512, 962, 78, 98, 0, Math.PI, 0); g.lineTo(590, 1024); g.lineTo(434, 1024); g.fill(); for (let i = 0; i < 17; i++) { const x = 92 + i * 53, t = (x - 60) / 904; oval(g, x, 466 + 17 * Math.sin(t * TAU * 2.5 + .6) - Math.sin(t * Math.PI) * 14, 7, 9); } }); });
    const more = layer(g => { slim(g); g.lineWidth = 13; for (const y of [436, 484, 576, 668, 760, 852]) path(g, wave(y, 17), "stroke");
      for (const [x, y, s] of [[136, 440, .82], [176, 436, .95], [340, 420, .9], [382, 426, 1.05], [424, 428, .85], [640, 424, 1], [682, 432, .86], [892, 440, .95]]) { stack(g, x, y, s); carve(g, () => { oval(g, x - 6 * s, y - 106 * s, 3.6 * s, 7 * s, .2); oval(g, x + 6 * s, y - 106 * s, 3.6 * s, 7 * s, -.2); }); }
      for (const [x, y] of [[250, 296], [530, 274], [800, 300]]) { round(g, x - 5, y - 62, 10, 66, 5); round(g, x - 24, y - 44, 48, 11, 5); oval(g, x, y, 17, 13); g.lineWidth = 5; g.globalAlpha = .75; for (let k = 1; k < 5; k++) { g.beginPath(); g.ellipse(x, y + k * 27, 15 + k * 9, 9, 0, 0, Math.PI); g.stroke(); } g.globalAlpha = 1; }
      g.lineWidth = 3.4; floors.forEach((y, r) => { for (let i = 0; i < 9; i++) { if ((i + r * 2) % 3 === 0 || r === 4 && i === 4) continue; const x = 116 + i * 99, t = (x - 60) / 904, Y = y + 17 * Math.sin(t * TAU * 2.5 + .6) - Math.sin(t * Math.PI) * 14 + 25; for (let k = 0; k < 7; k++) { const a = x - 33 + k * 11; path(g, `M${a} ${Y + 13}C${a - 12} ${Y - 4} ${a + 15} ${Y - 5} ${a + 4} ${Y - 14 + (k % 3) * 4}`, "stroke"); } g.lineWidth = 6; path(g, `M${x - 38} ${Y + 14}Q${x} ${Y + 22} ${x + 38} ${Y + 14}`, "stroke"); g.lineWidth = 3.4; } });
      g.lineWidth = 5; for (let k = -2; k < 3; k++) path(g, `M${512 + k * 28} 1024Q${512 + k * 24} 930 ${512 + k * 10} 880`, "stroke"); g.beginPath(); g.ellipse(512, 962, 82, 102, 0, Math.PI, 0); g.stroke(); });
    return [body, more];
  }

  function gothic() {
    const pin = (g, x, y, w, h) => { path(g, `M${x - w / 2} ${y}L${x - w / 2} ${y - h * .45}L${x} ${y - h}L${x + w / 2} ${y - h * .45}L${x + w / 2} ${y}Z`); oval(g, x, y - h, 4.5, 7); for (let k = 1; k < 4; k++) for (const s of [-1, 1]) oval(g, x + s * w / 2 * (1 - k / 4.4), y - h * (.45 + .55 * k / 4.4), 4, 4); };
    const body = layer(g => {
      path(g, "M286 1024L286 520L402 500L512 392L622 500L738 520L738 1024Z"); for (const x of [318, 706]) { path(g, `M${x - 46} 1024L${x - 46} 430L${x + 46} 430L${x + 46} 1024Z`); path(g, `M${x - 40} 432L${x} 236L${x + 40} 432Z`); }
      path(g, "M450 470L466 300L558 300L574 470Z"); path(g, "M468 304C478 220 500 130 512 62C524 130 546 220 556 304Z");
      path(g, "M88 1024L88 742L150 700L212 742L212 700L274 700L274 1024Z"); path(g, "M750 1024L750 690L826 690L826 736L880 698L940 736L940 1024Z");
      carve(g, () => { for (const x of [318, 706]) for (const y of [540, 690, 850]) for (const s of [-17, 17]) { lancet(g, x + s, y, 20, 92); g.fill(); } for (const s of [-24, 0, 24]) { lancet(g, 512 + s, 420, 15, 100); g.fill(); } for (let k = 0; k < 5; k++) oval(g, 512, 282 - k * 36, 13 - k * 2.2, 13 - k * 1.6); oval(g, 512, 556, 50, 50); lancet(g, 512, 1024, 118, 290); g.fill(); for (const s of [-90, 90]) { lancet(g, 512 + s, 850, 32, 180); g.fill(); }
        for (const [x, y] of [[128, 806], [174, 806], [243, 780], [128, 912], [174, 912], [243, 900], [788, 780], [842, 800], [900, 800], [788, 900], [842, 912], [900, 912]]) { lancet(g, x, y, 24, 58); g.fill(); } }); });
    const more = layer(g => {
      for (const x of [272, 364, 660, 752]) pin(g, x, 440, 20, 116); for (const x of [402, 622]) pin(g, x, 520, 22, 150); for (const x of [452, 572]) pin(g, x, 330, 16, 104); round(g, 508, 20, 8, 56, 4); round(g, 496, 34, 32, 8, 4);
      g.lineWidth = 7; g.beginPath(); g.arc(512, 556, 54, 0, TAU); g.stroke(); g.lineWidth = 4.5; for (let k = 0; k < 8; k++) { const a = k * TAU / 8; g.beginPath(); g.moveTo(512, 556); g.lineTo(512 + Math.cos(a) * 50, 556 + Math.sin(a) * 50); g.stroke(); g.beginPath(); g.arc(512 + Math.cos(a + TAU / 16) * 34, 556 + Math.sin(a + TAU / 16) * 34, 11, 0, TAU); g.stroke(); } oval(g, 512, 556, 11, 11);
      for (let k = 0; k < 4; k++) { g.lineWidth = 7 - k; lancet(g, 512, 1024, 128 + k * 26, 302 + k * 24); g.stroke(); } path(g, "M400 740L512 616L624 740", "stroke"); for (const [x, y] of [[437, 700], [474, 659], [550, 659], [587, 700]]) oval(g, x, y, 6, 6);
      g.lineWidth = 9; for (const y of [444, 580, 730, 890]) for (const x of [318, 706]) { g.beginPath(); g.moveTo(x - 50, y); g.lineTo(x + 50, y); g.stroke(); } g.lineWidth = 6; path(g, "M402 500L512 392L622 500", "stroke"); g.lineWidth = 7; path(g, "M84 744L150 700L216 744M208 700L278 700M746 690L830 690M822 738L880 698L944 738", "stroke"); for (let x = 214; x < 276; x += 16) round(g, x, 686, 9, 14, 1); for (let x = 752; x < 826; x += 16) round(g, x, 676, 9, 14, 1); });
    return [body, more];
  }
  const TOWN = !document.getElementById("about") ? [] : [batllo, mila, gothic].map(f => f().map((c, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }));
  const build = i => TOWN[i]?.forEach((t, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); }); let town = 0, veil = 1, wasAi = false, due = false; build(0);
  gl.uniform1f(u.L, document.body.classList.contains("folio") ? .84 : 0); gl.uniform1i(u.N, 0); gl.uniform1i(u.G, 1); gl.uniform1i(u.Y, 2); gl.uniform1i(u.Z, 3);
  /* large clouds, painted small and blurred until only their light is left */
  const SW = 192, SH = 96, blur = (d, n) => { const out = new Float32Array(d.length); for (const [dx, dy] of [[1, 0], [0, 1], [1, 0], [0, 1]]) { for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) for (let c = 0; c < 4; c++) { let v = 0; for (let k = -n; k <= n; k++) v += d[(Math.max(0, Math.min(SH - 1, y + k * dy)) * SW + (x + k * dx + SW) % SW) * 4 + c]; out[(y * SW + x) * 4 + c] = v / (2 * n + 1); } d.set(out); } return d; };
  const scenes = [[[30, 40, 26, 1], [100, 22, 20, .8], [160, 50, 30, 1], [75, 80, 32, 1], [140, 92, 28, .9]], [[20, 74, 28, 1], [85, 24, 22, .8], [125, 58, 26, .9], [180, 36, 24, .8], [70, 92, 30, 1]]].map((L, i) => {
    const c = document.createElement("canvas"); c.width = SW; c.height = SH; const g = c.getContext("2d");
    for (const [x, y, s, a] of L) for (const o of [-SW, 0, SW]) { const q = g.createLinearGradient(0, y - s, 0, y + s * .5); q.addColorStop(0, "#ffffff"); q.addColorStop(1, i ? "#d4e4fb" : "#e6e2ff"); g.fillStyle = q; g.globalAlpha = a; g.beginPath(); for (const [dx, dy, r] of [[-1.1, .1, .42], [-.5, -.25, .6], [.15, -.4, .7], [.75, -.1, .52], [1.25, .15, .36]]) { g.moveTo(x + o + (dx + r) * s, y + dy * s); g.arc(x + o + dx * s, y + dy * s, r * s, 0, 7); } g.fill(); }
    const px = g.getImageData(0, 0, SW, SH).data, f = new Float32Array(px.length); for (let k = 0; k < px.length; k += 4) { const a = px[k + 3] / 255; f[k] = px[k] * a; f[k + 1] = px[k + 1] * a; f[k + 2] = px[k + 2] * a; f[k + 3] = px[k + 3]; } blur(f, 5);
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SW, SH, 0, gl.RGBA, gl.UNSIGNED_BYTE, Uint8Array.from(f)); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; });
  /* trees and grass, drawn pixel by pixel on the same grid as the page's squares (half a square = one pixel), light from the upper left */
  const LAND = (w, h) => {
    let seed = 11; const rnd = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b); }, hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), ramp = (...c) => c.map(hex), BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
    const tone = (r, t, x, y) => { const v = clamp(t) * (r.length - 1), i = Math.floor(v); return r[Math.min(r.length - 1, i + (v - i > BY[(x & 3) + (y & 3) * 4] ? 1 : 0))]; }; // two neighbouring greens woven together
    const back = new Uint8Array(w * h * 4), front = new Uint8Array(w * h * 4), put = (d, x, y, c, a) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = a; };
    const FAR = ramp("#a9d3bf", "#bcdfc9", "#d0ead2", "#e2f3dc"), FRESH = ramp("#4f9c86", "#72b78c", "#9bd094", "#c4e4a0", "#e9f4bd"), COOL = ramp("#438a86", "#5fa895", "#86c5a5", "#b2deb8", "#dbf2d0"), LIME = ramp("#66a37c", "#8dbf80", "#b5d687", "#d8e99a", "#f5f6c0"), BARK = ramp("#6f8079", "#93998a", "#bdb8a0");
    const U = Math.min(h, w * 1.25), land = (x, k) => [.36 + .045 * Math.sin(x / w * 5.2 + .6) + .012 * Math.sin(x / w * 17), .265 + .035 * Math.sin(x / w * 4.1 + 3.1) + .008 * Math.sin(x / w * 21), .16 + .025 * Math.sin(x / w * 6.3 + 1.2)][k] * h;
    const hill = (k, r, a) => { for (let x = 0; x < w; x++) { const top = land(x, k) | 0; for (let y = 0; y <= top; y++) put(back, x, y, tone(r, 1 - (top - y) / (h * .16) + (hash(x >> 1, y) - .5) * .12, x, y), a); } };
    const crown = (blobs, r, a, cx, cy, ry) => { for (const [bx, by, br] of blobs) for (let y = Math.floor(by - br); y <= by + br; y++) for (let x = Math.floor(bx - br); x <= bx + br; x++) { const dx = (x - bx) / br, dy = (y - by) / br, d = Math.hypot(dx, dy) + (hash(x, y) - .5) * .3; if (d > 1) continue; put(back, x, y, tone(r, .42 + .34 * (-.55 * dx + .75 * dy) + .22 * (y - cy) / ry - .1 * (x - cx) / ry + (hash(x + 9, y) - .5) * .2, x, y), a); } };
    const stem = (x0, y0, x1, y1, a0, a1, a) => { const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const t = i / n, q = a0 + (a1 - a0) * t, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = -q; j <= q; j += .8) put(back, x + j, y, tone(BARK, .55 - j / (q + .1) * .45, Math.round(x + j), Math.round(y)), a); } };
    const cluster = (cx, cy, rx, ry, n, b0, b1) => Array.from({ length: n }, () => { const t = rnd(6.283), m = Math.sqrt(rnd()); return [cx + Math.cos(t) * rx * m, cy + Math.sin(t) * ry * m, rnd(b1, b0), m]; }).sort((p, q) => q[3] - p[3]);
    const TREE = {
      round: (x, y, s, r, a) => { stem(x, y, x + s * .02, y + s * .62, s * .028, s * .014, a); for (const [d, e] of [[-.17, .6], [.18, .66], [-.08, .74]]) stem(x, y + s * .34, x + d * s, y + e * s, s * .014, .5, a); crown(cluster(x, y + s * .67, s * .27, s * .24, 34, s * .055, s * .115), r, a, x, y + s * .67, s * .34); },
      poplar: (x, y, s, r, a) => { stem(x, y, x, y + s * .5, s * .018, .8, a); const b = []; for (let i = 0; i < 40; i++) { const t = rnd(); b.push([x + rnd(1, -1) * s * .085 * Math.sin(Math.PI * Math.pow(t, .62)), y + s * (.16 + t * .82), s * (.028 + .035 * Math.sin(Math.PI * Math.pow(t, .7))), 0]); } crown(b, r, a, x, y + s * .55, s * .5); },
      pine: (x, y, s, r, a) => { const k = rnd() < .5 ? -1 : 1; stem(x, y, x + k * s * .05, y + s * .5, s * .024, s * .015, a); for (const [d, e] of [[-.24, .72], [.22, .73], [0, .78], [-.1, .76]]) stem(x + k * s * .05, y + s * .5, x + (d + k * .05) * s, y + e * s, s * .013, .5, a); crown([...cluster(x + k * s * .05, y + s * .79, s * .36, s * .055, 34, s * .035, s * .075), ...cluster(x + k * s * .05, y + s * .86, s * .2, s * .045, 14, s * .035, s * .065)], r, a, x, y + s * .82, s * .15); },
    };
    const plant = (k, f, s, kind, r, a) => { const x = f * w, y = land(x, k) - 2; for (let j = -s * U * .22; j < s * U * .3; j++) for (let i = 0; i < 4; i++) if (Math.abs(j) / (s * U * .3) < BY[((x + j) & 3) + (i & 3) * 4]) put(back, x + j, y - i, FRESH[1], a * .8); TREE[kind](x, y, s * U, r, a); };
    // a pale tree line far away, then the trees on the middle hill, then the near ones
    for (let x = 0; x < w; x += rnd(9, 4)) { const s = rnd(.1, .05) * U; crown([[x, land(x, 0) + s * .3, s * .5, 0], [x + s * .3, land(x, 0) + s * .7, s * .36, 0]], FAR, 120, x, land(x, 0) + s * .5, s); }
    hill(0, FAR, 150); const slim = w < 220;
    for (const [f, s, t, r] of slim ? [[.12, .3, "poplar", COOL], [.24, .24, "poplar", COOL], [.8, .32, "round", FRESH]] : [[.05, .25, "round", COOL], [.17, .3, "poplar", COOL], [.205, .24, "poplar", COOL], [.33, .24, "round", LIME], [.47, .3, "pine", COOL], [.585, .28, "poplar", FRESH], [.7, .24, "round", FRESH], [.82, .29, "poplar", COOL], [.85, .23, "poplar", COOL], [.95, .27, "round", LIME]]) plant(0, f, s, t, r, 185);
    hill(1, ramp("#8cc79b", "#a8d7a2", "#c5e6ae", "#e0f1c2"), 205);
    for (const [f, s, t, r] of slim ? [[.5, .46, "pine", COOL], [.98, .42, "round", LIME]] : [[.1, .46, "round", FRESH], [.275, .5, "pine", COOL], [.415, .37, "round", LIME], [.635, .47, "pine", FRESH], [.775, .4, "round", COOL], [.93, .52, "round", FRESH]]) plant(1, f, s, t, r, 225);
    hill(2, ramp("#7dbd95", "#98cd98", "#b8dea2", "#d8edb4"), 235);
    // grass: every blade is a curved, tapering line, some carry a seed head
    for (let i = 0; i < w * 1.5; i++) { const q = i / (w * 1.5), x = rnd(w + 10, -10), L = U * (rnd() < .12 ? rnd(.24, .17) : rnd(.15, .06)) * (1.15 - q * .5), b = rnd(.5, -.5) * L * .7, r = [FRESH, COOL, LIME][Math.floor(rnd(3))], seedy = L > U * .16; for (let t = 0; t < 1; t += .8 / L) { const X = x + b * t * t, Y = L * t * (1 - .12 * t * Math.abs(b) / L), g = .08 + t * .62 + q * .22; put(front, X, Y, tone(r, g, X | 0, Y | 0), 235); if (t < .55) put(front, X + 1, Y, tone(r, g - .2, X | 0, Y | 0), 235); if (seedy && t > .74) { const o = ((t * L) | 0) % 3; if (o) put(front, X + (o === 1 ? -1 : 1), Y, LIME[3], 235); if (o === 1) put(front, X + 1, Y, LIME[4], 235); } } }
    return [back, front];
  };
  const landTex = [gl.createTexture(), gl.createTexture()]; let landKey = "";
  const plantAll = (w, h) => { if (landKey === w + "," + h) return; landKey = w + "," + h; LAND(w, h).forEach((d, i) => { gl.activeTexture(gl.TEXTURE4 + i); gl.bindTexture(gl.TEXTURE_2D, landTex[i]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }); gl.uniform1i(u.I, 4); gl.uniform1i(u.J, 5); gl.uniform2f(u.Q, w, h); };
  const bound = {}, bind = (unit, i) => { if (bound[unit] === i) return; bound[unit] = i; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, scenes[i]); };


  /* the title, drawn twice into one picture: red = the mixed lettering, green = the capitals for the pixel state. Letters come in from the left. */
  const h1 = document.getElementById("title"), tc = document.createElement("canvas"), tg = tc.getContext("2d", { alpha: false }); let born = 0, ready = false; const ty = { ink: 1, n: 0, dash: false };
  // the pixel title is typed letter by letter once the normal one has left, and deleted again before it returns
  const typing = (dt, on) => { const a = ty.ink, n = ty.n | 0, d = ty.dash; if (on) { if (ty.ink > 0) ty.ink = Math.max(0, ty.ink - dt / .3); else ty.n = Math.min(NAME.length, ty.n + dt * 26); } else if (ty.n > 0) ty.n = Math.max(0, ty.n - dt * 38); else ty.ink = Math.min(1, ty.ink + dt / .5); if (reduce) { ty.ink = on ? 0 : 1; ty.n = on ? NAME.length : 0; } ty.dash = ty.n > 0 || on && ty.ink === 0; return a !== ty.ink || n !== (ty.n | 0) || d !== ty.dash; };
  const FONTS = ['italic 500 100px "EB Garamond"', '500 100px "EB Garamond"', '600 100px "EB Garamond"'], NAME = "Samiha Abeda Nur";
  function title(t) {
    const fs = parseFloat(getComputedStyle(h1).fontSize), box = h1.getBoundingClientRect(), s = Math.min(devicePixelRatio, 2), w = Math.round(W * s), h = Math.round(box.height * s); if (tc.width !== w || tc.height !== h) { tc.width = w; tc.height = h; }
    tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = "source-over"; tg.fillStyle = "#000"; tg.fillRect(0, 0, w, h); tg.globalCompositeOperation = "lighter"; tg.scale(s, s);
    // the capitals stand upright, the small letters lean a little
    const UP = `500 ${fs * 1.08}px "EB Garamond"`, IT = `italic 500 ${fs}px "EB Garamond"`, wide = (f, x) => { tg.font = f; return tg.measureText(x).width; }, base = 1.06 * fs, N = [...NAME];
    let x = box.left; tg.fillStyle = `rgb(${Math.round(255 * ty.ink)},0,0)`;
    N.forEach((c, i) => { const f = /[A-Z]/.test(c) ? UP : IT, k = clamp((t - (N.length - i) * .06) / 1.4), a = wide(f, c); tg.fillText(c, x - ((1 - k) ** 4) * W * .9, base); x += a + (c === " " ? fs * .02 : 0); });
    tg.fillStyle = "#0f0"; const cs = fs * .68, CF = `600 ${cs}px "EB Garamond"`, cb = 1 * fs; let y = box.left, tip = y; N.forEach((c, i) => { const a = wide(CF, c.toUpperCase()) + cs * .03; if (ty.n >= i + 1) { tg.fillText(c.toUpperCase(), y, cb); tip = y + a; } y += a; });
    if (ty.dash) { tg.fillStyle = "#00f"; tg.fillRect(tip + fs * .03, cb - cs * .68, Math.max(3, fs * .035), cs * .68); }
    gl.activeTexture(gl.TEXTURE6); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
  }
  if (h1) { gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(u.X1, 6); document.documentElement.classList.add("gl");
    Promise.race([Promise.allSettled(FONTS.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3500))]).then(() => { ready = true; born = clock = 0; }); document.fonts.addEventListener("loadingdone", () => born = Math.min(born, 2.6)); addEventListener("resize", () => born = Math.min(born, 2.6)); }

  const rgb = Object.fromEntries(Object.entries(PAL).map(([k, a]) => [k, new Float32Array(a.flatMap(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)))]));
  let stale = false; const about = document.getElementById("about"), secs = [...document.querySelectorAll("[data-pal]")]; const folio = document.body.classList.contains("folio"); let z = 6, W, H, r, m = { x: .5, y: .5 }, fam = 0, D = 0, t0 = performance.now(), last = t0, clock = 0, q = 1, slow = 0;
  const size = () => { r = Math.min(devicePixelRatio, 2) * q; W = innerWidth; H = innerHeight; cv.width = Math.round(W * r); cv.height = Math.round(H * r); gl.viewport(0, 0, cv.width, cv.height); z = Math.max(4, 2 * Math.round(3 * r)); if (!folio) plantAll(Math.ceil(cv.width / z * 2), Math.ceil(cv.height / z * 2)); }; addEventListener("resize", size); size();
  addEventListener("pointermove", e => { BG.look.x = e.clientX / W; BG.look.y = 1 - e.clientY / H; if (e.pointerType !== "touch" && !reduce) { hole.x = e.clientX; hole.y = e.clientY; hole.v = Math.min(1, hole.v + Math.hypot(e.movementX, e.movementY) / 160 + .03); } }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => hole.v = 0); const hole = { x: 0, y: 0, v: 0, X: 0, Y: 0, s: 0 };
  const FIRST = 8, EVERY = 45, STAY = 15; let wave = 0, state = 0;
  function loop(now) {
    requestAnimationFrame(loop); if (document.hidden) { last = now; return; }
    const ms = now - last, dt = Math.min(.1, ms / 1000); last = now; slow = ms > 200 ? slow : ms > 27 ? slow + 1 : Math.max(0, slow - 2); if (slow > 45 && q > .5) { q *= .75; slow = 0; size(); } // lighter picture on slower computers
    clock += dt;
    let a = "home", b = "home", k = 0; 
    if (BG.pair) [a, b, k] = BG.pair; else for (const s of secs) { const q = clamp((H - s.getBoundingClientRect().top) / (H * .85)); if (q > 0) { a = q < 1 ? b : s.dataset.pal; b = s.dataset.pal; k = q < 1 ? q : 0; } }
    BG.pal = k > .5 ? b : a;
    // gradient first; every 45 seconds the wave turns it into pixels, and 15 seconds later the pixels simply melt back into gradient, without a wave. Scrolling changes nothing.
    const want = BG.mode === "normal" ? 0 : BG.mode === "ai" ? 1 : reduce || clock < FIRST ? 0 : (clock - FIRST) % EVERY < STAY ? 1 : 0;
    if (reduce) state = want; else if (!wave && want !== state) wave = .001; else if (wave) { wave += dt / 2.6; if (wave >= 1) { wave = 0; state = 1 - state; } }
    D = wave ? state + (1 - 2 * state) * ease(wave) : state; const into = state === 0; BG.dots = D; document.documentElement.classList.toggle("ai", D > .5); gl.uniform1f(u.H, into ? wave : 0); 
    const e = 1 - Math.exp(-dt * 3); m.x += (BG.look.x - m.x) * e; m.y += (BG.look.y - m.y) * e;
    const ab = about ? about.getBoundingClientRect() : { top: H * 9, bottom: H * 9 }, vis = !about ? 0 : clamp((H * .75 - ab.top) / (H * .55)) * clamp((ab.bottom - H * .15) / (H * .5)); fam += (vis - fam) * e;
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform2f(u.M, m.x, m.y); gl.uniform1f(u.T, reduce ? 12 : (now - t0) / 1000 + 12); gl.uniform1f(u.K, ease(k)); gl.uniform1f(u.D, into ? 0 : D); gl.uniform2f(u.HM, a === "home" && !folio ? 1 : 0, b === "home" && !folio ? 1 : 0); // a new building comes each time the page returns from pixels to gradient
    const ai = D > .5; if (wasAi && !ai) due = true; wasAi = ai; if (BG.town !== undefined && BG.town !== town) due = true; veil = clamp(veil + (due ? -dt : dt) * .8); if (due && (veil === 0 || fam < .01)) { due = false; town = BG.town ?? (town + 1) % TOWN.length; build(town); BG.shown = town; } gl.uniform1f(u.C, fam * ease(veil) * (W > 900 ? 1 : .7)); gl.uniform1f(u.F, W > 900 ? .765 + (m.x - .5) * .1 : .55);
    gl.uniform1f(u.S, clamp(-ab.top / H, -1, 2)); gl.uniform1f(u.z0, z); const sa = SCENE[a] ?? 0, sb = SCENE[b] ?? 0; bind(2, sa); bind(3, sb);
    gl.uniform4f(u.V, a in SCENE && !folio ? WASH[sa] : 0, b in SCENE && !folio ? WASH[sb] : 0, DRIFT[sa], DRIFT[sb]); gl.uniform2f(u.E, a === "work" && !folio ? 1 : 0, b === "work" && !folio && k > 0 ? 1 : 0);
    // the hole follows the cursor, opens while it moves and shrinks to a small glow when it rests
    const f = 1 - Math.exp(-dt * 11); if (hole.s < .02) { hole.X = hole.x; hole.Y = hole.y; } hole.X += (hole.x - hole.X) * f; hole.Y += (hole.y - hole.Y) * f; hole.v = hole.v > .28 ? Math.max(.28, hole.v - dt * .55) : hole.v; hole.s += (hole.v - hole.s) * (1 - Math.exp(-dt * 5));
    gl.uniform4f(u.O, hole.X / W * cv.width, (1 - hole.Y / H) * cv.height, hole.s, (W > 900 ? 150 : 110) * r * (.55 + .45 * hole.s));
    if (h1) { const b = h1.getBoundingClientRect(), see = ready && b.bottom > 0 && b.top < H; if (ready) { const turn = typing(dt, D > .5); if (see && (born < 2.7 || turn || stale)) { born += dt; title(reduce ? 9 : born); stale = false; } else if (turn) stale = true; } gl.uniform4f(u.W, (H - b.bottom) / H * cv.height, b.height / H * cv.height, see ? 1 : 0, Math.max(2, z / (W < 700 ? 4 : 2))); }
    gl.uniform3fv(u.A, rgb[a]); gl.uniform3fv(u.B, rgb[b]); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  requestAnimationFrame(loop);
})();
