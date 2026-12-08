import{j as e}from"./iframe-BXhhAlXp.js";import{D as m}from"./db-C0JPCiI4.js";import{b as n,h as t,m as p}from"./liveData-DI_1y8H-.js";import{H as i}from"./HeroBoard-Ckp3vAZ6.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-ClhcvdP3.js";import"./index-U2dOGBQV.js";import"./draft-CVBMClcR.js";import"./teams-cRmNGCWt.js";import"./clock-C4wG8UUt.js";import"./HeroIcon-Bd8Dphwn.js";import"./Position-BBy3LY5t.js";const a=p(m().now()).find(o=>o.id==="f-1"),y={title:"Движок/Расписание/Карточка матча/Все герои/HeroBoard v1",component:i,parameters:{layout:"padded"},decorators:[o=>e.jsx("div",{style:{width:312,height:150,display:"flex"},children:e.jsx(o,{})})],argTypes:{picks:{control:!1},bans:{control:!1}}},r={args:{picks:[t(a,0),t(a,1)],bans:n(a).flat()}},s={name:"До драфта",args:{picks:[[],[]],bans:[]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const v=["Идёт","ДоДрафта"];export{v as __namedExportsOrder,y as default,s as ДоДрафта,r as Идёт};
