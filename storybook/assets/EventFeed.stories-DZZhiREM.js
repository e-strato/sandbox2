import{j as a}from"./iframe-Ms2K00ds.js";import{D as p}from"./db-Dse3CVJf.js";import{f as i}from"./liveData-CV7WWYNC.js";import{E as n}from"./EventFeed-DtDyzRvV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./gold-BwP9PIdE.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./clock-DvvrruqI.js";import"./Icon-CILVzKW4.js";import"./EntityTag-Ce6uMPvU.js";import"./Avatar-Bij5LxoN.js";import"./Tooltip-DFmaIg40.js";import"./index-CgH3bnXO.js";import"./index-CoddrA6g.js";import"./Popover-_Tr1TJrr.js";import"./Combination-B7G-NwBo.js";import"./EventChip-BC43opc5.js";/* empty css                  */const c=i(p().now()),t=s=>c.find(m=>m.id===s),O={title:"Движок/Расписание/Карточка матча/Лента событий/EventFeed v1",component:n,parameters:{layout:"padded"},decorators:[s=>a.jsx("div",{style:{width:960,display:"flex"},children:a.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: события m.ev, факты m.facts, фаза — m.state (до игры / идёт / завершён)"}}},r={args:{m:t("f-1")}},e={name:"До матча",args:{m:t("f-s3")}},o={args:{m:t("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
