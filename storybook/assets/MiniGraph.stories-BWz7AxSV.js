import{j as t}from"./iframe-BXhhAlXp.js";import{D as n}from"./db-C0JPCiI4.js";import{m as i}from"./liveData-DI_1y8H-.js";import{M as p}from"./MiniGraph-D0a0UVSQ.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-ClhcvdP3.js";import"./index-U2dOGBQV.js";import"./draft-CVBMClcR.js";import"./teams-cRmNGCWt.js";import"./clock-C4wG8UUt.js";const c=i(n().now()),o=a=>c.find(m=>m.id===a),y={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v1",component:p,parameters:{layout:"padded"},decorators:[a=>t.jsx("div",{style:{width:312},children:t.jsx(a,{})})],argTypes:{m:{control:!1},height:{description:"Высота, px; не задана — вся высота места"}}},r={args:{m:o("f-1"),height:140}},e={name:"Смена перевеса",args:{m:o("f-x"),height:140}},s={args:{m:o("f-d1"),height:140}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1'),
    height: 140
  }
}`,...s.parameters?.docs?.source}}};const D=["Идёт","СменаПеревеса","Завершён"];export{D as __namedExportsOrder,y as default,s as Завершён,r as Идёт,e as СменаПеревеса};
