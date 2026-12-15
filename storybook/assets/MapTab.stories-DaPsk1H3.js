import{j as t}from"./iframe-DnMi1Vj5.js";import{M as m}from"./MapTab-CiiCiNZ2.js";import{M as e}from"./MapGraph-Azo12Bq7.js";import{M as s}from"./MapDraft-Bf0WNheB.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-BwP9PIdE.js";import"./index-CHJzGuNc.js";import"./series-Dzf5QHO_.js";import"./db-Dse3CVJf.js";import"./clock-DvkKYK73.js";import"./MapGraph-9GNI7l6W.js";import"./Icon-DPY6D9e0.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-B7Kffo-X.js";import"./MapTeams-Cg7d6uYt.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./Kda-Dbe_JzqY.js";import"./EntityTag-B5ob0UEB.js";import"./Avatar-Dw9JMyj5.js";import"./teams-PlPFKAbQ.js";import"./marks-BIyqsRQA.js";import"./Flash-DCTIk6pp.js";import"./Razbor-elx-0hXz.js";import"./TeamLogo-DKbVx-Ax.js";import"./SidePanel-B-eePZK_.js";import"./MapDraft-BUr8WXmH.js";import"./draft-BatIiHQl.js";import"./Skeleton-Cox793jn.js";import"./WidgetStatus-C6Bixm4B.js";import"./EmptyState-CWFGTswN.js";/* empty css            */import"./DraftHero-C3t6scZ6.js";import"./AdvantageBar-uCFDLA1l.js";import"./SideTag-DfPCk5Q1.js";import"./PosCandidates-BqUOlrHT.js";import"./RoleIcon-CbHZtAPw.js";import"./PosIcon-DxDg_PpV.js";import"./StatusPlate-BiM83ese.js";import"./draftPlan-hQkF1Udd.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
