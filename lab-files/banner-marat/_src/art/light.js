export function makeLight(w = 800, h = 450) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    preserveDrawingBuffer: true,
    antialias: false,
  });
  if (!gl) throw Error("WebGL 2");
  const prog = gl.createProgram();
  function add(type, s) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, "#version 300 es\n" + s);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(prog, sh);
  }
  add(
    gl.VERTEX_SHADER,
    "void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}",
  );
  add(
    gl.FRAGMENT_SHADER,
    `precision highp float;
 uniform bool bannerFrame,useTeams,useGame; uniform vec3 accent; uniform vec3 leftTint,rightTint; uniform vec2 size;uniform float t,alt,rough;uniform int mode;uniform vec3 c[6];uniform vec3 e[6];float hue=0.;out vec4 frag;
 float grain(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z)-.5;}
 float hash(vec2 p){return grain(p*7.3)+.5;}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<4;i++){s+=k*vn(p);p=p*2.03+vec2(3.1,1.7);k*=.5;}return s;}
 vec3 tone(vec3 k[6],float x){
 vec3 v=mix(k[0],k[1],smoothstep(-.04,.32,x));
 v=mix(v,k[2],smoothstep(.23,.59,x));
 v=mix(v,k[3],smoothstep(.53,.80,x));
 v=mix(v,k[4],smoothstep(.77,.96,x));
 return mix(v,k[5],smoothstep(.94,1.18,x));}
 // две гаммы сразу: hue ведёт из одной в другую по кадру
 vec3 ramp(float x){return mix(tone(c,x),tone(e,x),hue);}
 void main(){
 vec2 uv=gl_FragCoord.xy/size;uv.y=1.-uv.y;
 vec2 p=(uv-.5)*vec2(1.78,1.);if(alt>.5)p.x=-p.x;
 float x=p.x,y=p.y,a=sin(t),b=cos(t),q=0.,u=0.;vec3 col=c[0];
 hue=smoothstep(-.62,.62,x*.95+y*.55+.14*a);
 if(mode==13){
 // шёлк: складки света, верхний край резкий, вниз — мягко
 float l=0.;
 for(int i=0;i<4;i++){float k=float(i);
  float d=y+.40-.21*k+.15*sin(x*2.5+.7*k+.55*a)+.06*sin(x*5.2-1.1*k+.7*b);
  l=mix(l,(.98-.11*k)*exp(-max(d,0.)/(.13+.03*k)),smoothstep(-.010,.010,d));}
 hue=clamp(hue+.22*sin(5.*y+2.*x+t),0.,1.);
 col=ramp(.05+l);
 }else if(mode==14){
 // два светящихся диска навстречу друг другу
 float r1=length(p-vec2(-.80+.04*a,.06)),r2=length(p-vec2(.80,-.22+.04*b));
 float l1=smoothstep(.66,.655,r1)*pow(clamp(r1/.66,0.,1.),2.6)+.45*exp(-max(r1-.66,0.)/.10)*step(.655,r1);
 float l2=smoothstep(.60,.595,r2)*pow(clamp(r2/.60,0.,1.),2.6)+.45*exp(-max(r2-.60,0.)/.10)*step(.595,r2);
 col=c[0]+(tone(c,l1)-c[0])+(tone(e,l2)-e[0])*(1.-.45*l1);
 col+=accent*.5*l1*l2;
 }else if(mode==15){
 // призма: косые грани, у каждой свой блик и свой тон
 float z=x*.86+y*.62+.03*a,k=floor(z*4.2),f=fract(z*4.2);
 float g=.5+.5*cos(k*2.3+t);
 hue=clamp(.5+.5*sin(k*1.9+.8*a)+.25*(f-.5),0.,1.);
 float l=.08+.86*pow(1.-f,2.2)*(.45+.55*g)+.22*f*f*(1.-g);
 l*=1.-.55*smoothstep(.0,.62,y);
 col=ramp(l);
 }else if(mode==10){
 // Dota 2: река между двумя землями, по берегам — лавовые трещины
 vec2 o=vec2(a,b)*.10;
 vec2 g=p+.16*vec2(fbm(p*2.3+o)-.5,fbm(p*2.3+7.-o)-.5);
 float d=g.y+.14+.52*g.x+.07*sin(g.x*6.5+.5*a);
 float core=exp(-abs(d)/.014),glow=exp(-abs(d)/.15);
 float vein=pow(1.-abs(2.*fbm(g*3.4+3.)-1.),9.);
 float bank=d>0.?1.:.42;
 col=ramp(.06+.50*glow+.46*vein*bank*(.75+.25*sin(t+9.*g.x))+.16*smoothstep(.1,.6,d));
 col+=accent*(.85*core+.16*glow);
 }else if(mode==11){
 // Counter-Strike: дым гранаты, лучи прожекторов и прицел снайперской винтовки
 vec2 o=vec2(a,b)*.12;
 float s=fbm(p*vec2(1.9,2.6)+o+.8*fbm(p*3.1-o));
 float an=atan(x,y+.82);
 float beam=pow(.5+.5*cos(an*15.+.35*a),5.)*exp(-1.1*(y+.5));
 col=ramp(.04+.62*smoothstep(.30,.78,s)*(.55+.45*smoothstep(-.5,.3,y))+.30*beam*s);
 vec2 m=p-vec2(0.,-.15);float r=length(m);
 float ring=exp(-abs(r-.250)/.0035)+.34*exp(-abs(r-.250)/.030);
 float arm=(exp(-abs(m.x)/.0022)*smoothstep(.055,.075,abs(m.y))+exp(-abs(m.y)/.0022)*smoothstep(.055,.075,abs(m.x)))*(1.-smoothstep(.245,.25,r));
 col=mix(col,col*.55,1.-smoothstep(.245,.25,r));
 col+=c[4]*(.75*ring+.55*arm)+accent*.9*exp(-r*r/.00006);
 }else if(mode==12){
 // League of Legends: грани хекстек-кристалла, золото на рёбрах
 vec2 g=p*vec2(3.6,2.5)+vec2(.35*p.y,.0);vec2 n=floor(g),f=fract(g);float d1=9.,d2=9.,id=0.;
 for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 e=vec2(i,j);float h=hash(n+e),h2=hash(n+e+19.);
  vec2 q2=e+vec2(h,h2)*.8+.1+.05*vec2(sin(t+6.28*h),cos(t+6.28*h2))-f;float d=abs(q2.x)*1.15+abs(q2.y)*.8;
  if(d<d1){d2=d1;d1=d;id=h;}else if(d<d2)d2=d;}
 float edge=exp(-(d2-d1)/.028),core=exp(-2.6*length((p-vec2(0.,-.2))*vec2(1.,1.25)));
 col=ramp(.05+.20*id+.14*id*sin(t+12.*id)+.62*core*(.55+.45*id)+.10*d1);
 col+=accent*edge*(.18+.75*core)+c[4]*.35*pow(core,3.);
 }else
 if(mode==6){
 // Two opposing fans. The folds share a moving caustic at the centre.
 float h=y+.15;
 float z=abs(x)+.31*h+.44*h*h+.035*a;
 float i=floor(z*5.5),f=fract(z*5.5);
 float edge=.5+.5*cos(4.4*h+1.05*i+.56*f-.7+.85*b);
 float l=.05+.76*edge*edge+.24*pow(1.-f,3.);
 l*=1.-.54*exp(-pow(abs(abs(x)-.39)*5.,2.)-h*h*11.);
 col=ramp(l);
 }else
 if(mode==7||mode==8){
 // Two sheets of light touch at one point. Their widths grow with distance.
 vec2 z=p-vec2(.062*a,-.122+.042*b);
 float angle=.34+.16*sin(t+.3);
 vec2 axis=vec2(cos(angle),sin(angle));
 float u=dot(z,axis),v=dot(z,vec2(-axis.y,axis.x));
 float curve=(.72+.19*b)*u*u;
 float d=v+curve, w=.036+.69*abs(u);
 float side=smoothstep(-.115,.115,u);
 float cool=exp(-pow(abs(d/w+.53),2.)*1.65);
 float rim=exp(-abs(d)/(.010+.035*u*u))*exp(-3.*u*u);
 float spill=exp(-pow(abs((v-curve*.65)/w-.56),2.)*1.75);
 float back=exp(-pow(abs((v-.22*u)/(.11+abs(u))),2.));
 float light=.14*back+.91*cool*exp(-.84*abs(u))+.36*rim;
 vec3 cold=ramp(light);
 if(useGame)cold=ramp(light*.92);
 vec3 hot=mix(vec3(.46,.035,.04),vec3(1.,.29,.045),smoothstep(.06,.55,spill));
 hot=mix(hot,vec3(1.,.81,.29),smoothstep(.42,1.,spill)*smoothstep(.03,.54,-u));
 hot=mix(hot,vec3(1.,.93,.75),.55*smoothstep(.28,.85,-u));
 if(useGame)hot=mix(accent*.30,mix(accent,c[5],.35*smoothstep(.5,1.,spill)),smoothstep(.06,.85,spill));
 float shade=smoothstep(.01,.12,v+.12*u*u);
 col=mix(cold,hot,spill*(1.-side)*shade);
 col+=vec3(.40,.46,.48)*rim;
 if(mode==8){
   // Fold the highlights back towards the gap, leaving quiet shoulders.
   float lane=exp(-pow(abs((abs(x)-.385)/.19),2.)-pow(abs((y+.15)/.26),2.));
   col=mix(col,c[0],.66*lane);
 }
 }else
 if(mode==2){
   // One luminous crown. The wider lower penumbra dissolves into the floor.
   // Overscan above and below the dome so every card crops one continuous field.
   float h=(uv.y-.4)*2.2+.445;
   float phase=t-1.9*alt;
   vec2 center=vec2(.5+.018*sin(phase),.445+.017*(cos(phase)-1.));
   vec2 pos=(vec2(uv.x,h)-center)*vec2(1.78,1.);
   float rad=length(pos);
   float edge=rad-.265-.016*sin(phase);
   float soft=.009+.145*smoothstep(.17,.65,h);
   float rim=exp(-abs(edge)/soft);
   float inside=1.-smoothstep(-soft,soft,edge);
   float floorLight=smoothstep(.29,.95,h);
   float split=smoothstep(-.22,.22,pos.x);
   vec3 tint=useTeams?mix(leftTint,rightTint,split):vec3(.035,.93,.59);
   vec3 night=vec3(.116,.055,.129);
   if(useGame){tint=mix(mix(c[3],c[2],.25),e[3],split);night=mix(c[1],e[1],split)*.8;}
   vec3 haze=mix(night,tint,.54*floorLight);
   float fall=exp(-max(0.,edge)/(.045+.27*floorLight));
   vec3 glow=mix(haze,tint,.60*fall);
   vec3 core=mix(tint*.46,useGame?mix(accent,c[5],.55):vec3(1.,.91,.73),.28+.48*smoothstep(.18,.53,h));
   core=mix(core,tint,smoothstep(.48,.81,h));
   col=mix(glow,core,inside);
   col=mix(col,tint,rim*.84)+vec3(.13,.11,.085)*rim;
 }else if(mode==3){
 vec2 r=p-vec2(-.47+.13*b,-.49+.06*a);
 float dist=length(r*vec2(.79,1.));
 float k=floor(dist*6.5);
 float f=fract(dist*6.5);
 u=.58+.39*cos(3.4*dist+2.3*x-1.7*y+t)+.18*(f-.5);
 if(useGame)hue=clamp(.5+.5*sin(k*1.35+.9*a),0.,1.);
 col=ramp(u-.09*k+.22);
 }
 if(mode>=10){float lane=exp(-pow(abs((abs(x)-.37)/.20),2.)-pow(abs((y+.15)/.27),2.));col=mix(col,c[0],(mode>12?.36:.50)*lane);}   // тише за логотипами
 // Stationary print grain and scan lines stay on the background.
 if(mode!=2)col*=1.-rough*.05*(1.-cos(gl_FragCoord.y*3.14159));
 if(useTeams && mode!=2){
   // Use screen space: a reflected pattern must never exchange the team colours.
   float sx=(uv.x-.5)*1.78;
   float amount=smoothstep(-.15,.15,sx+.035*sin(4.*uv.y+t));
   vec3 tint=mix(leftTint,rightTint,amount);
   float value=max(col.r,max(col.g,col.b));
   vec3 ink=vec3(.027,.025,.054);
   float l=smoothstep(.065,.88,value);
   vec3 accent=mix(ink,tint,pow(l,.83));
   accent=mix(accent,vec3(.98,.95,1.),.63*smoothstep(.74,1.,value));
   float shoulder=smoothstep(.08,.30,abs(sx))*(1.-smoothstep(.48,.78,abs(sx)))*(1.-smoothstep(.035,.32,abs(uv.y-.35)));
   col=mix(accent,ink,shoulder*.62*smoothstep(.1,.85,value));
 }
 float noise=grain(floor(gl_FragCoord.xy))*.08*rough;
 frag=vec4(col+noise,1.);}`,
  );
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const loc = (k) => gl.getUniformLocation(prog, k);
  gl.uniform2f(loc("size"), w, h);
  const tones = [
    "0b0c0d 1b1917 634128 c98338 ffd887 fffee2",
    "090c0e 191818 5c2716 c4511f f5bd56 fff3c8",
    "180b22 312071 1163e3 a090ff ff6842 ffe2bc",
    "f4eada f6caa7 ff7545 ef4668 9b69ed 3e1999",
    "100b1d 291455 6248e8 d399f9 ff5729 fff1ce",
    "0b1023 182e6d 2664df 7cb5ff d7c7ff fff0db",
    "260916 620e28 d13026 ff7036 f4bb9a fff1de",
    "110c23 21174c 602bb6 b794ff f5d4eb fff8de",
    "030610 042175 035cdb 42b4ff c2eaff ffffff",
    "060916 252577 5a46d8 b593ff f7d6ff ffffff",
    "080916 04344f 006e98 34cfda c6fff4 ffffff",
  ];
  // цвет игры: тёмный → цвет из tokens.css (--c-game-*) → светлый; accent — второй цвет
  const GAME = { dota2: ["0c0406 34090d 8e1c1a e5483f ff9b72 ffe9d8", "ffb25c"], cs2: ["0b0905 2c1f0a 8a5a12 f0b232 ffd98a fff5dc", "ff6a2b"], lol: ["03100f 06302f 08766e 0ac8b9 90f1e6 f0fffc", "d8ad55"] };
  const rgb = (row) => new Float32Array(row.replaceAll(" ", "").match(/../g).map((h) => parseInt(h, 16) / 255));
  const palettes = tones.map(
    (row) =>
      new Float32Array(
        row
          .replaceAll(" ", "")
          .match(/../g)
          .map((h) => parseInt(h, 16) / 255),
      ),
  );
  const keys = ["mode", "alt", "t", "c[0]", "rough"].map(loc);
  function draw(
    m,
    v = 0,
    time = 0,
    palette = -1,
    texture = 2,
    teams = null,
    banner = false,
    game = null,
  ) {
    // game — имя игры (одна гамма, v3 и v4) или [гамма, вторая гамма, акцент] (v5)
    const tones2 = !game ? null : Array.isArray(game) ? game : [GAME[game][0], GAME[game][0], GAME[game][1]];
    const base = tones2
      ? rgb(tones2[0])
      : palettes[m >= 7 ? 8 + (palette % 3) : m >= 5 && m <= 6 ? m - 5 : 2 + (palette < 0 ? (m + v * 3) % 6 : palette)];
    gl.uniform1i(loc("useGame"), game ? 1 : 0);
    if (game) gl.uniform3fv(loc("accent"), rgb(tones2[2]));
    gl.uniform3fv(loc("e[0]"), tones2 ? rgb(tones2[1]) : base);
    gl.uniform1i(loc("bannerFrame"), banner ? 1 : 0);
    gl.uniform1i(loc("useTeams"), teams ? 1 : 0);
    if (teams) {
      gl.uniform3fv(loc("leftTint"), teams[0]);
      gl.uniform3fv(loc("rightTint"), teams[1]);
    }
    gl.uniform1f(keys[4], [0, 0.42, 1, 1.85][texture]);
    gl.uniform1i(keys[0], m);
    gl.uniform1f(keys[1], v);
    gl.uniform1f(keys[2], (time * Math.PI) / 3000 + v * 1.9);
    gl.uniform3fv(
      keys[3],
      base,
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return canvas;
  }
  return { draw, canvas };
}
