import{j as t}from"./iframe-DysenJnR.js";import{D as i}from"./db-Dse3CVJf.js";import{o as n}from"./liveData-GdGfWorn.js";import{M as p}from"./MiniGraph-B0oapFLM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Beu74ywm.js";import"./gold-BPITGqMh.js";import"./source-C3ftIie2.js";import"./draft-Dk-IUM4k.js";import"./teams-pz7L35zr.js";import"./clock-DFDbRkas.js";const c=n(i().now()),s=o=>c.find(m=>m.id===o),D={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v1",tags:["deprecated"],component:p,parameters:{layout:"padded"},decorators:[o=>t.jsx("div",{style:{width:312},children:t.jsx(o,{})})],argTypes:{m:{control:!1},height:{description:"Высота, px; не задана — вся высота места"}}},r={args:{m:s("f-1"),height:140}},e={name:"Смена перевеса",args:{m:s("f-x"),height:140}},a={args:{m:s("f-d1"),height:140}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-1'),
    height: 140
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    m: M('f-x'),
    height: 140
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1'),
    height: 140
  }
}`,...a.parameters?.docs?.source}}};const S=["Идёт","СменаПеревеса","Завершён"];export{S as __namedExportsOrder,D as default,a as Завершён,r as Идёт,e as СменаПеревеса};
