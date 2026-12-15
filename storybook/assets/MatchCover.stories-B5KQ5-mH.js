import{j as r}from"./iframe-Ms2K00ds.js";import{c,s as m}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-seHzTTcu.js";import"./preload-helper-PPVm8Dsz.js";import"./StreamsButton-BVyuVjrr.js";import"./Icon-CILVzKW4.js";import"./Popover-_Tr1TJrr.js";import"./index-CgH3bnXO.js";import"./Combination-B7G-NwBo.js";import"./index-CoddrA6g.js";import"./index-CHJzGuNc.js";import"./Button-MruS5rfx.js";import"./Breadcrumbs-DA3xtmtN.js";import"./EntityTag-Ce6uMPvU.js";import"./Avatar-Bij5LxoN.js";import"./db-Dse3CVJf.js";import"./MatchPageHeader-B1uTEQIX.js";import"./series-Dzf5QHO_.js";import"./tour-Bc_-6lQF.js";import"./format-COz5OLWE.js";import"./state-uALaCShp.js";import"./useSideSticky-CooXr_Qr.js";import"./TourPageHeader-ucXTdGqn.js";import"./TierTag-BLawnc2y.js";import"./data-CeAZjKuc.js";/* empty css              */const i=e=>n=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(n,{})}),D={title:"Движок/Матч/Обложка/MatchCover v3",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:m(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const F=["Идёт","Все","Особые","Маленькая"];export{F as __namedExportsOrder,D as default,s as Все,a as Идёт,o as Маленькая,t as Особые};
