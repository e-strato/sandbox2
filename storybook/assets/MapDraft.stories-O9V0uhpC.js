import{j as o}from"./iframe-DR1nMtnk.js";import{M as p}from"./MapDraft-Cne3PbQn.js";import"./preload-helper-PPVm8Dsz.js";import"./DraftHero-BQXC83BJ.js";import"./db-Dse3CVJf.js";import"./TeamLogo-BlDfKcS2.js";import"./Avatar-BUy8LjKS.js";import"./Icon-CPBztP-D.js";import"./AdvantageBar-BAaASygA.js";import"./SideTag-BjMNzqXC.js";import"./index-B73PWW5j.js";import"./PosCandidates-DGnaap_t.js";import"./RoleIcon-N9eGDkHk.js";import"./PosIcon-BNR6-chk.js";import"./StatusPlate-6XXGmNPn.js";import"./gold-QExvAfua.js";import"./refs-BUPDLmgH.js";import"./draftPlan-_S-Xjwj9.js";import"./draft-k-7jtb9e.js";const T={title:"Движок/Матч/Драфт/MapDraft v2",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"Драфт карты движка v2 — лаба match-draft v19 (09.12): v1 + конец драфта по фазам. На странице — во вкладке карты движка (engine/match/MapTab), она раскрывает график."}}},decorators:[n=>o.jsx("div",{style:{width:1016,background:"var(--c-surface)"},children:o.jsx(n,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre"],description:"Драфт — идёт; «Пики готовы» — итог (сразу конец)"},step:{control:{type:"number",min:-1,max:24},description:"Ход, на котором драфт стоит (−1 — до драфта, 24 — готов); пусто — идёт сам"},random:{description:"Героя выбрала система (резерв кончился): ход и герой — «Случайный»"},onPhase:{description:"Фаза конца драфта — наверх"}}},r={name:"Идёт сам",args:{state:"draft"}},e={name:"До драфта",args:{state:"draft",step:-1}},t={name:"Середина · ход 18",args:{state:"draft",step:17}},a={name:"Драфт готов · «Герои выбраны»",args:{state:"draft",step:24}},s={name:"Сгорел резерв · случайный герой",args:{state:"draft",step:24,random:{i:23,key:"techies"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Идёт сам',
  args: {
    state: 'draft'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'До драфта',
  args: {
    state: 'draft',
    step: -1
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Середина · ход 18',
  args: {
    state: 'draft',
    step: 17
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Драфт готов · «Герои выбраны»',
  args: {
    state: 'draft',
    step: 24
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Сгорел резерв · случайный герой',
  args: {
    state: 'draft',
    step: 24,
    random: {
      i: 23,
      key: 'techies'
    }
  }
}`,...s.parameters?.docs?.source}}};const _=["Идёт","ДоДрафта","Середина","Готов","СгорелРезерв"];export{_ as __namedExportsOrder,T as default,a as Готов,e as ДоДрафта,r as Идёт,s as СгорелРезерв,t as Середина};
