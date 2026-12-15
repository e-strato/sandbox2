import{j as r}from"./iframe-DysenJnR.js";import{c as n,s as c}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-R8_3YuQR.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-JBJ7lLU9.js";import"./Icon-CTNc4azi.js";import"./Breadcrumbs-BebgOuvU.js";import"./index-Beu74ywm.js";import"./EntityTag-CCTDHiF1.js";import"./Avatar-BCjDTFbJ.js";import"./db-Dse3CVJf.js";import"./Popover-C-lDKQh1.js";import"./index-SNGhNFXx.js";import"./Combination-CCJAvBNi.js";import"./index-mwwnAhKV.js";import"./StreamsButton-UvaM-5du.js";import"./MatchPageHeader-6l0r1iX-.js";import"./series-Y1gNMatf.js";import"./source-C3ftIie2.js";import"./tour-AvURV2AE.js";import"./format-COz5OLWE.js";import"./state-D6msdKM5.js";import"./useSideSticky-DCQalucT.js";import"./TourPageHeader-CQD-_FIK.js";import"./TierTag-BbjzA5JF.js";import"./data-DWSDOmmU.js";/* empty css              *//* empty css              */const i=e=>m=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(m,{})}),G={title:"Движок/Матч/Обложка/MatchCover v4",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:c(),case:n}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const H=["Идёт","Все","Особые","Маленькая"];export{H as __namedExportsOrder,G as default,s as Все,a as Идёт,o as Маленькая,t as Особые};
