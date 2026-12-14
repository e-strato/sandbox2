import{j as e}from"./iframe-DR1nMtnk.js";import{D as m}from"./db-Dse3CVJf.js";import{b as n,h as t,f as p}from"./liveData-D7cXdMdt.js";import{H as i}from"./HeroBoard-NlDAbVcH.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./draft-k-7jtb9e.js";import"./teams-D687PVh5.js";import"./clock-C6wBWJ4w.js";import"./HeroIcon-Bg3M_OlT.js";import"./Position-CE2CRmqf.js";import"./Icon-CPBztP-D.js";const a=p(m().now()).find(o=>o.id==="f-1"),v={title:"Движок/Расписание/Карточка матча/Все герои/HeroBoard v1",component:i,parameters:{layout:"padded"},decorators:[o=>e.jsx("div",{style:{width:312,height:150,display:"flex"},children:e.jsx(o,{})})],argTypes:{picks:{control:!1},bans:{control:!1}}},r={args:{picks:[t(a,0),t(a,1)],bans:n(a).flat()}},s={name:"До драфта",args:{picks:[[],[]],bans:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
