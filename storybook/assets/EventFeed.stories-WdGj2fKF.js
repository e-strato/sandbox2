import{j as a}from"./iframe-B7-ZZJ0k.js";import{D as p}from"./db-Dse3CVJf.js";import{f as i}from"./liveData-B95PMCPk.js";import{E as n}from"./EventFeed-DM0H8apc.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./draft-k-7jtb9e.js";import"./teams-D687PVh5.js";import"./clock-BrkEpMKJ.js";import"./Icon-2fRG_IWn.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./Tooltip-B-Kyr4Xx.js";import"./index-Dy_kLNMb.js";import"./index-DBeCjeY7.js";import"./Popover-GUsEkXrM.js";import"./Combination-Bx6DxT1w.js";import"./EventChip-ArGbClK0.js";/* empty css                  */const c=i(p().now()),t=s=>c.find(m=>m.id===s),O={title:"Движок/Расписание/Карточка матча/Лента событий/EventFeed v1",component:n,parameters:{layout:"padded"},decorators:[s=>a.jsx("div",{style:{width:960,display:"flex"},children:a.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: события m.ev, факты m.facts, фаза — m.state (до игры / идёт / завершён)"}}},r={args:{m:t("f-1")}},e={name:"До матча",args:{m:t("f-s3")}},o={args:{m:t("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const R=["Идёт","ДоМатча","Завершён"];export{R as __namedExportsOrder,O as default,e as ДоМатча,o as Завершён,r as Идёт};
