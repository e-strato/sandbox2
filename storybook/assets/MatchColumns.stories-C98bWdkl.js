import{j as a}from"./iframe-Ms2K00ds.js";import{s as m}from"./WidgetStatus-NEi8OY4Y.js";import{M as e}from"./MatchColumns-CtyT-f3a.js";import{a as n}from"./view-CsgJThXL.js";import{n as c}from"./news-BZljWDwL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./Button-MruS5rfx.js";import"./Icon-CILVzKW4.js";import"./EmptyState-B1EvFCsw.js";import"./Skeleton-BFuVOhJQ.js";import"./NewsRow-Dm-ZAJ3R.js";import"./TierTag-BLawnc2y.js";import"./Title-BM4JtDNK.js";import"./db-Dse3CVJf.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
