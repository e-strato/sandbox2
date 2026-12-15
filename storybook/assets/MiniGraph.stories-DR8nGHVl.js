import{j as t}from"./iframe-Ms2K00ds.js";import{D as n}from"./db-Dse3CVJf.js";import{f as p}from"./liveData-CV7WWYNC.js";import{M as i}from"./MiniGraph-D_jf7k-i.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./gold-BwP9PIdE.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./clock-DvvrruqI.js";import"./Icon-CILVzKW4.js";import"./MiniGraph-DgZmSjPV.js";const c=p(n().now()),a=s=>c.find(m=>m.id===s),S={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v2",component:i,parameters:{layout:"padded"},decorators:[s=>t.jsx("div",{style:{width:312,height:160,display:"flex"},children:t.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: ряд перевеса m.g (точка на 30 с), время карты m.t, события m.ev (башни, бараки)"}}},r={args:{m:a("f-1")}},e={name:"Смена перевеса",args:{m:a("f-x")}},o={args:{m:a("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-1')
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    m: M('f-x')
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1')
  }
}`,...o.parameters?.docs?.source}}};const w=["Идёт","СменаПеревеса","Завершён"];export{w as __namedExportsOrder,S as default,o as Завершён,r as Идёт,e as СменаПеревеса};
