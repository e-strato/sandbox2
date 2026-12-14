import{j as a}from"./iframe-DR1nMtnk.js";import{s as m}from"./WidgetStatus-DhqTLsft.js";import{M as e}from"./MatchColumns-CXtX2TEL.js";import{a as n}from"./view-1JJasoBr.js";import{n as c}from"./news-C7AdRoBv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B73PWW5j.js";import"./Button-D9-UgcB_.js";import"./Icon-CPBztP-D.js";import"./EmptyState-eok0KMRR.js";import"./Skeleton-BFZMcAo_.js";import"./NewsRow-BikkLrjz.js";import"./TierTag-Cbd30oWr.js";import"./Title-H6xbJWq9.js";import"./db-Dse3CVJf.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
