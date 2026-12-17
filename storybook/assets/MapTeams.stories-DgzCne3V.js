import{r as j,j as e}from"./iframe-BX3W1Ymh.js";import{c as re,s as te}from"./storyArgs-Dip-X86f.js";import{i as ne}from"./db-Dse3CVJf.js";import{T as oe}from"./TeamLogo-OQS7GyTk.js";import{H as me}from"./HeroIcon-B1UU-bNi.js";import{K as ie}from"./Kda-B4J8ftNI.js";import{L as ce}from"./LaneTag-y8N5CA8J.js";import{m as le,a as U}from"./format-COz5OLWE.js";import{m as pe,M as R}from"./gold-DrdEabhN.js";import{E as de}from"./lanes-DYuKr0MP.js";import{t as ue,n as ge}from"./refs-9y9HE21F.js";import{t as fe,s as he,F as ve,f as _e,L as je,k as W}from"./teams-aLOsNsP7.js";import{u as xe}from"./clock-DlvXExRC.js";import{t as X}from"./index-CHGIE7bb.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-7MVWDeaq.js";import"./Icon-B0Zp2oE9.js";import"./Position-vVanCGRg.js";import"./source-C3ftIie2.js";function K({text:r,value:i,className:d}){const l=j.useRef(null),o=j.useRef(null),[n,u]=j.useState(!1);return j.useLayoutEffect(()=>{const t=o.current;if(o.current={t:r,v:i},t&&t.t!==r&&!n){o.current=t,u(!0);return}if(!t||t.t===r||!l.current||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const p=[...r],x=[...t.t],b=i>=t.v;[...l.current.children].forEach((g,m)=>{const N=m-(p.length-x.length);x[N]!==p[m]&&/\d/.test(p[m])&&g.firstChild.animate([{transform:`translateY(${b?100:-100}%)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})})},[r,i,n]),n?e.jsx("span",{ref:l,className:d,children:[...r].map((t,p)=>e.jsx("span",{className:"map-teams__od",children:e.jsx("span",{children:t})},p))}):e.jsx("span",{ref:l,className:d,children:r})}K.__docgenInfo={description:"Цифры барабаном: меняются только разряды, каждый своим барабаном (лаба w-bottom-2/_wb2.js, WB2_ANIM = 'odo'). Разряды сравниваются с конца.",methods:[],displayName:"Odometer",props:{text:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"number"},description:"число — для направления (больше — снизу вверх)"},className:{required:!1,tsType:{name:"string"},description:""}}};const be=()=>ne("w-bottom-2/gold.png");function $({state:r,moment:i=null,now:d,map:l,case:o="none"}){const n=o==="nodata"?r==="live12"?"live12":"live":r,u=pe(n,l),t=u.map,p=u.map!==R[n].map,x=xe(n,d??(o==="nodata"?R[n].t:null)),b=p?u.t:x,g=n==="pre0"||n==="draft"||n==="pre",m=n==="pre0"||n==="draft",N=u.done,k=(n==="live"||n==="live12")&&!p&&o!=="nodata";if(o!=="none"&&o!=="nodata")return null;const c=!g&&i!=null&&i<b?i:null,D=c??b,J=s=>s?"radiant":"dire",Q=s=>g?de[s].map(a=>({key:a.nick,hero:n==="pre"?a.hero:null,look:"icon",pos:null,nick:a.nick,title:X("match:teams.heroUnknown"),kda:m?null:{k:0,d:0,a:null},lane:null,slot:!0})):t.players.filter(a=>J(a.radiant)===s).sort((a,f)=>a.pos-f.pos).map(a=>{const f=ge(a.steam,a.hero);return{key:a.steam,hero:a.hero,look:"icon",pos:a.pos,nick:f,kda:W(t,a.steam,D,N&&c==null),lane:je[s][a.pos],slot:!1,title:void 0}}),h=g?{radiant:0,dire:0}:fe(t,D),w=Math.abs(h.radiant-h.dire),y=w<50?null:h.radiant>h.dire?"radiant":"dire",B=g?{radiant:0,dire:0}:he(t,D),Z=s=>N&&c!=null&&s.kda?{...s,kda:{...s.kda,a:W(t,s.key,t.duration,!0).a}}:s,P=s=>{const a=s==="radiant"?t.radiant:t.dire,f=ue(a),F=ve[a]??"";return e.jsxs("span",{className:`map-teams__tm map-teams__tm--${s}`,title:f.name,children:[e.jsx("span",{className:"map-teams__lg",children:e.jsx(oe,{team:a,size:28})}),e.jsxs("span",{className:"map-teams__tn",children:[e.jsx("b",{children:f.name}),e.jsxs("small",{children:[e.jsx("span",{className:"map-teams__side"+(m?" is-wait":""),children:m?X("match:teams.preDraft"):s==="radiant"?"Radiant":"Dire"}),F&&e.jsx("span",{className:"map-teams__form",title:_e(F),children:[...F].map((ae,se)=>e.jsx("i",{className:ae==="w"?"is-w":"is-l"},se))})]})]})]})},z=s=>{const a=h[s];return e.jsx("div",{className:`map-teams__g map-teams__g--${s}`+(y===s?" is-lead":""),children:e.jsxs("span",{className:"map-teams__nv num",children:[e.jsx("img",{className:"map-teams__coin",src:be(),alt:""}),m?e.jsx("span",{className:"map-teams__nt",children:"—"}):e.jsx(K,{className:"map-teams__nt",text:U(a),value:a})]})})},G=s=>e.jsx("div",{className:`map-teams__hs map-teams__hs--${s}`,children:Q(s).map(Z).map(a=>e.jsxs("div",{className:"map-teams__h"+(a.slot?" is-slot":""),title:a.title,children:[e.jsx(me,{hero:a.hero,look:a.look,pos:a.pos,title:a.slot?"":void 0,radius:a.slot&&a.look==="portrait"?0:void 0}),e.jsx("span",{className:"map-teams__n",children:a.nick}),e.jsx(ie,{className:"map-teams__k",...a.kda??{}}),e.jsx(ce,{className:"map-teams__ln",lane:a.lane})]},a.key))}),H=c!=null?le(c):k?"LIVE":m?"—":"",ee=["map-teams",c!=null&&"is-at",m&&"is-nodata",k&&c==null&&"is-live"].filter(Boolean).join(" ");return e.jsxs("div",{className:ee,children:[P("radiant"),z("radiant"),G("radiant"),e.jsx("div",{className:"map-teams__sc num",children:m?e.jsxs(e.Fragment,{children:[e.jsx("b",{children:"—"}),e.jsx("i",{children:":"}),e.jsx("b",{children:"—"})]}):e.jsxs(e.Fragment,{children:[e.jsx("b",{children:B.radiant}),e.jsx("i",{children:":"}),e.jsx("b",{children:B.dire})]})}),G("dire"),P("dire"),z("dire"),e.jsx("div",{className:"map-teams__cd"+(y?" is-"+y:""),children:e.jsx("b",{className:"num",children:m?"—":e.jsx(K,{text:(y?"+":"")+U(w<50?0:w),value:w})})}),e.jsx("small",{className:"map-teams__at num"+(H?" is-on":"")+(k&&c==null?" is-live":""),children:k&&c==null?e.jsxs(e.Fragment,{children:[e.jsx("i",{}),"LIVE"]}):H})]})}$.__docgenInfo={description:`Нижний блок вкладки карты: две команды (лого, имя, сторона, форма), золото команд, перевес, счёт, «LIVE», пятёрки игроков.
 Наведение на график (moment) — строка застывает на этом моменте: золото, перевес, K/D/A и счёт — на момент, мягкая подложка, тише герои и ники, вместо «LIVE» — время.
 Лаба: gs-match-2/_dr3.js (пятёрки) + w-bottom/_wb.js (шапки) + w-bottom-2/_wb2.js (табло, момент) + w-lane/_wl.js (до матча).`,methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6, как в лабе). Контейнер может передать ту же секунду, что у графика"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как value вкладки шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай (лаба ?case=…): nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — вкладки карты нет, блока нет",defaultValue:{value:"'none'",computed:!1}}}};const Ne=r=>e.jsx("div",{style:{width:1016,padding:"24px 0 0",margin:24,background:"var(--w-bg)"},children:e.jsx(r,{})}),Be={title:"Сайт/Матч/Карта/Команды/MapTeams v2",component:$,decorators:[Ne],parameters:{layout:"fullscreen"},argTypes:{state:te(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:re}},M={name:"До матча",args:{state:"pre0"}},L={args:{state:"draft"}},T={name:"Пики готовы",args:{state:"pre"}},S={name:"Первые 12′",args:{state:"live12"}},E={args:{state:"live"}},A={args:{state:"post"}};function Y(r){const i=R[r.state].t,[d,l]=j.useState(r.moment??null);return e.jsxs("div",{children:[e.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:i,value:d??i,onChange:o=>l(+o.target.value>=i?null:+o.target.value),style:{width:"100%",marginBottom:24}}),e.jsx($,{...r,moment:d})]})}const I={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:r=>e.jsx(Y,{...r})},O={name:"Момент наведения · после",args:{state:"post",moment:1500},render:r=>e.jsx(Y,{...r})},v={name:"Live · Map 1",args:{state:"live",map:1}},q={name:"Live · Map 2",args:{state:"live",map:2}},V={name:"После · Map 1",args:{state:"post",map:1}},_={name:"Нет данных",args:{state:"live",case:"nodata"}},C={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...M.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...L.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...T.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...S.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...E.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...A.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...O.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...v.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...v.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...q.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...V.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,..._.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,..._.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...C.parameters?.docs?.source}}};const Pe=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{E as Live,v as LiveMap1,q as LiveMap2,Pe as __namedExportsOrder,Be as default,M as ДоМатча,L as Драфт,I as Момент,O as МоментПосле,_ as НетДанных,C as НетДанных12,S as Первые12,T as ПикиГотовы,A as После,V as ПослеMap1};
