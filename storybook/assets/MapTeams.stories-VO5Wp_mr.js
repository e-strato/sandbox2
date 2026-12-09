import{r as p,j as a}from"./iframe-C-nnSbuy.js";import{c as fe,s as ve}from"./storyArgs-Dip-X86f.js";import{H as ge}from"./HeroIcon-D4mp802d.js";import{K as ke}from"./Kda-Cgr6D93B.js";import{E as oe}from"./EntityTag-B__nVEy2.js";import{a as xe}from"./format-CX8-8sml.js";import{m as je,M as U}from"./gold-D4G8jPts.js";import{E as ye}from"./lanes-DYuKr0MP.js";import{t as be,n as Ne}from"./refs-jDo2IhOK.js";import{t as Me,s as Se,F as we,f as Te,L as Ee,k as me}from"./teams-D0w2PFxa.js";import{P as Le,b as Oe,l as Ae,a as Ce,u as ze}from"./marks-BIyqsRQA.js";import{u as Pe}from"./clock-CMvSqDjz.js";import{u as Re}from"./Razbor-A0zidrKO.js";import{t as o,l as qe}from"./index-1yvvs2yv.js";import{a as Ie}from"./Icon-CIoNk9R2.js";function le({text:t,value:c,className:h}){const u=p.useRef(null),m=p.useRef(null),[n,k]=p.useState(!1);return p.useLayoutEffect(()=>{const r=m.current;if(m.current={t,v:c},r&&r.t!==t&&!n){m.current=r,k(!0);return}if(!r||r.t===t||!u.current||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const _=[...t],I=[...r.t],D=c>=r.v;[...u.current.children].forEach((l,f)=>{const N=f-(_.length-I.length);I[N]!==_[f]&&/\d/.test(_[f])&&l.firstChild.animate([{transform:`translateY(${D?100:-100}%)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})})},[t,c,n]),n?a.jsx("span",{ref:u,className:h,children:[...t].map((r,_)=>a.jsx("span",{className:"map-teams__od",children:a.jsx("span",{children:r})},_))}):a.jsx("span",{ref:u,className:h,children:t})}le.__docgenInfo={description:"Цифры барабаном: меняются только разряды, каждый своим барабаном (лаба w-bottom-2/_wb2.js, WB2_ANIM = 'odo'). Разряды сравниваются с конца.",methods:[],displayName:"Odometer",props:{text:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"number"},description:"число — для направления (больше — снизу вверх)"},className:{required:!1,tsType:{name:"string"},description:""}}};const De=()=>a.jsx(Ie,{name:"skull",size:18,className:"map-teams__skull"});function W({state:t,moment:c=null,now:h,map:u,case:m="none"}){const n=m==="nodata"?t==="live12"?"live12":"live":t,k=je(n,u),r=k.map,_=k.map!==U[n].map,I=Pe(n,h??(m==="nodata"?U[n].t:null)),D=_?k.t:I,l=n==="pre0"||n==="draft"||n==="pre",f=n==="pre0"||n==="draft",N=k.done,K=(n==="live"||n==="live12")&&!_&&m!=="nodata",x=!l&&c!=null&&c<D?c:null,M=x??D,[X,ce]=p.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);p.useEffect(()=>{const e=matchMedia("(max-width: 799px)"),s=()=>ce(e.matches);return e.addEventListener("change",s),()=>e.removeEventListener("change",s)},[]);const pe=e=>e?"radiant":"dire",Y=e=>l?ye[e].map(s=>({key:s.nick,hero:n==="pre"?s.hero:null,pos:s.pos,nick:s.nick,title:o("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):r.players.filter(s=>pe(s.radiant)===e).sort((s,d)=>s.pos-d.pos).map(s=>({key:s.steam,hero:s.hero,pos:s.pos,nick:Ne(s.steam,s.hero),kda:me(r,s.steam,M,N&&x==null),lane:Ee[e][s.pos],slot:!1})),H=l?{radiant:0,dire:0}:Me(r,M),$=Math.abs(H.radiant-H.dire),J=$<50?null:H.radiant>H.dire?"radiant":"dire",B=l?{radiant:0,dire:0}:Se(r,M),Q=e=>N&&x!=null&&e.kda?{...e,kda:{...e.kda,a:me(r,e.key,r.duration,!0).a}}:e,Z=e=>l||N&&x==null?0:Ce(r.deaths,e,M),de=(e,s,d)=>K&&x==null&&typeof e=="number"&&!Z(e)&&ze(M,d)===s,F=J?"+"+xe($):"",[ue,_e]=p.useState(0),[he,ee]=p.useState(null);p.useEffect(()=>{K&&F&&_e(e=>e+1)},[F,K]);const G=Re(),V=G?.stack[0],ae=e=>s=>{!G||l||(s.preventDefault(),s.stopPropagation(),G.open(e))},se=e=>{const s=e==="radiant"?r.radiant:r.dire,d=be(s),i=we[s]??"";return a.jsx("span",{className:`map-teams__tm map-teams__tm--${e}`+(l?"":" rz-tap"),title:l?d.name:o("match:marks.openRazbor",{name:d.name}),onClickCapture:ae({kind:"team",id:s}),children:a.jsxs("span",{className:"map-teams__tn",children:[a.jsx("span",{className:"map-teams__tl",children:a.jsx(oe,{kind:"team",id:s,label:d.name})}),a.jsxs("small",{children:[a.jsx("span",{className:"map-teams__side"+(f?" is-wait":""),children:f?o("match:teams.preDraft"):e==="radiant"?"Radiant":"Dire"}),i&&a.jsx("span",{className:"map-teams__form",title:Te(i),children:[...i].map((g,S)=>a.jsx("i",{className:g==="w"?"is-w":"is-l"},S))})]})]})})},te=(e,s,d)=>{const i=!e.slot&&typeof e.hero=="number"&&Z(e.hero)||void 0,g=e.pos?Le[s][e.pos]:null,S=e.slot?Oe(e.nick):null;return a.jsxs("div",{onMouseEnter:e.slot?void 0:()=>ee(e.key),onMouseLeave:e.slot?void 0:()=>ee(null),className:"map-teams__player"+(i!=null?" is-dead":"")+(e.slot?"":" rz-tap")+(V?.kind==="player"&&V.id===e.key?" is-picked":""),title:e.title,onClickCapture:e.slot?void 0:ae({kind:"player",id:e.key}),children:[a.jsxs("span",{className:"map-teams__icon"+(g?" is-"+g:"")+(i!=null?" is-resp":""),title:i!=null?o("match:marks.respawnTip",{s:i}):g?o(`match:marks.check.${g}`):void 0,children:[a.jsx(ge,{hero:e.hero,look:"icon",pos:i??e.pos,size:X?24:34,title:e.slot?"":void 0,posNum:!0,posSize:X?"sm":"md",posTone:i!=null?"bad":g??void 0,dead:i!=null}),i!=null&&a.jsx(De,{}),de(e.hero,d,s)&&a.jsx("b",{className:"map-teams__ult",title:o("match:marks.ultReady"),children:"U"})]}),a.jsxs("span",{className:"map-teams__hx map-teams__hx",children:[e.slot?a.jsx("span",{className:"map-teams__n",children:e.nick}):a.jsx(oe,{kind:"player",id:e.nick,size:"s",noPic:!0,active:he===e.key||V?.kind==="player"&&V.id===e.key}),S?a.jsxs("span",{className:"map-teams__rt num",children:[a.jsx("span",{title:o("match:marks.mmr"),children:S.mmr.toLocaleString(qe())}),a.jsxs("span",{title:o("match:marks.valveRank"),children:["#",S.valve]})]}):a.jsx(ke,{mono:!0,className:"map-teams__k",...e.kda??{}}),e.lane&&a.jsxs("span",{className:"map-teams__lane num",style:{color:Ae(e.lane.pct)},title:o("match:marks.laneTip"),children:[o(`match:marks.lane.${e.lane.line}`)," ",e.lane.pct,"%"]})]})]},e.key)},v="radiant",j="dire",re=e=>a.jsx("b",{className:"map-teams__num map-teams__num num"+(B[e]>B[e===v?j:v]?" is-more":""),children:l?"—":B[e]},"k"+e),ne=e=>{const s=J===e;return a.jsxs("b",{className:"map-teams__advantage map-teams__advantage--"+e+" num"+(s?" is-lead":""),children:[s&&K&&a.jsx("i",{className:"map-teams__pulse"},ue),a.jsx("span",{className:"map-teams__avatar",children:l?"—":s?a.jsx(le,{text:F,value:$}):""})]},"a"+e)};return m!=="none"&&m!=="nodata"?null:a.jsxs("div",{className:["map-teams map-teams map-teams no-ava",x!=null&&"is-at",f&&"is-nodata"].filter(Boolean).join(" "),children:[a.jsxs("div",{className:"map-teams__header map-teams__header",children:[a.jsx("div",{className:"map-teams__team map-teams__team--radiant",children:se(v)}),a.jsx("div",{className:"map-teams__team map-teams__team--dire",children:se(j)})]}),a.jsxs("div",{className:"map-teams__cols",children:[a.jsx("span",{className:"map-teams__label map-teams__label--hr"}),a.jsx("span",{className:"map-teams__label",children:o("match:marks.gold")}),a.jsx("span",{className:"map-teams__label",children:o("match:marks.kills")}),a.jsx("span",{className:"map-teams__label",children:o("match:marks.kills")}),a.jsx("span",{className:"map-teams__label",children:o("match:marks.gold")})]}),a.jsxs("div",{className:"map-teams__row",children:[Y(v).map(Q).map((e,s)=>te(e,v,s)),ne(v),re(v),re(j),ne(j),Y(j).map(Q).map((e,s)=>te(e,j,s)).reverse()]})]})}W.__docgenInfo={description:"",methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет",defaultValue:{value:"'none'",computed:!1}}}};const Ke=t=>a.jsx("div",{style:{width:1016,padding:"24px 0 0",margin:24,background:"var(--w-bg)"},children:a.jsx(t,{})}),He={title:"Движок/Матч/Карта/Команды/MapTeams v2",tags:["deprecated"],component:W,decorators:[Ke],parameters:{layout:"fullscreen"},argTypes:{state:ve(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:fe}},w={name:"До матча",args:{state:"pre0"}},T={args:{state:"draft"}},E={name:"Пики готовы",args:{state:"pre"}},L={name:"Первые 12′",args:{state:"live12"}},O={args:{state:"live"}},A={args:{state:"post"}};function ie(t){const c=U[t.state].t,[h,u]=p.useState(t.moment??null);return a.jsxs("div",{children:[a.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:c,value:h??c,onChange:m=>u(+m.target.value>=c?null:+m.target.value),style:{width:"100%",marginBottom:24}}),a.jsx(W,{...t,moment:h})]})}const C={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:t=>a.jsx(ie,{...t})},z={name:"Момент наведения · после",args:{state:"post",moment:1500},render:t=>a.jsx(ie,{...t})},y={name:"Live · Map 1",args:{state:"live",map:1}},P={name:"Live · Map 2",args:{state:"live",map:2}},R={name:"После · Map 1",args:{state:"post",map:1}},b={name:"Нет данных",args:{state:"live",case:"nodata"}},q={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...w.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...T.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...E.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...O.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...A.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...C.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...z.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...y.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...y.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...P.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...R.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...b.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...b.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...q.parameters?.docs?.source}}};const Ve=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"],ra=Object.freeze(Object.defineProperty({__proto__:null,Live:O,LiveMap1:y,LiveMap2:P,__namedExportsOrder:Ve,default:He,ДоМатча:w,Драфт:T,Момент:C,МоментПосле:z,НетДанных:b,НетДанных12:q,Первые12:L,ПикиГотовы:E,После:A,ПослеMap1:R},Symbol.toStringTag,{value:"Module"}));export{ra as _};
