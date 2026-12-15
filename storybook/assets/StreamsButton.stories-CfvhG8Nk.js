import{S as o}from"./StreamsButton-d-0ydXlg.js";import"./iframe-DnMi1Vj5.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-DPY6D9e0.js";import"./Popover-Bmsj9KZd.js";import"./index-CrucK6o2.js";import"./Combination-DzPY7Uf9.js";import"./index-E8pSqFt1.js";import"./index-CHJzGuNc.js";const a=[{platform:"twitch",lang:"RU"},{platform:"twitch",lang:"EN"},{platform:"youtube",lang:"EN"},{platform:"kick",lang:"RU"}],g={title:"Ядро/Особые/Трансляции/StreamsButton v1",component:o,args:{list:[...a],live:!1},parameters:{docs:{description:{component:"Особый компонент «Трансляции» (DECISIONS 04.12): обложка матча и шапка страницы. Своя оболочка по сетке Button S, внутри атомы Icon и Popover."}}}},r={name:"Обычная"},e={name:"Идёт",args:{live:!0}},t={name:"Один канал",args:{list:[a[0]]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
