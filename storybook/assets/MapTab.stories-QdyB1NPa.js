import{j as t}from"./iframe-Ms2K00ds.js";import{M as m}from"./MapTab-COJIc-ug.js";import{M as e}from"./MapGraph-_dgvm3FP.js";import{M as s}from"./MapDraft-D3zZEu1x.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-BwP9PIdE.js";import"./index-CHJzGuNc.js";import"./series-Dzf5QHO_.js";import"./db-Dse3CVJf.js";import"./clock-DvvrruqI.js";import"./MapGraph-c71YZ1Sz.js";import"./Icon-CILVzKW4.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-MruS5rfx.js";import"./MapTeams-DOo-XcRz.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./Kda-B7Oj3rCV.js";import"./EntityTag-Ce6uMPvU.js";import"./Avatar-Bij5LxoN.js";import"./teams-PlPFKAbQ.js";import"./marks-BIyqsRQA.js";import"./Flash-D_K1G94J.js";import"./Razbor-CFG1O_oy.js";import"./TeamLogo-B755ILnb.js";import"./SidePanel-7omyRnXa.js";import"./MapDraft-CviEWqM1.js";import"./draft-BatIiHQl.js";import"./Skeleton-BFuVOhJQ.js";import"./WidgetStatus-NEi8OY4Y.js";import"./EmptyState-B1EvFCsw.js";/* empty css            */import"./DraftHero-C8KuMw8e.js";import"./AdvantageBar-D2tvMsHq.js";import"./SideTag-BdGmnpRX.js";import"./PosCandidates-DNYAVDwY.js";import"./RoleIcon-C0MTRPuw.js";import"./PosIcon-WX-dNfwV.js";import"./StatusPlate-Cqc7gwZG.js";import"./draftPlan-hQkF1Udd.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
