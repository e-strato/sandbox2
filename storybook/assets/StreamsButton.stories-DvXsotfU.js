import{S as o}from"./StreamsButton-DaKwF_NJ.js";import"./iframe-BX3W1Ymh.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-B0Zp2oE9.js";import"./Popover-Cxx0Bzt5.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./index-DYq0yJhG.js";import"./index-CHGIE7bb.js";const a=[{platform:"twitch",lang:"RU"},{platform:"twitch",lang:"EN"},{platform:"youtube",lang:"EN"},{platform:"kick",lang:"RU"}],g={title:"Ядро/Особые/Трансляции/StreamsButton v1",component:o,args:{list:[...a],live:!1},parameters:{docs:{description:{component:"Особый компонент «Трансляции» (DECISIONS 04.12): обложка матча и шапка страницы. Своя оболочка по сетке Button S, внутри атомы Icon и Popover."}}}},r={name:"Обычная"},e={name:"Идёт",args:{live:!0}},t={name:"Один канал",args:{list:[a[0]]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const S=["Обычная","Идёт","Один"];export{S as __namedExportsOrder,g as default,e as Идёт,r as Обычная,t as Один};
