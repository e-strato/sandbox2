import{j as a}from"./iframe-C-nnSbuy.js";import{s as m}from"./WidgetStatus-DvIRgb0J.js";import{M as e}from"./MatchColumns-BXGVaFzE.js";import{a as n}from"./view-CI_j_jyn.js";import{n as c}from"./news-DBeA1gX2.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1yvvs2yv.js";import"./Button-DHGH5UeA.js";import"./Icon-CIoNk9R2.js";import"./EmptyState-CAbqIZYK.js";import"./Skeleton-Bgc5mN6m.js";import"./NewsRow-ak7j0Q8w.js";import"./TierTag-DZVPJALZ.js";import"./Title-Czjj14lL.js";import"./db-C0JPCiI4.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
