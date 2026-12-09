import{S as o}from"./StreamsButton-CTDIBvLF.js";import"./iframe-C-nnSbuy.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-CIoNk9R2.js";import"./Popover-CW7O-zcW.js";import"./index-BbXuE2o8.js";import"./index-1yvvs2yv.js";const a=[{platform:"twitch",lang:"RU"},{platform:"twitch",lang:"EN"},{platform:"youtube",lang:"EN"},{platform:"kick",lang:"RU"}],u={title:"Ядро/Особые/Трансляции/StreamsButton v1",component:o,args:{list:[...a],live:!1},parameters:{docs:{description:{component:"Особый компонент «Трансляции» (DECISIONS 04.12): обложка матча и шапка страницы. Своя оболочка по сетке Button S, внутри атомы Icon и Popover."}}}},r={name:"Обычная"},e={name:"Идёт",args:{live:!0}},t={name:"Один канал",args:{list:[a[0]]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Обычная'
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Идёт',
  args: {
    live: true
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Один канал',
  args: {
    list: [LIST[0]]
  }
}`,...t.parameters?.docs?.source}}};const d=["Обычная","Идёт","Один"];export{d as __namedExportsOrder,u as default,e as Идёт,r as Обычная,t as Один};
