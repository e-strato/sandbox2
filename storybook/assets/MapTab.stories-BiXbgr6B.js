import{j as t}from"./iframe-B7-ZZJ0k.js";import{M as m}from"./MapTab-aD9Z1Tnr.js";import{M as e}from"./MapGraph-BZnQYxl5.js";import{M as s}from"./MapDraft-BeTjg38p.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./series-Do7dvshD.js";import"./db-Dse3CVJf.js";import"./clock-BrkEpMKJ.js";import"./MapGraph-ZyKfzK6U.js";import"./Icon-2fRG_IWn.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-BGw9Erzn.js";import"./MapTeams-B88vJrs9.js";import"./HeroIcon-BhJ7ahhn.js";import"./Position-mH2r8DUp.js";import"./Kda-D6Yz5eYe.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./teams-D687PVh5.js";import"./marks-BIyqsRQA.js";import"./Flash-CkfXVSEC.js";import"./Razbor-DKdR9RZp.js";import"./TeamLogo-BxXGvurI.js";import"./SidePanel-CRQwipK0.js";import"./MapDraft-a3-QJLpd.js";import"./draft-k-7jtb9e.js";import"./Skeleton-BXC91rJr.js";import"./WidgetStatus-CB_U2h4s.js";import"./EmptyState-DfzyXfXK.js";/* empty css            */import"./DraftHero-CGWccT_4.js";import"./AdvantageBar-CJbHPY-V.js";import"./SideTag-C5jNPRn0.js";import"./PosCandidates-BRVckXsj.js";import"./RoleIcon-uiy77m_z.js";import"./PosIcon-CcjE9HJP.js";import"./StatusPlate-IhAE1hw_.js";import"./draftPlan-_S-Xjwj9.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
