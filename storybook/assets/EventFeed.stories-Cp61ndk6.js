import{j as n}from"./iframe-ug78kZMs.js";import{g as c}from"./goatscout-PCNmXBFG.js";import{E as p}from"./EventFeed-tWwqDtE6.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-CnczHc2c.js";import"./Tooltip-FeySnVPc.js";import"./index-DYrJKvof.js";import"./index-Ci2JvkxJ.js";import"./Popover-BiDCEQty.js";import"./Combination-C82h1ohS.js";import"./EventChip-Cdm3xuMc.js";import"./index-CxwgExPT.js";/* empty css                  */function d({fixture:i}){const s=c(i).s,e=s?.map,m=r=>{for(const a of s?.teams??[])if(a.known&&a.value.id===r)return a.value.name;return r};return n.jsx("div",{style:{width:1e3},children:n.jsx(p,{events:e?.events??[],clock:e?.clock.known?e.clock.value:null,facts:s?.facts??[],teamName:m,sideOf:r=>e?r===e.sides.radiant?"radiant":r===e.sides.dire?"dire":void 0:void 0})})}const y={title:"Движок/Расписание/Карточка матча/EventFeed v2",component:d,tags:["no-figma"],argTypes:{fixture:{control:"select",options:["event_feed","lead_flip","live_after_event","scheduled"]}}},t={name:"События карты",args:{fixture:"event_feed"}},o={name:"Событий пока нет",args:{fixture:"live_after_event"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'События карты',
  args: {
    fixture: 'event_feed'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Событий пока нет',
  args: {
    fixture: 'live_after_event'
  }
}`,...o.parameters?.docs?.source}}};const F=["Лента","Пусто"];export{F as __namedExportsOrder,y as default,t as Лента,o as Пусто};
