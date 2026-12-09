import{j as t}from"./iframe-C-nnSbuy.js";import{M as m}from"./MapTab-W-iqjb2Y.js";import{M as e}from"./MapGraph-DeJAtiYf.js";import{M as s}from"./MapDraft-D0ZIobvM.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D4G8jPts.js";import"./index-1yvvs2yv.js";import"./series-ByJWyolF.js";import"./db-C0JPCiI4.js";import"./clock-CMvSqDjz.js";import"./MapGraph-CDDCnUz_.js";import"./Icon-CIoNk9R2.js";import"./lanes-DYuKr0MP.js";import"./refs-jDo2IhOK.js";import"./format-CX8-8sml.js";import"./Button-DHGH5UeA.js";import"./MapTeams-D3TUjdPN.js";import"./HeroIcon-D4mp802d.js";import"./Position-BhXGtAtQ.js";import"./Kda-Cgr6D93B.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./teams-D0w2PFxa.js";import"./marks-BIyqsRQA.js";import"./Flash-QiQJ7JTe.js";import"./Razbor-A0zidrKO.js";import"./TeamLogo-CNKze1L1.js";import"./SidePanel-C6ruYUml.js";import"./MapDraft-ZENscnx7.js";import"./draft-DEqCG4RE.js";import"./Skeleton-Bgc5mN6m.js";import"./WidgetStatus-DvIRgb0J.js";import"./EmptyState-CAbqIZYK.js";/* empty css            */import"./DraftHero-DqO70y15.js";import"./AdvantageBar-KayUvitZ.js";import"./SideTag-E3ySJwc9.js";import"./PosCandidates-BJMiL3ZL.js";import"./RoleIcon-DJ3q4tKE.js";import"./PosIcon-AjtVFpDL.js";import"./StatusPlate-DQ6vVxWi.js";import"./draftPlan-CFZz-5Pb.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
