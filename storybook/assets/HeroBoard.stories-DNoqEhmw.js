import{j as e}from"./iframe-fmzzQ2rf.js";import{D as m}from"./db-Dse3CVJf.js";import{b as n,h as t,m as p}from"./liveData-BLj31Nqe.js";import{H as i}from"./HeroBoard-DAkE1xBz.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D7NkZswh.js";import"./index-Dk_Mx5ZM.js";import"./draft-BkoAvW6q.js";import"./teams-CkQtqMw4.js";import"./clock-CtQmaGjZ.js";import"./HeroIcon-cMZ8rBhB.js";import"./Position-uQF4kVij.js";import"./Icon-BzWSDP-r.js";const a=p(m().now()).find(o=>o.id==="f-1"),v={title:"Движок/Расписание/Карточка матча/Все герои/HeroBoard v1",component:i,parameters:{layout:"padded"},decorators:[o=>e.jsx("div",{style:{width:312,height:150,display:"flex"},children:e.jsx(o,{})})],argTypes:{picks:{control:!1},bans:{control:!1}}},r={args:{picks:[t(a,0),t(a,1)],bans:n(a).flat()}},s={name:"До драфта",args:{picks:[[],[]],bans:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
