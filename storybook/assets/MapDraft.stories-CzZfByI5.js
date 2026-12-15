import{j as a}from"./iframe-Ms2K00ds.js";import{c as o,s as n}from"./storyArgs-Dip-X86f.js";import{M as p}from"./MapDraft-CviEWqM1.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./TeamLogo-B755ILnb.js";import"./Avatar-Bij5LxoN.js";import"./Icon-CILVzKW4.js";import"./gold-BwP9PIdE.js";import"./index-CHJzGuNc.js";import"./lanes-DYuKr0MP.js";import"./refs-BUPDLmgH.js";import"./draft-BatIiHQl.js";const m=s=>a.jsx("div",{style:{position:"relative",width:1016,height:585,margin:24,background:"var(--w-bg)"},children:a.jsx(s,{})}),y={title:"Сайт/Матч/Карта/Драфт/MapDraft v2",component:p,decorators:[m],parameters:{layout:"fullscreen"},argTypes:{state:n(["draft","pre"],"select"),startStep:{control:"number",description:"С какого хода начать (0–24); 24 — всё выбрано: итог, через 5 с блок уезжает к низу"},step:{control:"number",description:"Ход драфта — задан: драфт стоит на месте (для сверки и снимков)"},left:{control:"number",description:"Секунды таймера хода — заданы: таймер стоит"},dockX:{control:"number",description:"Сдвиг итога внизу графика по горизонтали, px (в лабе −15,5 при ширине 1016)"},case:o}},r={name:"Идёт драфт",args:{state:"draft"}},t={name:"Всё выбрано",args:{state:"draft",startStep:24}},e={name:"Пики готовы",args:{state:"pre"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Идёт драфт',
  args: {
    state: 'draft'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Всё выбрано',
  args: {
    state: 'draft',
    startStep: 24
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...e.parameters?.docs?.source}}};const M=["ИдётДрафт","ВсёВыбрано","ПикиГотовы"];export{M as __namedExportsOrder,y as default,t as ВсёВыбрано,r as ИдётДрафт,e as ПикиГотовы};
