import{r as h,j as s}from"./iframe-BX3W1Ymh.js";import{c as Ne,s as be}from"./storyArgs-Dip-X86f.js";import{H as Se}from"./HeroIcon-B1UU-bNi.js";import{K as Me}from"./Kda-B4J8ftNI.js";import{E as he}from"./EntityTag-Dkxw51u7.js";import{a as we}from"./format-COz5OLWE.js";import{m as Te,M as Z}from"./gold-DrdEabhN.js";import{E as Ee}from"./lanes-DYuKr0MP.js";import{t as Le,n as fe}from"./refs-9y9HE21F.js";import{t as Ae,s as Ce,F as Ie,f as Oe,L as qe,k as ve}from"./teams-aLOsNsP7.js";import{P as ze,b as Re,l as Pe,a as De,u as Fe}from"./marks-BIyqsRQA.js";import{u as Ke}from"./clock-DlvXExRC.js";import{m as C}from"./source-C3ftIie2.js";import{u as J,F as Q}from"./Flash-nCJjBM_T.js";import{u as He}from"./Razbor-DDPHls-s.js";import{t as n,l as Ve}from"./index-CHGIE7bb.js";import{a as $e}from"./Icon-B0Zp2oE9.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./Position-vVanCGRg.js";import"./Avatar-7MVWDeaq.js";import"./TeamLogo-OQS7GyTk.js";import"./SidePanel-DTvA0qcJ.js";function _e({text:t,value:d,className:f}){const u=h.useRef(null),o=h.useRef(null),[j,i]=h.useState(!1);return h.useLayoutEffect(()=>{const c=o.current;if(o.current={t,v:d},c&&c.t!==t&&!j){o.current=c,i(!0);return}if(!c||c.t===t||!u.current||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=[...t],y=[...c.t],G=d>=c.v;[...u.current.children].forEach((E,m)=>{const N=m-(r.length-y.length);y[N]!==r[m]&&/\d/.test(r[m])&&E.firstChild.animate([{transform:`translateY(${G?100:-100}%)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})})},[t,d,j]),j?s.jsx("span",{ref:u,className:f,children:[...t].map((c,r)=>s.jsx("span",{className:"map-teams__od",children:s.jsx("span",{children:c})},r))}):s.jsx("span",{ref:u,className:f,children:t})}_e.__docgenInfo={description:"Цифры барабаном: меняются только разряды, каждый своим барабаном (лаба w-bottom-2/_wb2.js, WB2_ANIM = 'odo'). Разряды сравниваются с конца.",methods:[],displayName:"Odometer",props:{text:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"number"},description:"число — для направления (больше — снизу вверх)"},className:{required:!1,tsType:{name:"string"},description:""}}};const Be=()=>s.jsx($e,{name:"skull",size:18,className:"map-teams__skull"});function B({state:t,moment:d=null,now:f,map:u,case:o="none",heroes:j}){const i=o==="nodata"?t==="live12"?"live12":"live":t,c=Te(i,u),r=c.map,y=c.map!==Z[i].map,G=Ke(i,f??(o==="nodata"?Z[i].t:null)),E=y?c.t:G,m=i==="pre0"||i==="draft"||i==="pre",N=i==="pre0"||i==="draft",U=c.done,_=(i==="live"||i==="live12")&&!y&&o!=="nodata",v=!m&&d!=null&&d<E?d:null,b=v??E,[ee,ke]=h.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);h.useEffect(()=>{const e=matchMedia("(max-width: 799px)"),a=()=>ke(e.matches);return e.addEventListener("change",a),()=>e.removeEventListener("change",a)},[]);const ae=e=>e?"radiant":"dire",se=e=>m&&C()?r.players.filter(a=>ae(a.radiant)===e).sort((a,p)=>a.pos-p.pos).map(a=>({key:a.steam,hero:null,pos:a.pos,nick:fe(a.steam,null),title:n("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):m?Ee[e].map(a=>({key:a.nick,hero:j??i==="pre"?a.hero:null,pos:a.pos,nick:a.nick,title:n("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):r.players.filter(a=>ae(a.radiant)===e).sort((a,p)=>a.pos-p.pos).map(a=>({key:a.steam,hero:a.hero,pos:a.pos,nick:fe(a.steam,a.hero),kda:v==null&&C()?.kda?.[a.steam]||ve(r,a.steam,b,U&&v==null),lane:qe[e][a.pos],slot:!1})),L=m?{radiant:0,dire:0}:Ae(r,b),W=Math.abs(L.radiant-L.dire),te=W<50?null:L.radiant>L.dire?"radiant":"dire",S=m?{radiant:0,dire:0}:Ce(r,b),re=e=>U&&v!=null&&e.kda?{...e,kda:{...e.kda,a:ve(r,e.key,r.duration,!0).a}}:e,xe=e=>{const a=r.players.find(l=>l.hero===e),p=a&&C()?.kda?.[a.steam];return p?p.respawn:null},ne=e=>m||U&&v==null?0:(v==null?xe(e):null)??De(r.deaths,e,b),je=(e,a,p)=>_&&v==null&&typeof e=="number"&&!ne(e)&&Fe(b,p)===a,X=te?"+"+we(W):"",[ye,oe]=h.useState(null),me=J(X,_&&!!X,!1),le={radiant:J(S.radiant,_),dire:J(S.dire,_)},Y=He(),A=Y?.stack[0],ie=e=>a=>{!Y||m||(a.preventDefault(),a.stopPropagation(),Y.open(e))},ce=e=>{const a=e==="radiant"?r.radiant:r.dire,p=Le(a),l=Ie[a]??"";return s.jsx("span",{className:`map-teams__tm map-teams__tm--${e}`+(m?"":" rz-tap"),title:m?p.name:n("match:marks.openRazbor",{name:p.name}),onClickCapture:ie({kind:"team",id:a}),children:s.jsxs("span",{className:"map-teams__tn",children:[s.jsx("span",{className:"map-teams__tl",children:s.jsx(he,{kind:"team",id:C()?.teams[a]?.id||a,label:p.name})}),s.jsxs("small",{children:[s.jsx("span",{className:"map-teams__side"+(N?" is-wait":""),children:N?n("match:teams.preDraft"):e==="radiant"?"Radiant":"Dire"}),l&&s.jsx("span",{className:"map-teams__form",title:Oe(l),children:[...l].map((k,M)=>s.jsx("i",{className:k==="w"?"is-w":"is-l"},M))})]})]})})},pe=(e,a,p)=>{const l=!e.slot&&typeof e.hero=="number"&&ne(e.hero)||void 0,k=e.pos?ze[a][e.pos]:null,M=e.slot?Re(e.nick):null;return s.jsxs("div",{onMouseEnter:e.slot?void 0:()=>oe(e.key),onMouseLeave:e.slot?void 0:()=>oe(null),className:"map-teams__player"+(l!=null?" is-dead":"")+(e.slot?"":" rz-tap")+(A?.kind==="player"&&A.id===e.key?" is-picked":""),title:e.title,onClickCapture:e.slot?void 0:ie({kind:"player",id:e.key}),children:[l!=null&&_&&s.jsx(Q,{tone:"down"}),s.jsxs("span",{className:"map-teams__icon"+(k?" is-"+k:"")+(l!=null?" is-resp":""),title:l!=null?n("match:marks.respawnTip",{s:l}):k?n(`match:marks.check.${k}`):void 0,children:[s.jsx(Se,{hero:e.hero,look:"icon",pos:l??e.pos,size:ee?24:34,title:e.slot?"":void 0,posNum:!0,posSize:ee?"sm":"md",posTone:l!=null?"bad":k??void 0,dead:l!=null}),l!=null&&s.jsx(Be,{}),je(e.hero,p,a)&&s.jsx("b",{className:"map-teams__ult",title:n("match:marks.ultReady"),children:n("match:marks.ultShort")})]}),s.jsxs("span",{className:"map-teams__hx map-teams__hx",children:[e.slot?s.jsx("span",{className:"map-teams__n",children:e.nick}):s.jsx(he,{kind:"player",id:e.nick,size:"s",noPic:!0,active:ye===e.key||A?.kind==="player"&&A.id===e.key}),M?s.jsxs("span",{className:"map-teams__rt num",children:[s.jsx("span",{title:n("match:marks.mmr"),children:M.mmr.toLocaleString(Ve())}),s.jsxs("span",{title:n("match:marks.valveRank"),children:["#",M.valve]})]}):s.jsx(Me,{mono:!0,className:"map-teams__k",...e.kda??{}}),e.lane&&s.jsxs("span",{className:"map-teams__lane num",style:{color:Pe(e.lane.pct)},title:n("match:marks.laneTip"),children:[n(`match:marks.lane.${e.lane.line}`)," ",e.lane.pct,"%"]})]})]},e.key)},g="radiant",x="dire",de=e=>s.jsxs("b",{className:"map-teams__num map-teams__num num"+(S[e]>S[e===g?x:g]?" is-more":""),children:[_&&le[e]>0&&s.jsx(Q,{tone:"up"},le[e]),m?"—":S[e]]},"k"+e),ue=e=>{const a=te===e;return s.jsxs("b",{className:"map-teams__advantage map-teams__advantage--"+e+" num"+(a?" is-lead":""),children:[a&&_&&me>0&&s.jsx(Q,{tone:"gold"},me),s.jsx("span",{className:"map-teams__avatar",children:m?"—":a?s.jsx(_e,{text:X,value:W}):""})]},"a"+e)};return o!=="none"&&o!=="nodata"?null:s.jsxs("div",{className:["map-teams map-teams map-teams no-ava",v!=null&&"is-at",N&&"is-nodata"].filter(Boolean).join(" "),children:[s.jsxs("div",{className:"map-teams__header map-teams__header",children:[s.jsx("div",{className:"map-teams__team map-teams__team--radiant",children:ce(g)}),s.jsx("div",{className:"map-teams__team map-teams__team--dire",children:ce(x)})]}),s.jsxs("div",{className:"map-teams__cols",children:[s.jsx("span",{className:"map-teams__label map-teams__label--hr"}),s.jsx("span",{className:"map-teams__label",children:n("match:marks.gold")}),s.jsx("span",{className:"map-teams__label",children:n("match:marks.kills")}),s.jsx("span",{className:"map-teams__label",children:n("match:marks.kills")}),s.jsx("span",{className:"map-teams__label",children:n("match:marks.gold")})]}),s.jsxs("div",{className:"map-teams__row",children:[se(g).map(re).map((e,a)=>pe(e,g,a)),ue(g),de(g),de(x),ue(x),se(x).map(re).map((e,a)=>pe(e,x,a)).reverse()]})]})}B.__docgenInfo={description:"",methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет",defaultValue:{value:"'none'",computed:!1}},heroes:{required:!1,tsType:{name:"boolean"},description:"До игры: героев у игроков видно (09.12, драфт движка v2: драфт готов — герои встают в строку). Не задано — только в «Пиках готовы»"}}};const Ge=t=>s.jsx("div",{style:{width:1016,padding:"var(--space-24) 0 0",margin:"var(--space-24)",background:"var(--c-page)"},children:s.jsx(t,{})}),_a={title:"Движок/Матч/Карта/Команды/MapTeams v4",component:B,decorators:[Ge],parameters:{layout:"fullscreen"},argTypes:{state:be(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:Ne}},I={name:"До матча",args:{state:"pre0"}},O={args:{state:"draft"}},q={name:"Пики готовы",args:{state:"pre"}},z={name:"Первые 12′",args:{state:"live12"}},R={args:{state:"live"}},P={args:{state:"post"}};function ge(t){const d=Z[t.state].t,[f,u]=h.useState(t.moment??null);return s.jsxs("div",{children:[s.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:d,value:f??d,onChange:o=>u(+o.target.value>=d?null:+o.target.value),style:{width:"100%",marginBottom:"var(--space-24)"}}),s.jsx(B,{...t,moment:f})]})}const D={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:t=>s.jsx(ge,{...t})};function Ue(t){const[d,f]=h.useState(1500);return h.useEffect(()=>{const u=setInterval(()=>f(o=>o>=1920?1500:o+2),100);return()=>clearInterval(u)},[]),s.jsx(B,{...t,moment:d})}const F={name:"Вспышки — время идёт",args:{state:"live",now:2010},render:t=>s.jsx(Ue,{...t})},K={name:"Момент наведения · после",args:{state:"post",moment:1500},render:t=>s.jsx(ge,{...t})},w={name:"Live · Map 1",args:{state:"live",map:1}},H={name:"Live · Map 2",args:{state:"live",map:2}},V={name:"После · Map 1",args:{state:"post",map:1}},T={name:"Нет данных",args:{state:"live",case:"nodata"}},$={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...O.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...q.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...P.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...D.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Вспышки — время идёт',
  args: {
    state: 'live',
    now: 2010
  },
  render: a => <Ход {...a} />
}`,...F.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...K.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...w.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...w.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...H.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...V.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...T.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...T.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...$.parameters?.docs?.source}}};const ga=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","Вспышки","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{R as Live,w as LiveMap1,H as LiveMap2,ga as __namedExportsOrder,_a as default,F as Вспышки,I as ДоМатча,O as Драфт,D as Момент,K as МоментПосле,T as НетДанных,$ as НетДанных12,z as Первые12,q as ПикиГотовы,P as После,V as ПослеMap1};
