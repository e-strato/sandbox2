import{j as t}from"./iframe-DR1nMtnk.js";import{M as m}from"./MapTab-DwpmzIJ5.js";import{M as e}from"./MapGraph-C7zJRzZ4.js";import{M as s}from"./MapDraft-Cne3PbQn.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./series-Do7dvshD.js";import"./db-Dse3CVJf.js";import"./clock-C6wBWJ4w.js";import"./MapGraph-B05HTrtM.js";import"./Icon-CPBztP-D.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-D9-UgcB_.js";import"./MapTeams-BFv4xFu8.js";import"./HeroIcon-Bg3M_OlT.js";import"./Position-CE2CRmqf.js";import"./Kda-DhusUZN5.js";import"./EntityTag-uW9wsHQr.js";import"./Avatar-BUy8LjKS.js";import"./teams-D687PVh5.js";import"./marks-BIyqsRQA.js";import"./Flash-CcMfFdgr.js";import"./Razbor-_p5fi0n2.js";import"./TeamLogo-BlDfKcS2.js";import"./SidePanel-DzqAQJIf.js";import"./MapDraft-W6VA5sdl.js";import"./draft-k-7jtb9e.js";import"./Skeleton-BFZMcAo_.js";import"./WidgetStatus-DhqTLsft.js";import"./EmptyState-eok0KMRR.js";/* empty css            */import"./DraftHero-BQXC83BJ.js";import"./AdvantageBar-BAaASygA.js";import"./SideTag-BjMNzqXC.js";import"./PosCandidates-DGnaap_t.js";import"./RoleIcon-N9eGDkHk.js";import"./PosIcon-BNR6-chk.js";import"./StatusPlate-6XXGmNPn.js";import"./draftPlan-_S-Xjwj9.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={17} />
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Драфт готов · график раскрывается',
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={24} />
  }
}`,...p.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} />
  }
}`,...o.parameters?.docs?.source}}};const Y=["Драфт","ДрафтГотов","ПикиГотовы"];export{Y as __namedExportsOrder,X as default,a as Драфт,p as ДрафтГотов,o as ПикиГотовы};
