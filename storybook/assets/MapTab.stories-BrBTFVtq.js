import{j as t}from"./iframe-ug78kZMs.js";import{M as m}from"./MapTab-CYBDYiS8.js";import{M as e}from"./MapGraph-Botc9agf.js";import{M as s}from"./MapDraft-Joi-z6t_.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-BV35ddQu.js";import"./index-CxwgExPT.js";import"./series-8vCyomU0.js";import"./db-Dse3CVJf.js";import"./clock-2ZK1Efys.js";import"./MapGraph--1HXBzRj.js";import"./Icon-CnczHc2c.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-fzEa0qAy.js";import"./MapTeams-KRCZyFnE.js";import"./HeroIcon-BmPReFPE.js";import"./Position-BLi_s0jR.js";import"./Kda-DVgaZVu8.js";import"./EntityTag-7a2wt5zk.js";import"./Avatar-BjErmqNI.js";import"./teams-BMeH-yyJ.js";import"./marks-BIyqsRQA.js";import"./Flash-CBzbuLjv.js";import"./Razbor-D25urrt4.js";import"./TeamLogo-C2VC4vKU.js";import"./SidePanel-DWtKUPGg.js";import"./MapDraft-CqpVKoTq.js";import"./draft-CuJ4A5QL.js";import"./Skeleton-D3aapdSd.js";import"./WidgetStatus-Bv9LAQ8Q.js";import"./EmptyState-Dik_lvIE.js";/* empty css            */import"./DraftHero-ChoJPA5m.js";import"./AdvantageBar-Cvsqgqme.js";import"./SideTag-BO36t0SZ.js";import"./PosCandidates-DEsyBGhm.js";import"./RoleIcon-CsWSyt-v.js";import"./PosIcon-BtpIHDKA.js";import"./StatusPlate-Bv-03TtE.js";import"./draftPlan-BgqTXLke.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
