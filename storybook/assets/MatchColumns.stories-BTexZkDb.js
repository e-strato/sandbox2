import{j as a}from"./iframe-fmzzQ2rf.js";import{s as m}from"./WidgetStatus-Ceuusp9e.js";import{M as e}from"./MatchColumns-DxcRXLd6.js";import{a as n}from"./view-CBIWgITt.js";import{n as c}from"./news-D67T1AJm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dk_Mx5ZM.js";import"./Button-4wDSIZPH.js";import"./Icon-BzWSDP-r.js";import"./EmptyState-DJQga4Vj.js";import"./Skeleton-CYhFmsy9.js";import"./NewsRow-DhMvkZMu.js";import"./TierTag-C4aMT7wB.js";import"./Title-BdgeGa6m.js";import"./db-Dse3CVJf.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <MatchColumns columns={matchColumns(newsData().MM.find(m => m.state === 'live')!)} />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...o.parameters?.docs?.source}}};const D=["Обычные","Загрузка","Ошибка"];export{D as __namedExportsOrder,S as default,s as Загрузка,r as Обычные,o as Ошибка};
