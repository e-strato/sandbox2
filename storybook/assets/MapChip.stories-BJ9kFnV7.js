import{j as n}from"./iframe-BXhhAlXp.js";import{a as c}from"./Icon-4Z-8llRr.js";import{M as i}from"./MapChip-BrZCnh_Y.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Ядро/Атомы/Метка карты/MapChip v1",component:i,argTypes:{live:{description:"Идёт сейчас — мигающая точка"},tone:{control:"inline-radio",options:[void 0,"warn","bad","on"],description:"Тон особого случая"},icon:{control:!1},children:{description:"Текст метки"}}},r={args:{live:!0,children:"Map 2"}},e={args:{children:"Map 3"}},a={args:{icon:n.jsx(c,{name:"calendar",size:14}),children:"Вс, 23 августа"}},s={args:{tone:"warn",icon:n.jsx(c,{name:"hourglass",size:14}),children:"Задержка"}},o={args:{tone:"bad",icon:n.jsx(c,{name:"cancel",size:14}),children:"Отменён"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    live: true,
    children: 'Map 2'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Map 3'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <Icon name="calendar" size={14} />,
    children: 'Вс, 23 августа'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'warn',
    icon: <Icon name="hourglass" size={14} />,
    children: 'Задержка'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'bad',
    icon: <Icon name="cancel" size={14} />,
    children: 'Отменён'
  }
}`,...o.parameters?.docs?.source}}};const u=["Идёт","Карта","Дата","Задержка","Отменён"];export{u as __namedExportsOrder,l as default,a as Дата,s as Задержка,r as Идёт,e as Карта,o as Отменён};
