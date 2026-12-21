import{r as m,j as s}from"./iframe-DYj0NB3x.js";import{t as N}from"./index-CkViOKLj.js";import{D as E}from"./db-Dse3CVJf.js";import{B as X}from"./Button-DOUGf2Ta.js";import{E as J}from"./EntityTag-BBfYZBSi.js";import{G as P}from"./GameIcon-Dtfi7j1u.js";import{u as Z}from"./TopBanner-DdNUl8Ww.js";import{s as C,G as O}from"./TopBanner-DSHD66Se.js";import{w as Q,a as Y,s as ee,g as ae}from"./watson-DgpiXmsu.js";/* empty css                  *//* empty css                  *//* empty css                  */const te=""+new URL("chovy-l-40-DONOEVkM.webp",import.meta.url).href,se=""+new URL("faker-r-40-CvJoL4K4.webp",import.meta.url).href,oe=""+new URL("m0nesy-l-40-CI4Wg5Zx.webp",import.meta.url).href,ne=""+new URL("zywoo-r-40-CGSncnes.webp",import.meta.url).href,fe={"team-yandex":[Q,Y]},re={"nigma-galaxy":[ee,ae]},le={cs2:[ne,oe],lol:[se,te]};function M(t,e,o){if(t!=="dota2")return le[t];const a=fe[e],n=re[o];return a&&n?[a[1],n[1],a[0],n[0]]:void 0}const D={dota2:[["12040a 4a0a1e b3152f e5483f ff8f6b ffe6d6","14041a 4a0f4e 9c1f7a e0488f ff9fb0 ffe9ee","ff7a3c"],["120503 571309 b8321a f0602f ffb04a fff0c9","0f0306 4b0a16 a3152a e5483f ff8a5c ffe3cf","ffd35c"],["150406 5a0d12 b8232a ef5a44 ffab7d fff0e0","0d0516 2c1260 5a2fb0 a05be0 ff8fb8 ffe6f2","ff6a5a"],["16060a 5c1526 a83246 e8685f ffb199 fff1e6","1a0a05 63270e b85a1e f2933f ffcf85 fff5da","ff5470"],["120405 520c14 ad1f2b e5483f ff9d7a ffeadb","04120c 0b3a25 1b7a48 55b86a bfe08a f6ffe0","ffc46b"],["17040f 5e0a35 c2185b ff4f7b ffa3a3 ffeef0","140503 5a1a0a c23a18 ff6b35 ffc15c fff4d2","ffb0d0"]],cs2:[["120a03 4a2608 a85a12 f0a232 ffd57a fff6dc","140604 571a0c b13c1a ec6f35 ffb16b ffeed6","fff0a0"],["0d0f04 3a3f0a 8a8a18 e2c53a ffe98a fffbe0","04120a 0c3d22 1d7d42 5fbf5a c4ea84 f8ffdf","ffd23c"],["120b03 4a2f08 a8720f f0b232 ffdd8c fff8e2","070b18 16294f 2f5796 6f9fd8 ffd9a0 fff6e4","ffab4a"],["150b05 5a3312 b5752a f2b866 ffe0ac fff8ea","17060e 5a1533 a83a5a ef7a7a ffc09a fff0e2","ffcf6a"],["0f1003 454a08 9ea512 e8e03c fff59a fffde6","03120f 08403a 128074 35c0a0 a8f0c0 f2fff0","fff06a"],["130a02 522e06 b56c0c ffb52e ffe08a fff9e6","0e0618 341556 6b2f9c b35bc0 ff9f8a ffeadc","ffc85a"]],lol:[["03100f 06332f 08807a 0ac8b9 86f0e4 effffc","030a1a 0a2560 1650c0 3f8cff 9fd0ff f0f8ff","7fffe8"],["02110d 063a2a 0b8058 1fca8a 9af2b8 f2fff2","03100f 06332f 08766e 0ac8b9 90f1e6 f0fffc","d8f59a"],["031014 073848 0c7a94 22c3dc 96ecf6 f0feff","0c0620 2c1668 5b35c0 9a6bff d8b4ff f8efff","6fe8ff"],["03100f 063a36 0a857c 2ad0bd a0f0d8 f4fff8","120c03 4a3409 a0781c e0b850 ffe49a fffae6","ffe08a"],["030816 081f52 1046a8 2a86e8 86c8ff eef8ff","02120f 06443c 0c907a 2fdcb0 b0fbd8 f4fff8","5ad0ff"],["03100f 07343a 0d7f88 28c8cc 9cf0ea f2ffff","16051a 541050 a82a86 ef5fae ffb0cc fff0f6","a8fff0"]]},G=[[7,0],[13,0],[2,0],[3,0],[14,0],[6,0],[15,0],[13,1],[3,1],[8,1],[14,1]],ce={dota2:0,cs2:2,lol:4},ie={};function de(t,e){return ie[t+e]??=(()=>{const[o,a]=G[(ce[t]+e)%G.length];return{pattern:o,mirror:a,tones:D[t][e%D[t].length]}})()}const pe=`precision highp float;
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
 frag=vec4(col+noise,1.);}`,R=t=>new Float32Array(t.replaceAll(" ","").match(/../g).map(e=>parseInt(e,16)/255)),F=6e3;function me(t,e){const o=document.createElement("canvas");o.width=t,o.height=e;const a=o.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:!0,antialias:!1}),n=a?.createProgram();if(!a||!n)return null;for(const[i,r]of[[a.VERTEX_SHADER,"void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}"],[a.FRAGMENT_SHADER,pe]]){const f=a.createShader(i);if(!f)return null;a.shaderSource(f,`#version 300 es
`+r),a.compileShader(f),a.attachShader(n,f)}if(a.linkProgram(n),!a.getProgramParameter(n,a.LINK_STATUS))return null;a.useProgram(n);const c=i=>a.getUniformLocation(n,i),l={mode:c("mode"),alt:c("alt"),t:c("t"),c:c("c[0]"),e:c("e[0]"),accent:c("accent")};return a.uniform2f(c("size"),t,e),{canvas:o,draw:({pattern:i,mirror:r,tones:f},d=0)=>{a.uniform3fv(l.c,R(f[0])),a.uniform3fv(l.e,R(f[1])),a.uniform3fv(l.accent,R(f[2])),a.uniform1i(l.mode,i),a.uniform1f(l.alt,r),a.uniform1f(l.t,d%F*2*Math.PI/F+r*1.9),a.drawArrays(a.TRIANGLES,0,3)},drop:()=>a.getExtension("WEBGL_lose_context")?.loseContext()}}const ue=1072,he=602,xe=32,be=680,z=new Map,ge=t=>z.get(t)??null,ve=()=>globalThis.__gsFrozen===!0;function _e(){const t=matchMedia("(prefers-reduced-motion: reduce)");let e,o=!1,a=null,n=null,c=0,l=0;const u=()=>(e===void 0&&(e=me(ue,he),e?.canvas.addEventListener("webglcontextlost",()=>{o=!0,i()})),o?null:e);function i(){const r=ve()||t.matches||document.hidden||o?null:a;if(r?.host===n?.host&&r?.look===n?.look)return;cancelAnimationFrame(c);const f=e?.canvas;if(f&&n&&r&&n.host!==r.host&&n.host.isConnected){const b=f.cloneNode();b.getContext("2d")?.drawImage(f,0,0),f.after(b),b.animate([{opacity:1},{opacity:0}],{duration:be,easing:"ease-in-out",fill:"forwards"}).onfinish=()=>b.remove()}r?.look!==n?.look&&(l=performance.now()),f?.remove(),n=r;const d=n&&u();if(!n||!d)return;n.host.append(d.canvas);const{look:h}=n;let v=-1/0;const g=b=>{b-v>=xe&&(d.draw(h,Math.max(0,b-l)%F),v=b),c=requestAnimationFrame(g)};g(performance.now())}return t.addEventListener("change",i),document.addEventListener("visibilitychange",i),{still(r){if(!z.has(r)){const f=u();if(!f)return null;f.draw(r),z.set(r,f.canvas.toDataURL("image/webp",.94))}return z.get(r)},play(r,f){const d={host:r,look:f};return a=d,queueMicrotask(i),()=>{a===d&&(a=null),queueMicrotask(i)}},dispose(){t.removeEventListener("change",i),document.removeEventListener("visibilitychange",i),a=null,i(),e?.drop()}}}function we(){const[t,e]=m.useState();return m.useEffect(()=>{const o=_e();return e(o),()=>o.dispose()},[]),t}const je={dota2:"Dota 2",cs2:"CS2",lol:"LoL"};function ye(t){const e=t.split(/\s+—\s+|:\s+/)[0].split(" "),o=e[e.length-1],a=e.length>1&&/^(\d+|[IVX]+|S\d+)$/.test(o)?o:"",n=(a?e.slice(0,-1):e).join(" ");return{full:n,short:n==="The International"?"TI":n.split(" ")[0],num:/^20\d\d$/.test(a)?a.slice(2):a}}const I=t=>{const e=E().team(t.id);return{id:t.id,logo:t.logo??(e?.logo?E().url(e.logo):null)}};function B(t){const[e,o]=t.teams;return!e.known||!o.known?!1:!!M(t.discipline,e.value.id,o.value.id)||!!I(e.value).logo&&!!I(o.value).logo}function ke({stage:t,m:e,nth:o,on:a,onFail:n}){const c=m.useRef(null),l=de(e.game,o),[u,i]=m.useState(()=>ge(l)),[r,f]=m.useState(!1);m.useEffect(()=>{if(!t)return;const y=t.still(l);y?i(y):n()},[t,l]),m.useEffect(()=>{if(t&&a&&c.current)return t.play(c.current,l)},[t,l,a]);const[d,h]=e.teams.map(I),v=d.logo&&h.logo?[d.logo,h.logo]:null,g=r||e.game!=="dota2"&&o>0&&v?void 0:M(e.game,d.id,h.id),b=g??v??[],j=e.s.tournament.known?ye(e.s.tournament.value.name):null;return s.jsxs("span",{className:"top-banner6__art"+(l.pattern===2?" is-dome":""),"data-cast":g?g.length===4?"four":e.game:"marks",children:[s.jsxs("span",{className:"top-banner6__bg",children:[u&&s.jsx("img",{src:u,alt:""}),s.jsx("span",{ref:c})]}),b.map((y,k)=>s.jsx("img",{src:y,alt:"",className:"top-banner6__pic is-"+(k%2?"r":"l")+(g?" is-face"+(g.length===4&&k<2?" is-rear":""):" is-mark"),onError:g?()=>f(!0):void 0},y+k)),s.jsxs("span",{className:"top-banner6__game",children:[s.jsx(P,{game:e.game,size:10}),je[e.game]]}),j&&s.jsxs("span",{className:"top-banner6__tour",children:[s.jsx("b",{children:s.jsx("i",{children:j.short})}),s.jsx("span",{children:s.jsx("i",{children:j.full})}),j.num&&s.jsx("em",{children:j.num})]})]})}function Ne(t,e,o){const a=e.filter(B),n=C(t.filter(B),a,o);for(const f of["cs2","lol","dota2"])n.some(d=>d.game===f)||n.push(...C(a.filter(d=>d.discipline===f),[],o).slice(0,1));const c=new Set,l=f=>{const d=f.game==="dota2"?f.id:f.game,h=!c.has(d)&&!!M(f.game,f.teams[0].id,f.teams[1].id);return c.add(d),h},u=n.filter(l),i=n.filter(f=>!u.includes(f)),r=[];for(;u.length||i.length;)r.push(...u.splice(0,1),...i.splice(0,1));return r}function Oe({series:t,more:e=[],now:o,timezone:a,spoil:n,href:c}){const l=Ne(t,e,{now:o,timezone:a,spoil:n}),u=l.length>0,i=m.useRef(null),[r,f]=m.useState(0);if(m.useLayoutEffect(()=>{const h=i.current?.parentElement;if(!h)return;const v=new ResizeObserver(()=>f(h.clientWidth));return v.observe(h),f(h.clientWidth),()=>v.disconnect()},[u]),!u)return null;const d=l.map(h=>h.id).join();return s.jsx("div",{ref:i,className:"top-banner3",children:r>0&&(r<1e3?s.jsx(Le,{M:l,href:c},d):s.jsx(Ee,{M:l,href:c},d))})}const w={w:200,wf:534,solo:800,h:300,gap:12,dur:6e3};function Ee({M:t,href:e}){const o=t.length,a=o>=4,n=o===2,c=(o===4?[0,1,2,3]:a?[0,1,2]:[0]).flatMap(p=>t.map(x=>({c:p,m:x}))),[l,u]=m.useState(a?o:0),[i,r]=m.useState(!0),[f,d]=m.useState(0),[h,v]=m.useState(!1),g=m.useRef(null),b=m.useRef(null);Z(b);const j=we(),y=t.map((p,x)=>t.slice(0,x).filter(_=>_.game===p.game).length);m.useLayoutEffect(()=>{const p=g.current;if(!p)return;const x=new ResizeObserver(()=>d(p.clientWidth));return x.observe(p),d(p.clientWidth),()=>x.disconnect()},[]),m.useEffect(()=>{if(i){const p=requestAnimationFrame(()=>r(!1));return()=>cancelAnimationFrame(p)}},[i]);const k=()=>u(p=>a?p+1:(p+1)%o),V=()=>{a&&(l<o||l>=2*o)&&(r(!0),u(o+l%o))},S=f?Math.min(1,f/(n?2*w.wf+w.gap:1060)):1,T=w.w*S,q=w.h*S,L=(o===1?w.solo:w.wf)*S,H=a?f/2-(l*(T+w.gap)+L/2):(f-(L+(o-1)*((n?L:T)+w.gap)))/2,$={"--tb-w":T+"px","--tb-wf":L+"px","--tb-h":q+"px","--tb-k":S};return s.jsxs("section",{ref:b,className:"top-banner2"+(i?" is-still":"")+(o===1?" top-banner5--solo":""),style:$,"aria-label":N("schedule:topBanner.title"),onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),children:[s.jsx("div",{className:"top-banner2__view",ref:g,children:s.jsx("div",{className:"top-banner2__track",style:{transform:`translateX(${H}px)`},onTransitionEnd:p=>{p.target===p.currentTarget&&V()},children:c.map(({c:p,m:x},_)=>s.jsx(Se,{stage:j,nth:y[_%o],m:x,on:n||_===l,href:e(x.s),onPick:()=>u(_)},p+x.id))})}),o>2&&s.jsx("div",{className:"top-banner2__bars",role:"tablist",children:t.map((p,x)=>{const _=x===l%o;return s.jsx(X,{variant:"ghost",size:"xs",role:"tab","aria-selected":_,"aria-label":p.teams.map(K=>K.name).join(" — "),className:"top-banner2__bar top-banner5__bar"+(_?" is-on":""),onClick:()=>u(a?o+x:x),children:_&&s.jsx("i",{className:h?"is-paused":"",style:{animationDuration:w.dur+"ms"},onAnimationEnd:k},l)},p.id)})})]})}function Se({stage:t,m:e,nth:o,on:a,href:n,onPick:c}){const[l,u]=m.useState(!1),i=()=>{a?n&&(location.href=n):c()};return s.jsxs("div",{className:"top-banner2__card"+(a?" is-on":""),role:"link",tabIndex:0,"aria-label":O[e.game]+": "+(a?N("schedule:topBanner.open"):e.teams.map(r=>r.name).join(" — ")),onClick:i,onKeyDown:r=>{r.key==="Enter"&&r.target===r.currentTarget&&i()},children:[s.jsx("span",{className:"top-banner2__img","aria-hidden":!0,children:l?s.jsx(U,{m:e}):s.jsx(ke,{stage:t,m:e,nth:o,on:a,onFail:()=>u(!0)})}),s.jsx("span",{className:"top-banner2__shade","aria-hidden":!0}),[!1,!0].map(r=>s.jsxs("div",{className:"top-banner2__cap "+(r?"top-banner4__big":"top-banner4__small"),inert:r!==a,children:[l&&s.jsx(W,{m:e}),s.jsx("b",{className:"top-banner2__why",children:r?e.hook.split(" ").map((f,d)=>s.jsxs(m.Fragment,{children:[d>0&&" ",s.jsx("span",{className:"top-banner4__w",style:{"--i":d},children:f})]},d)):e.hook}),s.jsxs("span",{className:"top-banner2__teams",children:[s.jsx(A,{x:e.teams[0]}),s.jsx("span",{className:"top-banner2__vs",children:N("schedule:topBanner.vs")}),s.jsx(A,{x:e.teams[1]})]}),s.jsx("span",{className:"top-banner2__when"+(e.live?" is-live":""),children:e.when})]},String(r)))]})}function Le({M:t,href:e}){const[o,a]=m.useState(0);return s.jsxs("section",{className:"top-banner3__n","aria-label":N("schedule:topBanner.title"),children:[s.jsx("div",{className:"top-banner3__track",onScroll:n=>{const c=n.currentTarget;a(Math.round(c.scrollLeft/Math.max(1,c.clientWidth)))},children:t.map(n=>s.jsxs("a",{className:"top-banner3__slide",href:e(n.s),children:[s.jsx("span",{className:"top-banner3__img","aria-hidden":!0,children:s.jsx(U,{m:n})}),s.jsxs("span",{className:"top-banner3__cap",children:[s.jsx(W,{m:n}),s.jsx("b",{className:"top-banner3__why",children:n.hook}),s.jsxs("span",{className:"top-banner3__teams",children:[s.jsx(A,{x:n.teams[0],plain:!0}),s.jsx("small",{children:N("schedule:topBanner.vs")}),s.jsx(A,{x:n.teams[1],plain:!0})]}),s.jsx("span",{className:"top-banner3__when num"+(n.live?" is-live":""),children:n.when})]})]},n.id))}),t.length>1&&s.jsx("div",{className:"top-banner3__bars","aria-hidden":!0,children:t.map((n,c)=>s.jsx("i",{className:c===o?"is-on":""},n.id))})]})}function W({m:t}){return s.jsxs("span",{className:"top-banner5__game",children:[s.jsx(P,{game:t.game,size:14}),O[t.game]]})}function U({m:t}){return s.jsxs("span",{className:"top-banner5__frame",children:[s.jsx("span",{className:"top-banner5__pic"+(t.pic.flip?" is-flip":""),style:{backgroundImage:`url(${t.pic.src})`}}),t.teams.map((e,o)=>{const a=E().team(e.id),n=e.logo??(a?.logo?E().url(a.logo):null);return n&&s.jsx("span",{className:"top-banner5__cloth top-banner5__cloth--"+(o?"r":"l"),children:s.jsx("img",{src:n,alt:""})},o)})]})}function A({x:t,plain:e}){const o=E().team(t.id);return s.jsx(J,{kind:"team",id:t.id,size:"s",label:o?.mid??o?.name??t.name,plain:e||!o,pic:!o&&t.logo?s.jsx("img",{className:"entity-tag__logo",src:t.logo,alt:""}):void 0})}export{Oe as T};
