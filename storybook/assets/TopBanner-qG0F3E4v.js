import{r as d,j as s}from"./iframe-CNxGzxkz.js";import{t as N}from"./index-CeENRwST.js";import{D as E}from"./db-Dse3CVJf.js";import{B as K}from"./Button-ze_sWw8S.js";import{E as J}from"./EntityTag-DCW2Hufn.js";import{G as P}from"./GameIcon-DOdDG5M7.js";import{u as Q}from"./TopBanner-BBULk0lE.js";import{s as B,G as U}from"./TopBanner-CaiA7TJS.js";/* empty css                  *//* empty css                  *//* empty css                  */const Z=""+new URL("chovy-l-40-DONOEVkM.webp",import.meta.url).href,Y=""+new URL("faker-r-40-CvJoL4K4.webp",import.meta.url).href,ee=""+new URL("gh-BP7MOQ78.webp",import.meta.url).href,ae=""+new URL("m0nesy-l-40-CI4Wg5Zx.webp",import.meta.url).href,te=""+new URL("saksa-BGSlxvdd.webp",import.meta.url).href,se=""+new URL("sumail-BUocMnV5.webp",import.meta.url).href,ne=""+new URL("watson-DSGtavXa.webp",import.meta.url).href,oe=""+new URL("zywoo-r-40-CGSncnes.webp",import.meta.url).href,fe={"team-yandex":[ne,te]},re={"nigma-galaxy":[se,ee]},le={cs2:[oe,ae],lol:[Y,Z]};function I(t,e,n){if(t!=="dota2")return le[t];const a=fe[e],o=re[n];return a&&o?[a[1],o[1],a[0],o[0]]:void 0}const C={dota2:[["12040a 4a0a1e b3152f e5483f ff8f6b ffe6d6","14041a 4a0f4e 9c1f7a e0488f ff9fb0 ffe9ee","ff7a3c"],["120503 571309 b8321a f0602f ffb04a fff0c9","0f0306 4b0a16 a3152a e5483f ff8a5c ffe3cf","ffd35c"],["150406 5a0d12 b8232a ef5a44 ffab7d fff0e0","0d0516 2c1260 5a2fb0 a05be0 ff8fb8 ffe6f2","ff6a5a"],["16060a 5c1526 a83246 e8685f ffb199 fff1e6","1a0a05 63270e b85a1e f2933f ffcf85 fff5da","ff5470"],["120405 520c14 ad1f2b e5483f ff9d7a ffeadb","04120c 0b3a25 1b7a48 55b86a bfe08a f6ffe0","ffc46b"],["17040f 5e0a35 c2185b ff4f7b ffa3a3 ffeef0","140503 5a1a0a c23a18 ff6b35 ffc15c fff4d2","ffb0d0"]],cs2:[["120a03 4a2608 a85a12 f0a232 ffd57a fff6dc","140604 571a0c b13c1a ec6f35 ffb16b ffeed6","fff0a0"],["0d0f04 3a3f0a 8a8a18 e2c53a ffe98a fffbe0","04120a 0c3d22 1d7d42 5fbf5a c4ea84 f8ffdf","ffd23c"],["120b03 4a2f08 a8720f f0b232 ffdd8c fff8e2","070b18 16294f 2f5796 6f9fd8 ffd9a0 fff6e4","ffab4a"],["150b05 5a3312 b5752a f2b866 ffe0ac fff8ea","17060e 5a1533 a83a5a ef7a7a ffc09a fff0e2","ffcf6a"],["0f1003 454a08 9ea512 e8e03c fff59a fffde6","03120f 08403a 128074 35c0a0 a8f0c0 f2fff0","fff06a"],["130a02 522e06 b56c0c ffb52e ffe08a fff9e6","0e0618 341556 6b2f9c b35bc0 ff9f8a ffeadc","ffc85a"]],lol:[["03100f 06332f 08807a 0ac8b9 86f0e4 effffc","030a1a 0a2560 1650c0 3f8cff 9fd0ff f0f8ff","7fffe8"],["02110d 063a2a 0b8058 1fca8a 9af2b8 f2fff2","03100f 06332f 08766e 0ac8b9 90f1e6 f0fffc","d8f59a"],["031014 073848 0c7a94 22c3dc 96ecf6 f0feff","0c0620 2c1668 5b35c0 9a6bff d8b4ff f8efff","6fe8ff"],["03100f 063a36 0a857c 2ad0bd a0f0d8 f4fff8","120c03 4a3409 a0781c e0b850 ffe49a fffae6","ffe08a"],["030816 081f52 1046a8 2a86e8 86c8ff eef8ff","02120f 06443c 0c907a 2fdcb0 b0fbd8 f4fff8","5ad0ff"],["03100f 07343a 0d7f88 28c8cc 9cf0ea f2ffff","16051a 541050 a82a86 ef5fae ffb0cc fff0f6","a8fff0"]]},G=[[7,0],[13,0],[2,0],[3,0],[14,0],[6,0],[15,0],[13,1],[3,1],[8,1],[14,1]],ce={dota2:0,cs2:2,lol:4},ie={};function pe(t,e){return ie[t+e]??=(()=>{const[n,a]=G[(ce[t]+e)%G.length];return{pattern:n,mirror:a,tones:C[t][e%C[t].length]}})()}const me=`precision highp float;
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
 frag=vec4(col+noise,1.);}`,T=t=>new Float32Array(t.replaceAll(" ","").match(/../g).map(e=>parseInt(e,16)/255)),F=6e3;function de(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const a=n.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:!0,antialias:!1}),o=a?.createProgram();if(!a||!o)return null;for(const[i,r]of[[a.VERTEX_SHADER,"void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}"],[a.FRAGMENT_SHADER,me]]){const f=a.createShader(i);if(!f)return null;a.shaderSource(f,`#version 300 es
`+r),a.compileShader(f),a.attachShader(o,f)}if(a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS))return null;a.useProgram(o);const c=i=>a.getUniformLocation(o,i),l={mode:c("mode"),alt:c("alt"),t:c("t"),c:c("c[0]"),e:c("e[0]"),accent:c("accent")};return a.uniform2f(c("size"),t,e),{canvas:n,draw:({pattern:i,mirror:r,tones:f},p=0)=>{a.uniform3fv(l.c,T(f[0])),a.uniform3fv(l.e,T(f[1])),a.uniform3fv(l.accent,T(f[2])),a.uniform1i(l.mode,i),a.uniform1f(l.alt,r),a.uniform1f(l.t,p%F*2*Math.PI/F+r*1.9),a.drawArrays(a.TRIANGLES,0,3)},drop:()=>a.getExtension("WEBGL_lose_context")?.loseContext()}}const ue=1072,he=602,xe=32,be=680,R=new Map,ge=t=>R.get(t)??null,ve=()=>globalThis.__gsFrozen===!0;function we(){const t=matchMedia("(prefers-reduced-motion: reduce)");let e,n=!1,a=null,o=null,c=0,l=0;const u=()=>(e===void 0&&(e=de(ue,he),e?.canvas.addEventListener("webglcontextlost",()=>{n=!0,i()})),n?null:e);function i(){const r=ve()||t.matches||document.hidden||n?null:a;if(r?.host===o?.host&&r?.look===o?.look)return;cancelAnimationFrame(c);const f=e?.canvas;if(f&&o&&r&&o.host!==r.host&&o.host.isConnected){const b=f.cloneNode();b.getContext("2d")?.drawImage(f,0,0),f.after(b),b.animate([{opacity:1},{opacity:0}],{duration:be,easing:"ease-in-out",fill:"forwards"}).onfinish=()=>b.remove()}r?.look!==o?.look&&(l=performance.now()),f?.remove(),o=r;const p=o&&u();if(!o||!p)return;o.host.append(p.canvas);const{look:h}=o;let v=-1/0;const g=b=>{b-v>=xe&&(p.draw(h,Math.max(0,b-l)%F),v=b),c=requestAnimationFrame(g)};g(performance.now())}return t.addEventListener("change",i),document.addEventListener("visibilitychange",i),{still(r){if(!R.has(r)){const f=u();if(!f)return null;f.draw(r),R.set(r,f.canvas.toDataURL("image/webp",.94))}return R.get(r)},play(r,f){const p={host:r,look:f};return a=p,queueMicrotask(i),()=>{a===p&&(a=null),queueMicrotask(i)}},dispose(){t.removeEventListener("change",i),document.removeEventListener("visibilitychange",i),a=null,i(),e?.drop()}}}function _e(){const[t,e]=d.useState();return d.useEffect(()=>{const n=we();return e(n),()=>n.dispose()},[]),t}const je={dota2:"Dota 2",cs2:"CS2",lol:"LoL"};function ye(t){const e=t.split(/\s+—\s+|:\s+/)[0].split(" "),n=e[e.length-1],a=e.length>1&&/^(\d+|[IVX]+|S\d+)$/.test(n)?n:"",o=(a?e.slice(0,-1):e).join(" ");return{full:o,short:o==="The International"?"TI":o.split(" ")[0],num:/^20\d\d$/.test(a)?a.slice(2):a}}const M=t=>{const e=E().team(t.id);return{id:t.id,logo:t.logo??(e?.logo?E().url(e.logo):null)}};function D(t){const[e,n]=t.teams;return!e.known||!n.known?!1:!!I(t.discipline,e.value.id,n.value.id)||!!M(e.value).logo&&!!M(n.value).logo}function ke({stage:t,m:e,nth:n,on:a,onFail:o}){const c=d.useRef(null),l=pe(e.game,n),[u,i]=d.useState(()=>ge(l)),[r,f]=d.useState(!1);d.useEffect(()=>{if(!t)return;const y=t.still(l);y?i(y):o()},[t,l]),d.useEffect(()=>{if(t&&a&&c.current)return t.play(c.current,l)},[t,l,a]);const[p,h]=e.teams.map(M),v=p.logo&&h.logo?[p.logo,h.logo]:null,g=r||e.game!=="dota2"&&n>0&&v?void 0:I(e.game,p.id,h.id),b=g??v??[],j=e.s.tournament.known?ye(e.s.tournament.value.name):null;return s.jsxs("span",{className:"top-banner6__art"+(l.pattern===2?" is-dome":""),"data-cast":g?g.length===4?"four":e.game:"marks",children:[s.jsxs("span",{className:"top-banner6__bg",children:[u&&s.jsx("img",{src:u,alt:""}),s.jsx("span",{ref:c})]}),b.map((y,k)=>s.jsx("img",{src:y,alt:"",className:"top-banner6__pic is-"+(k%2?"r":"l")+(g?" is-face"+(g.length===4&&k<2?" is-rear":""):" is-mark"),onError:g?()=>f(!0):void 0},y+k)),s.jsxs("span",{className:"top-banner6__game",children:[s.jsx(P,{game:e.game,size:10}),je[e.game]]}),j&&s.jsxs("span",{className:"top-banner6__tour",children:[s.jsx("b",{children:s.jsx("i",{children:j.short})}),s.jsx("span",{children:s.jsx("i",{children:j.full})}),j.num&&s.jsx("em",{children:j.num})]})]})}function Ne(t,e,n){const a=e.filter(D),o=B(t.filter(D),a,n);for(const f of["cs2","lol","dota2"])o.some(p=>p.game===f)||o.push(...B(a.filter(p=>p.discipline===f),[],n).slice(0,1));const c=new Set,l=f=>{const p=f.game==="dota2"?f.id:f.game,h=!c.has(p)&&!!I(f.game,f.teams[0].id,f.teams[1].id);return c.add(p),h},u=o.filter(l),i=o.filter(f=>!u.includes(f)),r=[];for(;u.length||i.length;)r.push(...u.splice(0,1),...i.splice(0,1));return r}function Pe({series:t,more:e=[],now:n,timezone:a,spoil:o,href:c}){const l=Ne(t,e,{now:n,timezone:a,spoil:o}),u=l.length>0,i=d.useRef(null),[r,f]=d.useState(0);if(d.useLayoutEffect(()=>{const h=i.current?.parentElement;if(!h)return;const v=new ResizeObserver(()=>f(h.clientWidth));return v.observe(h),f(h.clientWidth),()=>v.disconnect()},[u]),!u)return null;const p=l.map(h=>h.id).join();return s.jsx("div",{ref:i,className:"top-banner3",children:r>0&&(r<1e3?s.jsx(Le,{M:l,href:c},p):s.jsx(Ee,{M:l,href:c},p))})}const _={w:200,wf:534,solo:800,h:300,gap:12,dur:6e3};function Ee({M:t,href:e}){const n=t.length,a=n>=4,o=n===2,c=(n===4?[0,1,2,3]:a?[0,1,2]:[0]).flatMap(m=>t.map(x=>({c:m,m:x}))),[l,u]=d.useState(a?n:0),[i,r]=d.useState(!0),[f,p]=d.useState(0),[h,v]=d.useState(!1),g=d.useRef(null),b=d.useRef(null);Q(b);const j=_e(),y=t.map((m,x)=>t.slice(0,x).filter(w=>w.game===m.game).length);d.useLayoutEffect(()=>{const m=g.current;if(!m)return;const x=new ResizeObserver(()=>p(m.clientWidth));return x.observe(m),p(m.clientWidth),()=>x.disconnect()},[]),d.useEffect(()=>{if(i){const m=requestAnimationFrame(()=>r(!1));return()=>cancelAnimationFrame(m)}},[i]);const k=()=>u(m=>a?m+1:(m+1)%n),V=()=>{a&&(l<n||l>=2*n)&&(r(!0),u(n+l%n))},S=f?Math.min(1,f/(o?2*_.wf+_.gap:1060)):1,A=_.w*S,q=_.h*S,L=(n===1?_.solo:_.wf)*S,H=a?f/2-(l*(A+_.gap)+L/2):(f-(L+(n-1)*((o?L:A)+_.gap)))/2,X={"--tb-w":A+"px","--tb-wf":L+"px","--tb-h":q+"px","--tb-k":S};return s.jsxs("section",{ref:b,className:"top-banner2"+(i?" is-still":"")+(n===1?" top-banner5--solo":""),style:X,"aria-label":N("schedule:topBanner.title"),onMouseEnter:()=>v(!0),onMouseLeave:()=>v(!1),children:[s.jsx("div",{className:"top-banner2__view",ref:g,children:s.jsx("div",{className:"top-banner2__track",style:{transform:`translateX(${H}px)`},onTransitionEnd:m=>{m.target===m.currentTarget&&V()},children:c.map(({c:m,m:x},w)=>s.jsx(Se,{stage:j,nth:y[w%n],m:x,on:o||w===l,href:e(x.s),onPick:()=>u(w)},m+x.id))})}),n>2&&s.jsx("div",{className:"top-banner2__bars",role:"tablist",children:t.map((m,x)=>{const w=x===l%n;return s.jsx(K,{variant:"ghost",size:"xs",role:"tab","aria-selected":w,"aria-label":m.teams.map($=>$.name).join(" — "),className:"top-banner2__bar top-banner5__bar"+(w?" is-on":""),onClick:()=>u(a?n+x:x),children:w&&s.jsx("i",{className:h?"is-paused":"",style:{animationDuration:_.dur+"ms"},onAnimationEnd:k},l)},m.id)})})]})}function Se({stage:t,m:e,nth:n,on:a,href:o,onPick:c}){const[l,u]=d.useState(!1),i=()=>{a?o&&(location.href=o):c()};return s.jsxs("div",{className:"top-banner2__card"+(a?" is-on":""),role:"link",tabIndex:0,"aria-label":U[e.game]+": "+(a?N("schedule:topBanner.open"):e.teams.map(r=>r.name).join(" — ")),onClick:i,onKeyDown:r=>{r.key==="Enter"&&r.target===r.currentTarget&&i()},children:[s.jsx("span",{className:"top-banner2__img","aria-hidden":!0,children:l?s.jsx(W,{m:e}):s.jsx(ke,{stage:t,m:e,nth:n,on:a,onFail:()=>u(!0)})}),s.jsx("span",{className:"top-banner2__shade","aria-hidden":!0}),[!1,!0].map(r=>s.jsxs("div",{className:"top-banner2__cap "+(r?"top-banner4__big":"top-banner4__small"),inert:r!==a,children:[l&&s.jsx(O,{m:e}),s.jsx("b",{className:"top-banner2__why",children:r?e.hook.split(" ").map((f,p)=>s.jsxs(d.Fragment,{children:[p>0&&" ",s.jsx("span",{className:"top-banner4__w",style:{"--i":p},children:f})]},p)):e.hook}),s.jsxs("span",{className:"top-banner2__teams",children:[s.jsx(z,{x:e.teams[0]}),s.jsx("span",{className:"top-banner2__vs",children:N("schedule:topBanner.vs")}),s.jsx(z,{x:e.teams[1]})]}),s.jsx("span",{className:"top-banner2__when"+(e.live?" is-live":""),children:e.when})]},String(r)))]})}function Le({M:t,href:e}){const[n,a]=d.useState(0);return s.jsxs("section",{className:"top-banner3__n","aria-label":N("schedule:topBanner.title"),children:[s.jsx("div",{className:"top-banner3__track",onScroll:o=>{const c=o.currentTarget;a(Math.round(c.scrollLeft/Math.max(1,c.clientWidth)))},children:t.map(o=>s.jsxs("a",{className:"top-banner3__slide",href:e(o.s),children:[s.jsx("span",{className:"top-banner3__img","aria-hidden":!0,children:s.jsx(W,{m:o})}),s.jsxs("span",{className:"top-banner3__cap",children:[s.jsx(O,{m:o}),s.jsx("b",{className:"top-banner3__why",children:o.hook}),s.jsxs("span",{className:"top-banner3__teams",children:[s.jsx(z,{x:o.teams[0],plain:!0}),s.jsx("small",{children:N("schedule:topBanner.vs")}),s.jsx(z,{x:o.teams[1],plain:!0})]}),s.jsx("span",{className:"top-banner3__when num"+(o.live?" is-live":""),children:o.when})]})]},o.id))}),t.length>1&&s.jsx("div",{className:"top-banner3__bars","aria-hidden":!0,children:t.map((o,c)=>s.jsx("i",{className:c===n?"is-on":""},o.id))})]})}function O({m:t}){return s.jsxs("span",{className:"top-banner5__game",children:[s.jsx(P,{game:t.game,size:14}),U[t.game]]})}function W({m:t}){return s.jsxs("span",{className:"top-banner5__frame",children:[s.jsx("span",{className:"top-banner5__pic"+(t.pic.flip?" is-flip":""),style:{backgroundImage:`url(${t.pic.src})`}}),t.teams.map((e,n)=>{const a=E().team(e.id),o=e.logo??(a?.logo?E().url(a.logo):null);return o&&s.jsx("span",{className:"top-banner5__cloth top-banner5__cloth--"+(n?"r":"l"),children:s.jsx("img",{src:o,alt:""})},n)})]})}function z({x:t,plain:e}){const n=E().team(t.id);return s.jsx(J,{kind:"team",id:t.id,size:"s",label:n?.mid??n?.name??t.name,plain:e||!n,pic:!n&&t.logo?s.jsx("img",{className:"entity-tag__logo",src:t.logo,alt:""}):void 0})}export{Pe as T};
