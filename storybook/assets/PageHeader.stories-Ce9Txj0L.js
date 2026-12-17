import{j as r}from"./iframe-BX3W1Ymh.js";import{c as h,s as f}from"./storyArgs-Dip-X86f.js";import{t as T}from"./storyArgs-BFQF_u5Q.js";import{P as u,t as l,a as g,b as x,M as c}from"./MatchPageHeader-Cow9Hmho.js";import{T as j}from"./TierTag-Du7ZAOuH.js";import{t as a}from"./index-CHGIE7bb.js";import{t as b}from"./tour-B_PZO75o.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-BGTeA8_5.js";import"./Button-DZIhAVyO.js";import"./Icon-B0Zp2oE9.js";import"./EmptyState-vF4mCw2S.js";import"./Skeleton-CsRDXq_3.js";import"./series-CyvmZyYW.js";import"./db-Dse3CVJf.js";import"./source-C3ftIie2.js";import"./useSideSticky-BeP_aXYL.js";import"./StreamsButton-DaKwF_NJ.js";import"./Popover-Cxx0Bzt5.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./index-DYq0yJhG.js";import"./Breadcrumbs-B7C-k6sN.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./format-COz5OLWE.js";import"./state-DpwQImHn.js";function p({tour:e}){const s=b(e),v=e==="ti",d=Number((s.info.find(y=>y.k==="Тир")?.v??"").replace(/\D/g,""))||1;return r.jsx(u,{crumbs:[{label:a("common:nav.tournaments")},{label:"Dota 2"},{label:s.name}],logo:s.logo,stuckTitle:s.name,title:r.jsxs(r.Fragment,{children:[s.name,r.jsx(j,{tier:d,size:"sm"}),r.jsx("span",{className:"page-header-state",children:v?a("common:live"):a("common:header.finished")})]}),about:{label:a("common:header.aboutTour"),body:r.jsx(x,{rows:g(e),format:l(e)})},sheetTitle:a("common:header.aboutTour"),sheetRows:[{k:a("common:header.tier"),v:`Tier ${d}`},...g(e)],format:l(e)})}p.__docgenInfo={description:`v4 (23.11): в плашке при прокрутке — только имя турнира (лаба header-stick v19).
 Шапка страницы турнира в движке v2 (лаба engine-header v21; дирижёр 20.11) — одна строка: лого, название, тир общим тегом TierTag.
 26.11 (созвон 26.11, 134-13: «трансляции не показывать — они у матча»): кнопки трансляций нет; статус — словом в строке названия: «Идёт» / «Прошёл».
 Было: идёт — «● Идёт» красным в кнопке трансляций; прошёл — «Прошёл» в строке названия.
 Даты, число команд, организатор, тип и этапы — во всплывашке «О турнире». Всегда раскрыта (64-3). Призового фонда нет (Р2).`,methods:[],displayName:"TourPageHeader",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""}}};const P=e=>r.jsx("div",{style:{width:1040,padding:16,background:"var(--w-page)"},children:r.jsx(e,{})}),X={title:"Движок/Общие/Шапка страницы/PageHeader v6",component:u,parameters:{layout:"fullscreen"},decorators:[P]},t={name:"Матч",render:e=>r.jsx(c,{...e}),args:{state:"live",case:"none"},argTypes:{state:f(),case:h}},o={name:"Матч · Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:12},children:["pre0","draft","pre","live12","live","post"].map(e=>r.jsx(c,{state:e},e))})},n={name:"Матч · Особые случаи",render:()=>r.jsxs("div",{style:{display:"grid",gap:12},children:[["announce","delayed","cancel"].map(e=>r.jsx(c,{state:"pre0",case:e},e)),["nodata","offline"].map(e=>r.jsx(c,{state:"live",case:e},e))]})},m={name:"Турнир · Идёт",render:e=>r.jsx(p,{...e}),args:{tour:"ti"},argTypes:{tour:T.tour}},i={name:"Турнир · Прошёл",render:e=>r.jsx(p,{...e}),args:{tour:"ep7"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Матч',
  render: a => <MatchPageHeader {...a} />,
  args: {
    state: 'live',
    case: 'none'
  },
  argTypes: {
    state: stateArg(),
    case: caseArg
  } as never
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Матч · Все состояния',
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>{(['pre0', 'draft', 'pre', 'live12', 'live', 'post'] as const).map(s => <MatchPageHeader key={s} state={s} />)}</div>
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Матч · Особые случаи',
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
    {(['announce', 'delayed', 'cancel'] as const).map(c => <MatchPageHeader key={c} state="pre0" case={c} />)}
    {(['nodata', 'offline'] as const).map(c => <MatchPageHeader key={c} state="live" case={c} />)}
  </div>
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Турнир · Идёт',
  render: a => <TourPageHeader {...a} />,
  args: {
    tour: 'ti'
  },
  argTypes: {
    tour: tourArgTypes.tour
  } as never
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Турнир · Прошёл',
  render: a => <TourPageHeader {...a} />,
  args: {
    tour: 'ep7'
  }
}`,...i.parameters?.docs?.source}}};const Y=["Матч","МатчВсеСостояния","МатчОсобые","Турнир","ТурнирПрошёл"];export{Y as __namedExportsOrder,X as default,t as Матч,o as МатчВсеСостояния,n as МатчОсобые,m as Турнир,i as ТурнирПрошёл};
