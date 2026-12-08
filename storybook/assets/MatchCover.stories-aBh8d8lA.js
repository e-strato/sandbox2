import{j as r}from"./iframe-BXhhAlXp.js";import{c,s as m}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-D1Z2xwLQ.js";import"./preload-helper-PPVm8Dsz.js";import"./StreamsButton-DKzUGwic.js";import"./Icon-4Z-8llRr.js";import"./Popover-2RzdWtqY.js";import"./index-C1q2D4t8.js";import"./index-U2dOGBQV.js";import"./Button-BvWPUSwF.js";import"./Breadcrumbs-D9yFKA5y.js";import"./EntityTag-nW7JiRAZ.js";import"./Avatar-Bw1icOqo.js";import"./db-C0JPCiI4.js";import"./MatchPageHeader-B7rQb6s5.js";import"./series-D_miilpS.js";import"./tour-CBOz1tfJ.js";import"./format-CX8-8sml.js";import"./state-20TGdwqv.js";import"./useSideSticky-eM_wJfV9.js";import"./TourPageHeader-Cjp3p6Ov.js";import"./TierTag-4D9NZUMJ.js";import"./data-taQ99t2p.js";/* empty css              */const i=e=>n=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(n,{})}),z={title:"Движок/Матч/Обложка/MatchCover v3",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:m(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const B=["Идёт","Все","Особые","Маленькая"];export{B as __namedExportsOrder,z as default,s as Все,a as Идёт,o as Маленькая,t as Особые};
