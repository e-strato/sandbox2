import{r as k,j as e}from"./iframe-DysenJnR.js";import{c as ua,s as ha}from"./storyArgs-Dip-X86f.js";import{H as _a}from"./HeroIcon-COfyF2Sh.js";import{K as va}from"./Kda-BM0pI6Sj.js";import{E as ta}from"./EntityTag-CCTDHiF1.js";import{a as fa}from"./format-COz5OLWE.js";import{m as xa,M as Z}from"./gold-BPITGqMh.js";import{E as ga}from"./lanes-DYuKr0MP.js";import{t as ka,n as ja}from"./refs-9y9HE21F.js";import{t as Na,s as ba,F as ya,f as Ma,L as wa,k as ra}from"./teams-pz7L35zr.js";import{P as Sa,b as La,l as Ea,a as Ta,u as Ca}from"./marks-BIyqsRQA.js";import{u as Aa}from"./clock-DFDbRkas.js";import{O as Oa}from"./MapTeams-DTgALqCA.js";import{u as Pa}from"./Razbor-Cg2boZKe.js";import{t,l as Ra}from"./index-Beu74ywm.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./Position-CeKpKHeB.js";import"./Icon-CTNc4azi.js";import"./Avatar-BCjDTFbJ.js";import"./source-C3ftIie2.js";import"./TeamLogo-DksvxhSm.js";import"./SidePanel-f58hYe8h.js";const za=()=>e.jsx("svg",{className:"map-teams__skull",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{fill:"currentColor",d:"M12 2C7 2 3.5 5.4 3.5 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1.5v-2h1.5v2h3v-2h1.5v2H16.5a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8C20.5 5.4 17 2 12 2Zm-3.5 7.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 13.5l1.2 2.2h-2.4L12 13.5Z"})});function B({state:r,moment:p=null,now:j,map:z,case:c="none"}){const n=c==="nodata"?r==="live12"?"live12":"live":r,N=xa(n,z),l=N.map,F=N.map!==Z[n].map,ma=Aa(n,j??(c==="nodata"?Z[n].t:null)),$=F?N.t:ma,m=n==="pre0"||n==="draft"||n==="pre",D=n==="pre0"||n==="draft",q=N.done,b=(n==="live"||n==="live12")&&!F&&c!=="nodata",u=!m&&p!=null&&p<$?p:null,v=u??$,[oa,la]=k.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);k.useEffect(()=>{const a=matchMedia("(max-width: 799px)"),s=()=>la(a.matches);return a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[]);const ia=a=>a?"radiant":"dire",G=a=>m?ga[a].map(s=>({key:s.nick,hero:n==="pre"?s.hero:null,pos:null,nick:s.nick,title:t("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):l.players.filter(s=>ia(s.radiant)===a).sort((s,i)=>s.pos-i.pos).map(s=>({key:s.steam,hero:s.hero,pos:s.pos,nick:ja(s.steam,s.hero),kda:ra(l,s.steam,v,q&&u==null),lane:wa[a][s.pos],slot:!1})),y=m?{radiant:0,dire:0}:Na(l,v),I=Math.abs(y.radiant-y.dire),U=I<50?null:y.radiant>y.dire?"radiant":"dire",K=m?{radiant:0,dire:0}:ba(l,v),X=a=>q&&u!=null&&a.kda?{...a,kda:{...a.kda,a:ra(l,a.key,l.duration,!0).a}}:a,J=a=>m||q&&u==null?0:Ta(l.deaths,a,v),ca=(a,s,i)=>b&&u==null&&typeof a=="number"&&!J(a)&&Ca(v,i)===s,V=U?"+"+fa(I):"",[pa,da]=k.useState(0);k.useEffect(()=>{b&&V&&da(a=>a+1)},[V,b]);const H=Pa(),Q=H?.stack[0],W=a=>s=>{!H||m||(s.preventDefault(),s.stopPropagation(),H.open(a))},Y=a=>{const s=a==="radiant"?l.radiant:l.dire,i=ka(s),o=ya[s]??"";return e.jsx("span",{className:`map-teams__tm map-teams__tm--${a}`+(m?"":" rz-tap"),title:m?i.name:t("match:marks.openRazbor",{name:i.name}),onClickCapture:W({kind:"team",id:s}),children:e.jsxs("span",{className:"map-teams__tn",children:[e.jsx("span",{className:"map-teams__tl",children:e.jsx(ta,{kind:"team",id:s,label:e.jsx("b",{children:i.name})})}),e.jsxs("small",{children:[e.jsx("span",{className:"map-teams__side"+(D?" is-wait":""),children:D?t("match:teams.preDraft"):a==="radiant"?"Radiant":"Dire"}),o&&e.jsx("span",{className:"map-teams__form",title:Ma(o),children:[...o].map((_,f)=>e.jsx("i",{className:_==="w"?"is-w":"is-l"},f))})]})]})})},aa=(a,s,i)=>{const o=!a.slot&&typeof a.hero=="number"&&J(a.hero)||void 0,_=a.pos?Sa[s][a.pos]:null,f=a.slot?La(a.nick):null;return e.jsxs("div",{className:"map-teams__h map-teams__h"+(o!=null?" is-dead":"")+(a.slot?"":" rz-tap")+(Q?.kind==="player"&&Q.id===a.key?" is-picked":""),title:a.title,onClickCapture:a.slot?void 0:W({kind:"player",id:a.key}),children:[e.jsxs("span",{className:"map-teams__icon"+(_?" is-"+_:"")+(o!=null?" is-resp":""),title:o!=null?t("match:marks.respawnTip",{s:o}):_?t(`match:marks.check.${_}`):void 0,children:[e.jsx(_a,{hero:a.hero,look:"icon",pos:o??a.pos,size:oa?24:34,title:a.slot?"":void 0}),o!=null&&e.jsx(za,{}),ca(a.hero,i,s)&&e.jsx("b",{className:"map-teams__ult",title:t("match:marks.ultReady"),children:"U"})]}),e.jsxs("span",{className:"map-teams__hx map-teams__hx",children:[a.slot?e.jsx("span",{className:"map-teams__n",children:a.nick}):e.jsx(ta,{kind:"player",id:a.nick,size:"s"}),f?e.jsxs("span",{className:"map-teams__rt num",children:[e.jsx("span",{title:t("match:marks.mmr"),children:f.mmr.toLocaleString(Ra())}),e.jsxs("span",{title:t("match:marks.valveRank"),children:["#",f.valve]})]}):e.jsx(va,{className:"map-teams__k",...a.kda??{}}),a.lane&&e.jsxs("span",{className:"map-teams__lane num",style:{color:Ea(a.lane.pct)},title:t("match:marks.laneTip"),children:[t(`match:marks.lane.${a.lane.line}`)," ",a.lane.pct,"%"]})]})]},a.key)},d="radiant",h="dire",ea=a=>e.jsx("b",{className:"map-teams__num map-teams__num num"+(K[a]>K[a===d?h:d]?" is-more":""),children:m?"—":K[a]},"k"+a),sa=a=>{const s=U===a;return e.jsxs("b",{className:"map-teams__advantage map-teams__advantage--"+a+" num"+(s?" is-lead":""),children:[s&&b&&e.jsx("i",{className:"map-teams__pulse"},pa),e.jsx("span",{className:"map-teams__avatar",children:m?"—":s?e.jsx(Oa,{text:V,value:I}):""})]},"a"+a)};return c!=="none"&&c!=="nodata"?null:e.jsxs("div",{className:["map-teams map-teams map-teams no-ava",u!=null&&"is-at",D&&"is-nodata"].filter(Boolean).join(" "),children:[e.jsxs("div",{className:"map-teams__header map-teams__header",children:[e.jsx("div",{className:"map-teams__team map-teams__team--radiant",children:Y(d)}),e.jsx("div",{className:"map-teams__team map-teams__team--dire",children:Y(h)})]}),e.jsxs("div",{className:"map-teams__cols",children:[e.jsx("span",{className:"map-teams__label map-teams__label--hr"}),e.jsx("span",{className:"map-teams__label",children:t("match:marks.gold")}),e.jsx("span",{className:"map-teams__label",children:t("match:marks.kills")}),e.jsx("span",{className:"map-teams__label",children:t("match:marks.kills")}),e.jsx("span",{className:"map-teams__label",children:t("match:marks.gold")})]}),e.jsxs("div",{className:"map-teams__row",children:[G(d).map(X).map((a,s)=>aa(a,d,s)),sa(d),ea(d),ea(h),sa(h),G(h).map(X).map((a,s)=>aa(a,h,s)).reverse()]})]})}B.__docgenInfo={description:"",methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет",defaultValue:{value:"'none'",computed:!1}}}};const Da=r=>e.jsx("div",{style:{width:1016,padding:"24px 0 0",margin:24,background:"var(--w-bg)"},children:e.jsx(r,{})}),oe={title:"Движок/Матч/Карта/Команды/MapTeams v1",component:B,decorators:[Da],parameters:{layout:"fullscreen"},argTypes:{state:ha(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:ua}},M={name:"До матча",args:{state:"pre0"}},w={args:{state:"draft"}},S={name:"Пики готовы",args:{state:"pre"}},L={name:"Первые 12′",args:{state:"live12"}},E={args:{state:"live"}},T={args:{state:"post"}};function na(r){const p=Z[r.state].t,[j,z]=k.useState(r.moment??null);return e.jsxs("div",{children:[e.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:p,value:j??p,onChange:c=>z(+c.target.value>=p?null:+c.target.value),style:{width:"100%",marginBottom:24}}),e.jsx(B,{...r,moment:j})]})}const C={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:r=>e.jsx(na,{...r})},A={name:"Момент наведения · после",args:{state:"post",moment:1500},render:r=>e.jsx(na,{...r})},x={name:"Live · Map 1",args:{state:"live",map:1}},O={name:"Live · Map 2",args:{state:"live",map:2}},P={name:"После · Map 1",args:{state:"post",map:1}},g={name:"Нет данных",args:{state:"live",case:"nodata"}},R={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...M.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...S.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...L.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...E.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...C.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...A.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...x.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...x.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...O.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...P.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...g.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...g.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...R.parameters?.docs?.source}}};const le=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{E as Live,x as LiveMap1,O as LiveMap2,le as __namedExportsOrder,oe as default,M as ДоМатча,w as Драфт,C as Момент,A as МоментПосле,g as НетДанных,R as НетДанных12,L as Первые12,S as ПикиГотовы,T as После,P as ПослеMap1};
