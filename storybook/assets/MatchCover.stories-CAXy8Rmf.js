import{j as r}from"./iframe-oW9t6g_t.js";import{c,s as m}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-Ca4R4mmU.js";import"./preload-helper-PPVm8Dsz.js";import"./StreamsButton-BW-suuHk.js";import"./Icon-CK4Jw_kg.js";import"./Popover-DxMKgq5S.js";import"./index-C3lWGZlL.js";import"./Combination-DhF7t48j.js";import"./index-D2CNQr5D.js";import"./index-B73PWW5j.js";import"./Button-CDvGPhqd.js";import"./Breadcrumbs-C4gNW_Vh.js";import"./EntityTag-4t9lBSg0.js";import"./Avatar-BFNi_KI2.js";import"./db-Dse3CVJf.js";import"./MatchPageHeader-DYFeJ2LO.js";import"./series-Do7dvshD.js";import"./tour-D2tRy-Jj.js";import"./format-COz5OLWE.js";import"./state-DaSna9nF.js";import"./useSideSticky-Dpi0GEOn.js";import"./TourPageHeader-DIvZ_ygA.js";import"./TierTag-C-PVRa_D.js";import"./data-B8SrYOtK.js";/* empty css              */const i=e=>n=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(n,{})}),D={title:"Движок/Матч/Обложка/MatchCover v3",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:m(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
