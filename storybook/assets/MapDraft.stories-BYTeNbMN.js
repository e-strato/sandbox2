import{j as o}from"./iframe-C-nnSbuy.js";import{M as p}from"./MapDraft-D0ZIobvM.js";import"./preload-helper-PPVm8Dsz.js";import"./DraftHero-DqO70y15.js";import"./db-C0JPCiI4.js";import"./TeamLogo-CNKze1L1.js";import"./Avatar-DqMtPKw0.js";import"./Icon-CIoNk9R2.js";import"./AdvantageBar-KayUvitZ.js";import"./SideTag-E3ySJwc9.js";import"./index-1yvvs2yv.js";import"./PosCandidates-BJMiL3ZL.js";import"./RoleIcon-DJ3q4tKE.js";import"./PosIcon-AjtVFpDL.js";import"./StatusPlate-DQ6vVxWi.js";import"./gold-D4G8jPts.js";import"./refs-jDo2IhOK.js";import"./draftPlan-CFZz-5Pb.js";import"./draft-DEqCG4RE.js";const T={title:"Движок/Матч/Драфт/MapDraft v2",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"Драфт карты движка v2 — лаба match-draft v19 (09.12): v1 + конец драфта по фазам. На странице — во вкладке карты движка (engine/match/MapTab), она раскрывает график."}}},decorators:[n=>o.jsx("div",{style:{width:1016,background:"var(--c-surface)"},children:o.jsx(n,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre"],description:"Драфт — идёт; «Пики готовы» — итог (сразу конец)"},step:{control:{type:"number",min:-1,max:24},description:"Ход, на котором драфт стоит (−1 — до драфта, 24 — готов); пусто — идёт сам"},random:{description:"Героя выбрала система (резерв кончился): ход и герой — «Случайный»"},onPhase:{description:"Фаза конца драфта — наверх"}}},r={name:"Идёт сам",args:{state:"draft"}},e={name:"До драфта",args:{state:"draft",step:-1}},t={name:"Середина · ход 18",args:{state:"draft",step:17}},a={name:"Драфт готов · «Герои выбраны»",args:{state:"draft",step:24}},s={name:"Сгорел резерв · случайный герой",args:{state:"draft",step:24,random:{i:23,key:"techies"}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
