import{r as u,j as a}from"./iframe-BX3W1Ymh.js";import{c as xe,s as je}from"./storyArgs-Dip-X86f.js";import{H as ye}from"./HeroIcon-B1UU-bNi.js";import{K as Ne}from"./Kda-B4J8ftNI.js";import{E as de}from"./EntityTag-Dkxw51u7.js";import{a as be}from"./format-COz5OLWE.js";import{m as Me,M as Q}from"./gold-DrdEabhN.js";import{E as Se}from"./lanes-DYuKr0MP.js";import{t as we,n as Te}from"./refs-9y9HE21F.js";import{t as Ee,s as Le,F as Ae,f as Ce,L as Ie,k as ue}from"./teams-aLOsNsP7.js";import{P as Oe,b as qe,l as ze,a as Re,u as Pe}from"./marks-BIyqsRQA.js";import{u as De}from"./clock-DlvXExRC.js";import{u as Y,F as J}from"./Flash-nCJjBM_T.js";import{u as Fe}from"./Razbor-DDPHls-s.js";import{t as i,l as Ke}from"./index-CHGIE7bb.js";import{a as He}from"./Icon-B0Zp2oE9.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./Position-vVanCGRg.js";import"./Avatar-7MVWDeaq.js";import"./source-C3ftIie2.js";import"./TeamLogo-OQS7GyTk.js";import"./SidePanel-DTvA0qcJ.js";function he({text:t,value:c,className:h}){const d=u.useRef(null),r=u.useRef(null),[j,o]=u.useState(!1);return u.useLayoutEffect(()=>{const m=r.current;if(r.current={t,v:c},m&&m.t!==t&&!j){r.current=m,o(!0);return}if(!m||m.t===t||!d.current||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const n=[...t],y=[...m.t],B=c>=m.v;[...d.current.children].forEach((E,l)=>{const N=l-(n.length-y.length);y[N]!==n[l]&&/\d/.test(n[l])&&E.firstChild.animate([{transform:`translateY(${B?100:-100}%)`},{transform:"none"}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})})},[t,c,j]),j?a.jsx("span",{ref:d,className:h,children:[...t].map((m,n)=>a.jsx("span",{className:"map-teams__od",children:a.jsx("span",{children:m})},n))}):a.jsx("span",{ref:d,className:h,children:t})}he.__docgenInfo={description:"Цифры барабаном: меняются только разряды, каждый своим барабаном (лаба w-bottom-2/_wb2.js, WB2_ANIM = 'odo'). Разряды сравниваются с конца.",methods:[],displayName:"Odometer",props:{text:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"number"},description:"число — для направления (больше — снизу вверх)"},className:{required:!1,tsType:{name:"string"},description:""}}};const Ve=()=>a.jsx(He,{name:"skull",size:18,className:"map-teams__skull"});function $({state:t,moment:c=null,now:h,map:d,case:r="none",heroes:j}){const o=r==="nodata"?t==="live12"?"live12":"live":t,m=Me(o,d),n=m.map,y=m.map!==Q[o].map,B=De(o,h??(r==="nodata"?Q[o].t:null)),E=y?m.t:B,l=o==="pre0"||o==="draft"||o==="pre",N=o==="pre0"||o==="draft",G=m.done,v=(o==="live"||o==="live12")&&!y&&r!=="nodata",k=!l&&c!=null&&c<E?c:null,b=k??E,[Z,ve]=u.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);u.useEffect(()=>{const e=matchMedia("(max-width: 799px)"),s=()=>ve(e.matches);return e.addEventListener("change",s),()=>e.removeEventListener("change",s)},[]);const _e=e=>e?"radiant":"dire",ee=e=>l?Se[e].map(s=>({key:s.nick,hero:j??o==="pre"?s.hero:null,pos:s.pos,nick:s.nick,title:i("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):n.players.filter(s=>_e(s.radiant)===e).sort((s,f)=>s.pos-f.pos).map(s=>({key:s.steam,hero:s.hero,pos:s.pos,nick:Te(s.steam,s.hero),kda:ue(n,s.steam,b,G&&k==null),lane:Ie[e][s.pos],slot:!1})),L=l?{radiant:0,dire:0}:Ee(n,b),U=Math.abs(L.radiant-L.dire),ae=U<50?null:L.radiant>L.dire?"radiant":"dire",M=l?{radiant:0,dire:0}:Le(n,b),se=e=>G&&k!=null&&e.kda?{...e,kda:{...e.kda,a:ue(n,e.key,n.duration,!0).a}}:e,te=e=>l||G&&k==null?0:Re(n.deaths,e,b),ge=(e,s,f)=>v&&k==null&&typeof e=="number"&&!te(e)&&Pe(b,f)===s,W=ae?"+"+be(U):"",[ke,re]=u.useState(null),ne=Y(W,v&&!!W,!1),oe={radiant:Y(M.radiant,v),dire:Y(M.dire,v)},X=Fe(),A=X?.stack[0],me=e=>s=>{!X||l||(s.preventDefault(),s.stopPropagation(),X.open(e))},le=e=>{const s=e==="radiant"?n.radiant:n.dire,f=we(s),p=Ae[s]??"";return a.jsx("span",{className:`map-teams__tm map-teams__tm--${e}`+(l?"":" rz-tap"),title:l?f.name:i("match:marks.openRazbor",{name:f.name}),onClickCapture:me({kind:"team",id:s}),children:a.jsxs("span",{className:"map-teams__tn",children:[a.jsx("span",{className:"map-teams__tl",children:a.jsx(de,{kind:"team",id:s,label:f.name})}),a.jsxs("small",{children:[a.jsx("span",{className:"map-teams__side"+(N?" is-wait":""),children:N?i("match:teams.preDraft"):e==="radiant"?"Radiant":"Dire"}),p&&a.jsx("span",{className:"map-teams__form",title:Ce(p),children:[...p].map((g,S)=>a.jsx("i",{className:g==="w"?"is-w":"is-l"},S))})]})]})})},ie=(e,s,f)=>{const p=!e.slot&&typeof e.hero=="number"&&te(e.hero)||void 0,g=e.pos?Oe[s][e.pos]:null,S=e.slot?qe(e.nick):null;return a.jsxs("div",{onMouseEnter:e.slot?void 0:()=>re(e.key),onMouseLeave:e.slot?void 0:()=>re(null),className:"map-teams__player"+(p!=null?" is-dead":"")+(e.slot?"":" rz-tap")+(A?.kind==="player"&&A.id===e.key?" is-picked":""),title:e.title,onClickCapture:e.slot?void 0:me({kind:"player",id:e.key}),children:[p!=null&&v&&a.jsx(J,{tone:"down"}),a.jsxs("span",{className:"map-teams__icon"+(g?" is-"+g:"")+(p!=null?" is-resp":""),title:p!=null?i("match:marks.respawnTip",{s:p}):g?i(`match:marks.check.${g}`):void 0,children:[a.jsx(ye,{hero:e.hero,look:"icon",pos:p??e.pos,size:Z?24:34,title:e.slot?"":void 0,posNum:!0,posSize:Z?"sm":"md",posTone:p!=null?"bad":g??void 0,dead:p!=null}),p!=null&&a.jsx(Ve,{}),ge(e.hero,f,s)&&a.jsx("b",{className:"map-teams__ult",title:i("match:marks.ultReady"),children:"U"})]}),a.jsxs("span",{className:"map-teams__hx map-teams__hx",children:[e.slot?a.jsx("span",{className:"map-teams__n",children:e.nick}):a.jsx(de,{kind:"player",id:e.nick,size:"s",noPic:!0,active:ke===e.key||A?.kind==="player"&&A.id===e.key}),S?a.jsxs("span",{className:"map-teams__rt num",children:[a.jsx("span",{title:i("match:marks.mmr"),children:S.mmr.toLocaleString(Ke())}),a.jsxs("span",{title:i("match:marks.valveRank"),children:["#",S.valve]})]}):a.jsx(Ne,{mono:!0,className:"map-teams__k",...e.kda??{}}),e.lane&&a.jsxs("span",{className:"map-teams__lane num",style:{color:ze(e.lane.pct)},title:i("match:marks.laneTip"),children:[i(`match:marks.lane.${e.lane.line}`)," ",e.lane.pct,"%"]})]})]},e.key)},_="radiant",x="dire",ce=e=>a.jsxs("b",{className:"map-teams__num map-teams__num num"+(M[e]>M[e===_?x:_]?" is-more":""),children:[v&&oe[e]>0&&a.jsx(J,{tone:"up"},oe[e]),l?"—":M[e]]},"k"+e),pe=e=>{const s=ae===e;return a.jsxs("b",{className:"map-teams__advantage map-teams__advantage--"+e+" num"+(s?" is-lead":""),children:[s&&v&&ne>0&&a.jsx(J,{tone:"gold"},ne),a.jsx("span",{className:"map-teams__avatar",children:l?"—":s?a.jsx(he,{text:W,value:U}):""})]},"a"+e)};return r!=="none"&&r!=="nodata"?null:a.jsxs("div",{className:["map-teams map-teams map-teams no-ava",k!=null&&"is-at",N&&"is-nodata"].filter(Boolean).join(" "),children:[a.jsxs("div",{className:"map-teams__header map-teams__header",children:[a.jsx("div",{className:"map-teams__team map-teams__team--radiant",children:le(_)}),a.jsx("div",{className:"map-teams__team map-teams__team--dire",children:le(x)})]}),a.jsxs("div",{className:"map-teams__cols",children:[a.jsx("span",{className:"map-teams__label map-teams__label--hr"}),a.jsx("span",{className:"map-teams__label",children:i("match:marks.gold")}),a.jsx("span",{className:"map-teams__label",children:i("match:marks.kills")}),a.jsx("span",{className:"map-teams__label",children:i("match:marks.kills")}),a.jsx("span",{className:"map-teams__label",children:i("match:marks.gold")})]}),a.jsxs("div",{className:"map-teams__row",children:[ee(_).map(se).map((e,s)=>ie(e,_,s)),pe(_),ce(_),ce(x),pe(x),ee(x).map(se).map((e,s)=>ie(e,x,s)).reverse()]})]})}$.__docgenInfo={description:"",methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет",defaultValue:{value:"'none'",computed:!1}},heroes:{required:!1,tsType:{name:"boolean"},description:"До игры: героев у игроков видно (09.12, драфт движка v2: драфт готов — герои встают в строку). Не задано — только в «Пиках готовы»"}}};const $e=t=>a.jsx("div",{style:{width:1016,padding:"var(--space-24) 0 0",margin:"var(--space-24)",background:"var(--c-page)"},children:a.jsx(t,{})}),fa={title:"Движок/Матч/Карта/Команды/MapTeams v3",component:$,decorators:[$e],parameters:{layout:"fullscreen"},argTypes:{state:je(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:xe}},C={name:"До матча",args:{state:"pre0"}},I={args:{state:"draft"}},O={name:"Пики готовы",args:{state:"pre"}},q={name:"Первые 12′",args:{state:"live12"}},z={args:{state:"live"}},R={args:{state:"post"}};function fe(t){const c=Q[t.state].t,[h,d]=u.useState(t.moment??null);return a.jsxs("div",{children:[a.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:c,value:h??c,onChange:r=>d(+r.target.value>=c?null:+r.target.value),style:{width:"100%",marginBottom:"var(--space-24)"}}),a.jsx($,{...t,moment:h})]})}const P={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:t=>a.jsx(fe,{...t})};function Be(t){const[c,h]=u.useState(1500);return u.useEffect(()=>{const d=setInterval(()=>h(r=>r>=1920?1500:r+2),100);return()=>clearInterval(d)},[]),a.jsx($,{...t,moment:c})}const D={name:"Вспышки — время идёт",args:{state:"live",now:2010},render:t=>a.jsx(Be,{...t})},F={name:"Момент наведения · после",args:{state:"post",moment:1500},render:t=>a.jsx(fe,{...t})},w={name:"Live · Map 1",args:{state:"live",map:1}},K={name:"Live · Map 2",args:{state:"live",map:2}},H={name:"После · Map 1",args:{state:"post",map:1}},T={name:"Нет данных",args:{state:"live",case:"nodata"}},V={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...O.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...q.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...P.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Вспышки — время идёт',
  args: {
    state: 'live',
    now: 2010
  },
  render: a => <Ход {...a} />
}`,...D.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...F.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...w.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...w.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...K.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...H.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...T.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...T.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...V.parameters?.docs?.source}}};const va=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","Вспышки","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{z as Live,w as LiveMap1,K as LiveMap2,va as __namedExportsOrder,fa as default,D as Вспышки,C as ДоМатча,I as Драфт,P as Момент,F as МоментПосле,T as НетДанных,V as НетДанных12,q as Первые12,O as ПикиГотовы,R as После,H as ПослеMap1};
