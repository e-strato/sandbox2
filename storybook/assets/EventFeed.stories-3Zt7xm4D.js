import{j as n}from"./iframe-DysenJnR.js";import{a as c}from"./goatscout-DSlMJMXv.js";import{E as p}from"./EventFeed-sttfQX8R.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./Icon-CTNc4azi.js";import"./Tooltip-Rh0zZbbw.js";import"./index-SNGhNFXx.js";import"./index-mwwnAhKV.js";import"./Popover-C-lDKQh1.js";import"./Combination-CCJAvBNi.js";import"./EventChip-BdgiOSR1.js";import"./index-Beu74ywm.js";/* empty css                  */function d({fixture:i}){const s=c(i).s,e=s?.map,m=r=>{for(const a of s?.teams??[])if(a.known&&a.value.id===r)return a.value.name;return r};return n.jsx("div",{style:{width:1e3},children:n.jsx(p,{events:e?.events??[],clock:e?.clock.known?e.clock.value:null,facts:s?.facts??[],teamName:m,sideOf:r=>e?r===e.sides.radiant?"radiant":r===e.sides.dire?"dire":void 0:void 0})})}const F={title:"Движок/Расписание/Карточка матча/EventFeed v2",component:d,tags:["no-figma"],argTypes:{fixture:{control:"select",options:["event_feed","lead_flip","live_after_event","scheduled"]}}},t={name:"События карты",args:{fixture:"event_feed"}},o={name:"Событий пока нет",args:{fixture:"live_after_event"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'События карты',
  args: {
    fixture: 'event_feed'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Событий пока нет',
  args: {
    fixture: 'live_after_event'
  }
}`,...o.parameters?.docs?.source}}};const O=["Лента","Пусто"];export{O as __namedExportsOrder,F as default,t as Лента,o as Пусто};
