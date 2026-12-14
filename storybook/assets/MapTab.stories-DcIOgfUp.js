import{j as t}from"./iframe-fmzzQ2rf.js";import{M as m}from"./MapTab-DehwRJTc.js";import{M as e}from"./MapGraph-DySWim7i.js";import{M as s}from"./MapDraft-Wh2k4_OG.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D7NkZswh.js";import"./index-Dk_Mx5ZM.js";import"./series-CJAAsHy5.js";import"./db-Dse3CVJf.js";import"./clock-CtQmaGjZ.js";import"./MapGraph-xML_-nkC.js";import"./Icon-BzWSDP-r.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-4wDSIZPH.js";import"./MapTeams-BtPDAR2K.js";import"./HeroIcon-cMZ8rBhB.js";import"./Position-uQF4kVij.js";import"./Kda-DmjpBz_t.js";import"./EntityTag-CobR9NPN.js";import"./Avatar-PZ5uTqe2.js";import"./teams-CkQtqMw4.js";import"./marks-BIyqsRQA.js";import"./Flash-CaVyyfRB.js";import"./Razbor-Bt8afCcb.js";import"./TeamLogo-CLVSHPhv.js";import"./SidePanel-zy1w649U.js";import"./MapDraft-C8H_5SA3.js";import"./draft-BkoAvW6q.js";import"./Skeleton-CYhFmsy9.js";import"./WidgetStatus-Ceuusp9e.js";import"./EmptyState-DJQga4Vj.js";/* empty css            */import"./DraftHero-CfWDzuW3.js";import"./AdvantageBar-BwwFVxhm.js";import"./SideTag-BDXB893E.js";import"./PosCandidates-C8nMofTe.js";import"./RoleIcon-CoWxsI1N.js";import"./PosIcon-CZuCjKzk.js";import"./StatusPlate-Dotbb-YI.js";import"./draftPlan-BfXnipnn.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
