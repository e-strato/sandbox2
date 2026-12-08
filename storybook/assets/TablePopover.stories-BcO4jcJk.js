import{j as t}from"./iframe-BXhhAlXp.js";import{T as n}from"./TablePopover-CQ_ksNZE.js";import{B as o}from"./Button-BvWPUSwF.js";import"./preload-helper-PPVm8Dsz.js";import"./Popover-2RzdWtqY.js";import"./index-C1q2D4t8.js";import"./Icon-4Z-8llRr.js";const m={title:"Ядро/Особые/Всплывашка таблицы/TablePopover v1",component:n,parameters:{docs:{description:{component:"Особый компонент «Всплывашка таблицы» (DECISIONS 04.12): оболочка «Настроек таблицы» и «Фильтра таблицы»."}}}},e={args:{kind:"settings",defaultOpen:!0,label:"Настройки",trigger:t.jsx(o,{iconOnly:!0,icon:"settings","aria-label":"Настройки"}),children:"Колонки…"}},r={args:{kind:"filter",defaultOpen:!0,label:"Фильтр",trigger:t.jsx(o,{children:"Фильтр"}),children:"Итог · Герой…"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'settings',
    defaultOpen: true,
    label: 'Настройки',
    trigger: <Button iconOnly icon="settings" aria-label="Настройки" />,
    children: 'Колонки…'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'filter',
    defaultOpen: true,
    label: 'Фильтр',
    trigger: <Button>Фильтр</Button>,
    children: 'Итог · Герой…'
  }
}`,...r.parameters?.docs?.source}}};const u=["Настройки","Фильтр"];export{u as __namedExportsOrder,m as default,e as Настройки,r as Фильтр};
