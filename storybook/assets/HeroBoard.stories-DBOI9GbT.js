import{j as e}from"./iframe-DnMi1Vj5.js";import{D as m}from"./db-Dse3CVJf.js";import{b as n,h as t,f as p}from"./liveData-Co0qahUn.js";import{H as i}from"./HeroBoard-CiwpEJSv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./gold-BwP9PIdE.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./clock-DvkKYK73.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./Icon-DPY6D9e0.js";const a=p(m().now()).find(o=>o.id==="f-1"),v={title:"Движок/Расписание/Карточка матча/Все герои/HeroBoard v1",component:i,parameters:{layout:"padded"},decorators:[o=>e.jsx("div",{style:{width:312,height:150,display:"flex"},children:e.jsx(o,{})})],argTypes:{picks:{control:!1},bans:{control:!1}}},r={args:{picks:[t(a,0),t(a,1)],bans:n(a).flat()}},s={name:"До драфта",args:{picks:[[],[]],bans:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    picks: [heroesOf(m, 0), heroesOf(m, 1)],
    bans: bansOf(m).flat()
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'До драфта',
  args: {
    picks: [[], []],
    bans: []
  }
}`,...s.parameters?.docs?.source}}};const B=["Идёт","ДоДрафта"];export{B as __namedExportsOrder,v as default,s as ДоДрафта,r as Идёт};
