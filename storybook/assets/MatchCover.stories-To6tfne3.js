import{j as r}from"./iframe-B7-ZZJ0k.js";import{c,s as m}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-D5TUAMFy.js";import"./preload-helper-PPVm8Dsz.js";import"./StreamsButton-cy6IB7I8.js";import"./Icon-2fRG_IWn.js";import"./Popover-GUsEkXrM.js";import"./index-Dy_kLNMb.js";import"./Combination-Bx6DxT1w.js";import"./index-DBeCjeY7.js";import"./index-B73PWW5j.js";import"./Button-BGw9Erzn.js";import"./Breadcrumbs-1okLMnM9.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./db-Dse3CVJf.js";import"./MatchPageHeader-yLwVCPuz.js";import"./series-Do7dvshD.js";import"./tour-D2tRy-Jj.js";import"./format-COz5OLWE.js";import"./state-DaSna9nF.js";import"./useSideSticky-BMXuDqsz.js";import"./TourPageHeader-CltDWk11.js";import"./TierTag-BEsQv8Aa.js";import"./data-B8SrYOtK.js";/* empty css              */const i=e=>n=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(n,{})}),D={title:"Движок/Матч/Обложка/MatchCover v3",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:m(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
