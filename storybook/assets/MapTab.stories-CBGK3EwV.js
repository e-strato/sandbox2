import{j as t}from"./iframe-DysenJnR.js";import{M as s}from"./MapTab-Bw4fjeKy.js";import{M as m}from"./MapGraph-B06XMFii.js";import{M as e}from"./MapDraft-AJR5JHka.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-BPITGqMh.js";import"./index-Beu74ywm.js";import"./source-C3ftIie2.js";import"./series-Y1gNMatf.js";import"./db-Dse3CVJf.js";import"./clock-DFDbRkas.js";import"./MapGraph-CipUGmA6.js";import"./Icon-CTNc4azi.js";import"./lanes-DYuKr0MP.js";import"./refs-9y9HE21F.js";import"./format-COz5OLWE.js";import"./Button-JBJ7lLU9.js";import"./MapTeams-oGlIzh0q.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./Kda-BM0pI6Sj.js";import"./EntityTag-CCTDHiF1.js";import"./Avatar-BCjDTFbJ.js";import"./teams-pz7L35zr.js";import"./marks-BIyqsRQA.js";import"./Flash-c0FQuwvY.js";import"./Razbor-Cg2boZKe.js";import"./TeamLogo-DksvxhSm.js";import"./SidePanel-f58hYe8h.js";import"./MapDraft-AyG9BHMA.js";import"./draft-Dk-IUM4k.js";import"./Skeleton-_Es4jiVJ.js";import"./WidgetStatus-C4kMwXDf.js";import"./EmptyState-BR21GLwO.js";/* empty css            */import"./chart-curves-BjuYheU2.js";import"./D3ShapeFactories-CpO04wCq.js";import"./index-D4jQJvJv.js";import"./linear-D5KQICbw.js";import"./LinePath-BMYKPT6x.js";import"./Group-C1PpzPyX.js";import"./Area-CvNsFCaS.js";import"./DraftHero-E4A5dnmk.js";import"./AdvantageBar-Blzp705u.js";import"./SideTag-B8uPWnSA.js";import"./PosCandidates-ttzi5joe.js";import"./RoleIcon-CZ_Paany.js";import"./PosIcon-9mkfS9UV.js";import"./StatusPlate-Y0BVbOAz.js";import"./draftPlan-CknVSI0b.js";const or={title:"Движок/Матч/Карта/MapTab v1",component:s,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты движка v1 (09.12, лаба match-draft v19): драфт движка v2 — сверху строка игроков, драфт под ней; драфт готов — график раскрывается внутри блока"}}},decorators:[r=>t.jsx("div",{style:{width:1040,background:"var(--c-surface)"},children:t.jsx(r,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre","live"],description:"Состояние матча"}}},p={args:{state:"draft",Graph:m,Draft:r=>t.jsx(e,{...r,step:17})}},a={name:"Драфт готов · график раскрывается",args:{state:"draft",Graph:m,Draft:r=>t.jsx(e,{...r,step:24})}},o={name:"Пики готовы",args:{state:"pre",Graph:m,Draft:r=>t.jsx(e,{...r})}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={17} />
  }
}`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Драфт готов · график раскрывается',
  args: {
    state: 'draft',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} step={24} />
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre',
    Graph: MapGraph,
    Draft: p => <MapDraft {...p} />
  }
}`,...o.parameters?.docs?.source}}};const mr=["Драфт","ДрафтГотов","ПикиГотовы"];export{mr as __namedExportsOrder,or as default,p as Драфт,a as ДрафтГотов,o as ПикиГотовы};
