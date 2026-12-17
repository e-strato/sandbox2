import{j as t}from"./iframe-BX3W1Ymh.js";import{M as e}from"./MapTab-BUcGj0e3.js";import{M as m}from"./MapGraph-CSewnJUv.js";import{M as s}from"./MapDraft-BqC1QUDE.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-DrdEabhN.js";import"./index-CHGIE7bb.js";import"./source-C3ftIie2.js";import"./series-CyvmZyYW.js";import"./db-Dse3CVJf.js";import"./clock-DlvXExRC.js";import"./MapGraph-DSP4uHhC.js";import"./Icon-B0Zp2oE9.js";import"./lanes-DYuKr0MP.js";import"./refs-9y9HE21F.js";import"./format-COz5OLWE.js";import"./Button-DZIhAVyO.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./MapTeams-CMSF5UmF.js";import"./HeroIcon-B1UU-bNi.js";import"./Position-vVanCGRg.js";import"./Kda-B4J8ftNI.js";import"./teams-aLOsNsP7.js";import"./marks-BIyqsRQA.js";import"./Flash-nCJjBM_T.js";import"./Razbor-DDPHls-s.js";import"./TeamLogo-OQS7GyTk.js";import"./SidePanel-DTvA0qcJ.js";import"./MapDraft-BSxi0k5w.js";import"./draft-Srd1f4Vm.js";import"./Skeleton-CsRDXq_3.js";import"./WidgetStatus-BGTeA8_5.js";import"./EmptyState-vF4mCw2S.js";/* empty css            */import"./chart-curves-Ckj7Rk-6.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./index-D2j4iNcu.js";import"./linear-D5KQICbw.js";import"./LinePath-YVVT0c-W.js";import"./Group-D6ZWhQLi.js";import"./Area-CTN3p1Mm.js";import"./DraftHero-B2qj8f0Y.js";import"./AdvantageBar-CmiCR2LV.js";import"./SideTag-BSbheqLu.js";import"./PosCandidates-AT9bs7Gs.js";import"./RoleIcon-Cdec6VCE.js";import"./PosIcon-Cquqn5Gv.js";import"./StatusPlate-B_YM-rMp.js";import"./draftPlan-Vb138b7J.js";const or={title:"Движок/Матч/Карта/MapTab v1",component:e,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},a={args:{state:"draft",Graph:m,Draft:r=>t.jsx(s,{...r,step:17})}},p={tags:["живая"],name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:m,Draft:r=>t.jsx(s,{...r,step:24})}},o={tags:["живая"],name:"Пики готовы",args:{state:"pre",Graph:m,Draft:r=>t.jsx(s,{...r})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={17} />
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'Драфт готов · график раскрывается',
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={24} />
  }
}`,...p.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'Пики готовы',
  args: {
    state: 'pre',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} />
  }
}`,...o.parameters?.docs?.source}}};const mr=["Драфт","ДрафтГотов","ПикиГотовы"];export{mr as __namedExportsOrder,or as default,a as Драфт,p as ДрафтГотов,o as ПикиГотовы};
