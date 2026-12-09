import{D as s}from"./DraftSlot-UVvS1V0z.js";import"./iframe-C-nnSbuy.js";import"./preload-helper-PPVm8Dsz.js";import"./HeroIcon-D4mp802d.js";import"./db-C0JPCiI4.js";import"./Position-BhXGtAtQ.js";import"./Icon-CIoNk9R2.js";const d={title:"Движок/Расписание/Карточка матча/Ячейка драфта/DraftSlot v1",component:s,argTypes:{hero:{description:"Герой (id) или null"},ban:{description:"Бан"},n:{description:"Номер хода 1–24"},now:{description:"Текущий ход"},left:{description:"Секунд до конца хода"}}},r={args:{hero:"tidehunter",n:8}},e={args:{hero:null,n:14}},n={name:"Текущий ход · пик",args:{hero:null,now:!0,left:22}},o={args:{hero:"antimage",ban:!0}},a={name:"Текущий ход · бан",args:{hero:null,ban:!0,now:!0,left:22}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    hero: 'tidehunter',
    n: 8
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    hero: null,
    n: 14
  }
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Текущий ход · пик',
  args: {
    hero: null,
    now: true,
    left: 22
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    hero: 'antimage',
    ban: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Текущий ход · бан',
  args: {
    hero: null,
    ban: true,
    now: true,
    left: 22
  }
}`,...a.parameters?.docs?.source}}};const g=["Пик","Пусто","ТекущийПик","Бан","ТекущийБан"];export{g as __namedExportsOrder,d as default,o as Бан,r as Пик,e as Пусто,a as ТекущийБан,n as ТекущийПик};
