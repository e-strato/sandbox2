const x={dota2:[["12040a 4a0a1e b3152f e5483f ff8f6b ffe6d6","14041a 4a0f4e 9c1f7a e0488f ff9fb0 ffe9ee","ff7a3c"],["120503 571309 b8321a f0602f ffb04a fff0c9","0f0306 4b0a16 a3152a e5483f ff8a5c ffe3cf","ffd35c"],["150406 5a0d12 b8232a ef5a44 ffab7d fff0e0","0d0516 2c1260 5a2fb0 a05be0 ff8fb8 ffe6f2","ff6a5a"],["16060a 5c1526 a83246 e8685f ffb199 fff1e6","1a0a05 63270e b85a1e f2933f ffcf85 fff5da","ff5470"],["120405 520c14 ad1f2b e5483f ff9d7a ffeadb","04120c 0b3a25 1b7a48 55b86a bfe08a f6ffe0","ffc46b"],["17040f 5e0a35 c2185b ff4f7b ffa3a3 ffeef0","140503 5a1a0a c23a18 ff6b35 ffc15c fff4d2","ffb0d0"]],cs2:[["120a03 4a2608 a85a12 f0a232 ffd57a fff6dc","140604 571a0c b13c1a ec6f35 ffb16b ffeed6","fff0a0"],["0d0f04 3a3f0a 8a8a18 e2c53a ffe98a fffbe0","04120a 0c3d22 1d7d42 5fbf5a c4ea84 f8ffdf","ffd23c"],["120b03 4a2f08 a8720f f0b232 ffdd8c fff8e2","070b18 16294f 2f5796 6f9fd8 ffd9a0 fff6e4","ffab4a"],["150b05 5a3312 b5752a f2b866 ffe0ac fff8ea","17060e 5a1533 a83a5a ef7a7a ffc09a fff0e2","ffcf6a"],["0f1003 454a08 9ea512 e8e03c fff59a fffde6","03120f 08403a 128074 35c0a0 a8f0c0 f2fff0","fff06a"],["130a02 522e06 b56c0c ffb52e ffe08a fff9e6","0e0618 341556 6b2f9c b35bc0 ff9f8a ffeadc","ffc85a"]],lol:[["03100f 06332f 08807a 0ac8b9 86f0e4 effffc","030a1a 0a2560 1650c0 3f8cff 9fd0ff f0f8ff","7fffe8"],["02110d 063a2a 0b8058 1fca8a 9af2b8 f2fff2","03100f 06332f 08766e 0ac8b9 90f1e6 f0fffc","d8f59a"],["031014 073848 0c7a94 22c3dc 96ecf6 f0feff","0c0620 2c1668 5b35c0 9a6bff d8b4ff f8efff","6fe8ff"],["03100f 063a36 0a857c 2ad0bd a0f0d8 f4fff8","120c03 4a3409 a0781c e0b850 ffe49a fffae6","ffe08a"],["030816 081f52 1046a8 2a86e8 86c8ff eef8ff","02120f 06443c 0c907a 2fdcb0 b0fbd8 f4fff8","5ad0ff"],["03100f 07343a 0d7f88 28c8cc 9cf0ea f2ffff","16051a 541050 a82a86 ef5fae ffb0cc fff0f6","a8fff0"]]},g=[[7,0],[13,0],[2,0],[3,0],[14,0],[6,0],[15,0],[13,1],[3,1],[8,1],[14,1]],y={dota2:0,cs2:2,lol:4},k={};function F(o,c){return k[o+c]??=(()=>{const[s,f]=g[(y[o]+c)%g.length];return{pattern:s,mirror:f,tones:x[o][c%x[o].length]}})()}const E=`precision highp float;
 uniform vec3 accent;uniform vec2 size;uniform float t,alt;uniform int mode;uniform vec3 c[6];uniform vec3 e[6];float hue=0.;out vec4 frag;
 float grain(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z)-.5;}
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
 }else
 if(mode==6){
 // веер: две стороны, складки делят общий блик
 float h=y+.15;
 float z=abs(x)+.31*h+.44*h*h+.035*a;
 float i=floor(z*5.5),f=fract(z*5.5);
 float edge=.5+.5*cos(4.4*h+1.05*i+.56*f-.7+.85*b);
 float l=.05+.76*edge*edge+.24*pow(1.-f,3.);
 l*=1.-.54*exp(-pow(abs(abs(x)-.39)*5.,2.)-h*h*11.);
 col=ramp(l);
 }else
 if(mode==7||mode==8){
 // касание лучей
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
 vec3 cold=ramp(light*.92);
 vec3 hot=mix(accent*.30,mix(accent,c[5],.35*smoothstep(.5,1.,spill)),smoothstep(.06,.85,spill));
 float shade=smoothstep(.01,.12,v+.12*u*u);
 col=mix(cold,hot,spill*(1.-side)*shade);
 col+=vec3(.40,.46,.48)*rim;
 if(mode==8){
   // тише там, где логотипы
   float lane=exp(-pow(abs((abs(x)-.385)/.19),2.)-pow(abs((y+.15)/.26),2.));
   col=mix(col,c[0],.66*lane);
 }
 }else
 if(mode==2){
   // купол света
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
   vec3 tint=mix(mix(c[3],c[2],.25),e[3],split),night=mix(c[1],e[1],split)*.8;
   vec3 haze=mix(night,tint,.54*floorLight);
   float fall=exp(-max(0.,edge)/(.045+.27*floorLight));
   vec3 glow=mix(haze,tint,.60*fall);
   vec3 core=mix(tint*.46,mix(accent,c[5],.55),.28+.48*smoothstep(.18,.53,h));
   core=mix(core,tint,smoothstep(.48,.81,h));
   col=mix(glow,core,inside);
   col=mix(col,tint,rim*.84)+vec3(.13,.11,.085)*rim;
 }else if(mode==3){
 vec2 r=p-vec2(-.47+.13*b,-.49+.06*a);
 float dist=length(r*vec2(.79,1.));
 float k=floor(dist*6.5);
 float f=fract(dist*6.5);
 u=.58+.39*cos(3.4*dist+2.3*x-1.7*y+t)+.18*(f-.5);
 hue=clamp(.5+.5*sin(k*1.35+.9*a),0.,1.);
 col=ramp(u-.09*k+.22);
 }
 if(mode>=13){float lane=exp(-pow(abs((abs(x)-.37)/.20),2.)-pow(abs((y+.15)/.27),2.));col=mix(col,c[0],.36*lane);}   // тише за логотипами
 // зерно и строки — как у печати
 if(mode!=2)col*=1.-.05*(1.-cos(gl_FragCoord.y*3.14159));
 float noise=grain(floor(gl_FragCoord.xy))*.08;
 frag=vec4(col+noise,1.);}`,u=o=>new Float32Array(o.replaceAll(" ","").match(/../g).map(c=>parseInt(c,16)/255)),h=6e3;function z(o,c){const s=document.createElement("canvas");s.width=o,s.height=c;const f=s.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:!0,antialias:!1}),a=f?.createProgram();if(!f||!a)return null;for(const[l,t]of[[f.VERTEX_SHADER,"void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}"],[f.FRAGMENT_SHADER,E]]){const e=f.createShader(l);if(!e)return null;f.shaderSource(e,`#version 300 es
`+t),f.compileShader(e),f.attachShader(a,e)}if(f.linkProgram(a),!f.getProgramParameter(a,f.LINK_STATUS))return null;f.useProgram(a);const n=l=>f.getUniformLocation(a,l),i={mode:n("mode"),alt:n("alt"),t:n("t"),c:n("c[0]"),e:n("e[0]"),accent:n("accent")};return f.uniform2f(n("size"),o,c),{canvas:s,draw:({pattern:l,mirror:t,tones:e},r=0)=>{f.uniform3fv(i.c,u(e[0])),f.uniform3fv(i.e,u(e[1])),f.uniform3fv(i.accent,u(e[2])),f.uniform1i(i.mode,l),f.uniform1f(i.alt,t),f.uniform1f(i.t,r%h*2*Math.PI/h+t*1.9),f.drawArrays(f.TRIANGLES,0,3)},drop:()=>f.getExtension("WEBGL_lose_context")?.loseContext()}}const L=1072,A=602,S=32,_=680,m=new Map,R=o=>m.get(o)??null,T=()=>globalThis.__gsFrozen===!0;function M(){const o=matchMedia("(prefers-reduced-motion: reduce)");let c,s=!1,f=null,a=null,n=0,i=0;const p=()=>(c===void 0&&(c=z(L,A),c?.canvas.addEventListener("webglcontextlost",()=>{s=!0,l()})),s?null:c);function l(){const t=T()||o.matches||document.hidden||s?null:f;if(t?.host===a?.host&&t?.look===a?.look)return;cancelAnimationFrame(n);const e=c?.canvas;if(e&&a&&t&&a.host!==t.host&&a.host.isConnected){const d=e.cloneNode();d.getContext("2d")?.drawImage(e,0,0),e.after(d),d.animate([{opacity:1},{opacity:0}],{duration:_,easing:"ease-in-out",fill:"forwards"}).onfinish=()=>d.remove()}t?.look!==a?.look&&(i=performance.now()),e?.remove(),a=t;const r=a&&p();if(!a||!r)return;a.host.append(r.canvas);const{look:w}=a;let v=-1/0;const b=d=>{d-v>=S&&(r.draw(w,Math.max(0,d-i)%h),v=d),n=requestAnimationFrame(b)};b(performance.now())}return o.addEventListener("change",l),document.addEventListener("visibilitychange",l),{still(t){if(!m.has(t)){const e=p();if(!e)return null;e.draw(t),m.set(t,e.canvas.toDataURL("image/webp",.94))}return m.get(t)},play(t,e){const r={host:t,look:e};return f=r,queueMicrotask(l),()=>{f===r&&(f=null),queueMicrotask(l)}},dispose(){o.removeEventListener("change",l),document.removeEventListener("visibilitychange",l),f=null,l(),c?.drop()}}}export{M as c,F as l,R as r};
