import{j as a}from"./iframe-fmzzQ2rf.js";import{D as p}from"./db-Dse3CVJf.js";import{m as n}from"./liveData-BLj31Nqe.js";import{E as i}from"./EventFeed-C9EWkEcz.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D7NkZswh.js";import"./index-Dk_Mx5ZM.js";import"./draft-BkoAvW6q.js";import"./teams-CkQtqMw4.js";import"./clock-CtQmaGjZ.js";import"./Icon-BzWSDP-r.js";import"./EntityTag-CobR9NPN.js";import"./Avatar-PZ5uTqe2.js";import"./Tooltip-nPR4RcL7.js";import"./index-CsukIvvz.js";import"./Popover-C4MofExt.js";import"./EventChip-CsYeBQVP.js";const c=n(p().now()),t=s=>c.find(m=>m.id===s),k={title:"Движок/Расписание/Карточка матча/Лента событий/EventFeed v1",component:i,parameters:{layout:"padded"},decorators:[s=>a.jsx("div",{style:{width:960,display:"flex"},children:a.jsx(s,{})})],argTypes:{m:{control:!1,description:"Матч: события m.ev, факты m.facts, фаза — m.state (до игры / идёт / завершён)"}}},r={args:{m:t("f-1")}},e={name:"До матча",args:{m:t("f-s3")}},o={args:{m:t("f-d1")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
