import{j as e}from"./iframe-DysenJnR.js";import{D as m}from"./db-Dse3CVJf.js";import{g as n,h as t,o as p}from"./liveData-GdGfWorn.js";import{H as i}from"./HeroBoard-C-oBCr_Z.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Beu74ywm.js";import"./gold-BPITGqMh.js";import"./source-C3ftIie2.js";import"./draft-Dk-IUM4k.js";import"./teams-pz7L35zr.js";import"./clock-DFDbRkas.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./Icon-CTNc4azi.js";const a=p(m().now()).find(o=>o.id==="f-1"),B={title:"Движок/Расписание/Карточка матча/Все герои/HeroBoard v1",component:i,parameters:{layout:"padded"},decorators:[o=>e.jsx("div",{style:{width:312,height:150,display:"flex"},children:e.jsx(o,{})})],argTypes:{picks:{control:!1},bans:{control:!1}}},r={args:{picks:[t(a,0),t(a,1)],bans:n(a).flat()}},s={name:"До драфта",args:{picks:[[],[]],bans:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const D=["Идёт","ДоДрафта"];export{D as __namedExportsOrder,B as default,s as ДоДрафта,r as Идёт};
