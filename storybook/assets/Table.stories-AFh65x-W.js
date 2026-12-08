import{j as e}from"./iframe-BXhhAlXp.js";import{T as d}from"./Table-CS61SY5y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-U2dOGBQV.js";/* empty css              */const u={title:"Ядро/Таблица/Оболочка/Table v2",component:d,parameters:{layout:"padded",docs:{description:{component:"Таблица v2 — оболочка: прокрутка вбок, прилипающая шапка, плотность (сверка ДС 07.12: своей истории не было). Ячейки и сборка — DataTable v5."}}},argTypes:{density:{control:"inline-radio",options:["compact","normal","comfy"]}}},i=[["Team Spirit","24","17","71%"],["PARIVISION","22","14","64%"],["Team Liquid","20","12","60%"],["Tundra","19","10","53%"]],s=e.jsxs(e.Fragment,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Команда"}),e.jsx("th",{children:"Карт"}),e.jsx("th",{children:"Побед"}),e.jsx("th",{children:"Винрейт"})]})}),e.jsx("tbody",{children:i.map(o=>e.jsx("tr",{children:o.map((t,c)=>e.jsx("td",{children:t},c))},o[0]))})]}),r={name:"Обычная",args:{label:"Команды",density:"normal",children:s}},n={name:"Плотная",args:{label:"Команды",density:"compact",children:s}},a={name:"Широкая — прокрутка вбок",args:{label:"Команды",minWidth:1400,children:s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Обычная',
  args: {
    label: 'Команды',
    density: 'normal',
    children: body
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Плотная',
  args: {
    label: 'Команды',
    density: 'compact',
    children: body
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Широкая — прокрутка вбок',
  args: {
    label: 'Команды',
    minWidth: 1400,
    children: body
  }
}`,...a.parameters?.docs?.source}}};const x=["Обычная","Плотная","Широкая"];export{x as __namedExportsOrder,u as default,r as Обычная,n as Плотная,a as Широкая};
