import{j as a}from"./iframe-C-nnSbuy.js";import{D as p}from"./db-C0JPCiI4.js";import{m as n}from"./liveData-Cd5OFzEY.js";import{E as i}from"./EventFeed-X-l8E9dV.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D4G8jPts.js";import"./index-1yvvs2yv.js";import"./draft-DEqCG4RE.js";import"./teams-D0w2PFxa.js";import"./clock-CMvSqDjz.js";import"./Icon-CIoNk9R2.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./Tooltip-CqHU5QFE.js";import"./index-BbXuE2o8.js";import"./Popover-CW7O-zcW.js";import"./EventChip-COooaTje.js";const c=n(p().now()),t=s=>c.find(m=>m.id===s),k={title:"Движок/Расписание/Карточка матча/Лента событий/EventFeed v1",component:i,parameters:{layout:"padded"},decorators:[s=>a.jsx("div",{style:{width:960,display:"flex"},children:a.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: события m.ev, факты m.facts, фаза — m.state (до игры / идёт / завершён)"}}},r={args:{m:t("f-1")}},e={name:"До матча",args:{m:t("f-s3")}},o={args:{m:t("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-1')
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    m: M('f-s3')
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    m: M('f-d1')
  }
}`,...o.parameters?.docs?.source}}};const B=["Идёт","ДоМатча","Завершён"];export{B as __namedExportsOrder,k as default,e as ДоМатча,o as Завершён,r as Идёт};
