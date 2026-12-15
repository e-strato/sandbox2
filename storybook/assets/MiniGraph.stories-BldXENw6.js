import{j as t}from"./iframe-DnMi1Vj5.js";import{D as n}from"./db-Dse3CVJf.js";import{f as i}from"./liveData-Co0qahUn.js";import{M as p}from"./MiniGraph-Cr93YaWB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./gold-BwP9PIdE.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./clock-DvkKYK73.js";const c=i(n().now()),o=s=>c.find(m=>m.id===s),y={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v1",tags:["deprecated"],component:p,parameters:{layout:"padded"},decorators:[s=>t.jsx("div",{style:{width:312},children:t.jsx(s,{})})],argTypes:{m:{control:!1},height:{description:"Высота, px; не задана — вся высота места"}}},r={args:{m:o("f-1"),height:140}},e={name:"Смена перевеса",args:{m:o("f-x"),height:140}},a={args:{m:o("f-d1"),height:140}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const D=["Идёт","СменаПеревеса","Завершён"];export{D as __namedExportsOrder,y as default,a as Завершён,r as Идёт,e as СменаПеревеса};
