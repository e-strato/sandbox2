import{j as t}from"./iframe-oW9t6g_t.js";import{M as m}from"./MapTab-CG_Ub5nE.js";import{M as e}from"./MapGraph-Bft4uTvW.js";import{M as s}from"./MapDraft-DurcZ9Fv.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./series-Do7dvshD.js";import"./db-Dse3CVJf.js";import"./clock-iw7HIsqq.js";import"./MapGraph-C7J_Pcm3.js";import"./Icon-CK4Jw_kg.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./format-COz5OLWE.js";import"./Button-CDvGPhqd.js";import"./MapTeams-BHxk82uQ.js";import"./HeroIcon-xjKssYnU.js";import"./Position-nTQ2MWfw.js";import"./Kda-rXkw1v4L.js";import"./EntityTag-4t9lBSg0.js";import"./Avatar-BFNi_KI2.js";import"./teams-D687PVh5.js";import"./marks-BIyqsRQA.js";import"./Flash-Bq1Fi91a.js";import"./Razbor-DL5SGxhU.js";import"./TeamLogo-DSROxO1P.js";import"./SidePanel-Cb2l2NSl.js";import"./MapDraft-_QSC-lc0.js";import"./draft-k-7jtb9e.js";import"./Skeleton-DpTh_mpN.js";import"./WidgetStatus-BMrJdJ0d.js";import"./EmptyState-AM03YAhf.js";/* empty css            */import"./DraftHero-CPIxPwp-.js";import"./AdvantageBar-CKYw6R89.js";import"./SideTag-DozuJUPn.js";import"./PosCandidates-ztjmpUz4.js";import"./RoleIcon-Cdp2DDdX.js";import"./PosIcon-glb4XRxz.js";import"./StatusPlate-BrQwHp4K.js";import"./draftPlan-_S-Xjwj9.js";const X={title:"Движок/Матч/Карта/MapTab v1",component:m,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:17})}},p={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:e,Draft:r=>t.jsx(s,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:e,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
