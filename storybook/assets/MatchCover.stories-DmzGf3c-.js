import{j as r}from"./iframe-BX3W1Ymh.js";import{c,s as n}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-BlKaVufc.js";/* empty css                   */import"./preload-helper-PPVm8Dsz.js";import"./Button-DZIhAVyO.js";import"./Icon-B0Zp2oE9.js";import"./Breadcrumbs-B7C-k6sN.js";import"./index-CHGIE7bb.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./db-Dse3CVJf.js";import"./Popover-Cxx0Bzt5.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./index-DYq0yJhG.js";import"./StreamsButton-DaKwF_NJ.js";import"./MatchPageHeader-Dg9g9oIb.js";import"./series-CyvmZyYW.js";import"./source-C3ftIie2.js";import"./tour-B_PZO75o.js";import"./format-COz5OLWE.js";import"./state-DpwQImHn.js";import"./useSideSticky-BeP_aXYL.js";import"./TourPageHeader-ClN0Y8vV.js";import"./TierTag-Du7ZAOuH.js";import"./data-NOX3uwjl.js";/* empty css              *//* empty css              */const i=e=>m=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:"var(--space-16)",background:"var(--w-page)"},children:r.jsx(m,{})}),H={title:"Движок/Матч/Обложка/MatchCover v5",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:n(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Идёт',
  args: {
    state: 'live',
    case: 'none'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния',
  render: () => <div style={{
    display: 'grid',
    gap: 'var(--space-12)'
  }}>{(['pre0', 'draft', 'pre', 'live', 'post'] as const).map(s => <MatchCover key={s} state={s} />)}</div>
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Особые случаи',
  render: () => <div style={{
    display: 'grid',
    gap: 'var(--space-12)'
  }}>{(['announce', 'delayed', 'cancel'] as const).map(c => <MatchCover key={c} state="pre0" case={c} />)}</div>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Маленькая (вкладка карты)',
  args: {
    state: 'live',
    small: true
  }
}`,...o.parameters?.docs?.source}}};const I=["Идёт","Все","Особые","Маленькая"];export{I as __namedExportsOrder,H as default,s as Все,a as Идёт,o as Маленькая,t as Особые};
