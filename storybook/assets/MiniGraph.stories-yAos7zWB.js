import{j as t}from"./iframe-BX3W1Ymh.js";import{D as p}from"./db-Dse3CVJf.js";import{o as i}from"./liveData-CFmE1mkF.js";import{M as n}from"./MiniGraph-BEEtjV8G.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHGIE7bb.js";import"./gold-DrdEabhN.js";import"./source-C3ftIie2.js";import"./draft-Srd1f4Vm.js";import"./teams-aLOsNsP7.js";import"./clock-DlvXExRC.js";import"./Icon-B0Zp2oE9.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CTN3p1Mm.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./LinePath-YVVT0c-W.js";const c=i(p().now()),a=s=>c.find(m=>m.id===s),k={title:"Движок/Расписание/Карточка матча/Мини-график/MiniGraph v2",component:n,parameters:{layout:"padded"},decorators:[s=>t.jsx("div",{style:{width:312,height:160,display:"flex"},children:t.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: ряд перевеса m.g (точка на 30 с), время карты m.t, события m.ev (башни, бараки)"}}},r={args:{m:a("f-1")}},o={name:"Смена перевеса",args:{m:a("f-x")}},e={args:{m:a("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-1')
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    m: M('f-x')
  }
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1')
  }
}`,...e.parameters?.docs?.source}}};const B=["Идёт","СменаПеревеса","Завершён"];export{B as __namedExportsOrder,k as default,e as Завершён,r as Идёт,o as СменаПеревеса};
