import{j as r}from"./iframe-C-nnSbuy.js";import{c,s as m}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MatchCover-DBEpszQp.js";import"./preload-helper-PPVm8Dsz.js";import"./StreamsButton-CTDIBvLF.js";import"./Icon-CIoNk9R2.js";import"./Popover-CW7O-zcW.js";import"./index-BbXuE2o8.js";import"./index-1yvvs2yv.js";import"./Button-DHGH5UeA.js";import"./Breadcrumbs-CHoPBfrf.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./db-C0JPCiI4.js";import"./MatchPageHeader-DdK0INc8.js";import"./series-ByJWyolF.js";import"./tour-BL91xpmE.js";import"./format-CX8-8sml.js";import"./state-P_yTW5dB.js";import"./useSideSticky-NGmOsDIq.js";import"./TourPageHeader-DEs7lh9h.js";import"./TierTag-DZVPJALZ.js";import"./data-DPz0HCYi.js";/* empty css              */const i=e=>n=>r.jsx("div",{className:"eng-surface",style:{width:e,padding:16,background:"var(--w-page)"},children:r.jsx(n,{})}),z={title:"Движок/Матч/Обложка/MatchCover v3",component:p,parameters:{layout:"fullscreen"},decorators:[i(1040)],argTypes:{state:m(),case:c}},a={name:"Идёт",args:{state:"live",case:"none"}},s={name:"Все состояния",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["pre0","draft","pre","live","post"].map(e=>r.jsx(p,{state:e},e))})},t={name:"Особые случаи",render:()=>r.jsx("div",{style:{display:"grid",gap:"var(--space-12)"},children:["announce","delayed","cancel"].map(e=>r.jsx(p,{state:"pre0",case:e},e))})},o={name:"Маленькая (вкладка карты)",args:{state:"live",small:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
