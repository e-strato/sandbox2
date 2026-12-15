import{j as a}from"./iframe-ug78kZMs.js";import{D as p}from"./db-Dse3CVJf.js";import{f as i}from"./liveData-fjUwzGut.js";import{E as n}from"./EventFeed-DUbrhxIN.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxwgExPT.js";import"./gold-BV35ddQu.js";import"./draft-CuJ4A5QL.js";import"./teams-BMeH-yyJ.js";import"./clock-2ZK1Efys.js";import"./Icon-CnczHc2c.js";import"./EntityTag-7a2wt5zk.js";import"./Avatar-BjErmqNI.js";import"./Tooltip-FeySnVPc.js";import"./index-DYrJKvof.js";import"./index-Ci2JvkxJ.js";import"./Popover-BiDCEQty.js";import"./Combination-C82h1ohS.js";import"./EventChip-Cdm3xuMc.js";/* empty css                  */const c=i(p().now()),t=s=>c.find(m=>m.id===s),O={title:"Движок/Расписание/Карточка матча/Лента событий/EventFeed v1",component:n,parameters:{layout:"padded"},decorators:[s=>a.jsx("div",{style:{width:960,display:"flex"},children:a.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: события m.ev, факты m.facts, фаза — m.state (до игры / идёт / завершён)"}}},r={args:{m:t("f-1")}},e={name:"До матча",args:{m:t("f-s3")}},o={args:{m:t("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
