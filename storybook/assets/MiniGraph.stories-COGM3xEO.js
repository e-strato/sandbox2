import{j as m}from"./iframe-C-nnSbuy.js";import{D as n}from"./db-C0JPCiI4.js";import{m as p}from"./liveData-Cd5OFzEY.js";import{M as i}from"./MiniGraph-BPUlnBOk.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D4G8jPts.js";import"./index-1yvvs2yv.js";import"./draft-DEqCG4RE.js";import"./teams-D0w2PFxa.js";import"./clock-CMvSqDjz.js";import"./Icon-CIoNk9R2.js";const c=p(n().now()),o=a=>c.find(t=>t.id===a),D={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v2",component:i,parameters:{layout:"padded"},decorators:[a=>m.jsx("div",{style:{width:312,height:160,display:"flex"},children:m.jsx(a,{})})],argTypes:{m:{control:!1,description:"Матч: ряд перевеса m.g (точка на 30 с), время карты m.t, события m.ev (башни, бараки)"}}},r={args:{m:o("f-1")}},e={name:"Смена перевеса",args:{m:o("f-x")}},s={args:{m:o("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-1')
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    m: M('f-x')
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1')
  }
}`,...s.parameters?.docs?.source}}};const S=["Идёт","СменаПеревеса","Завершён"];export{S as __namedExportsOrder,D as default,s as Завершён,r as Идёт,e as СменаПеревеса};
