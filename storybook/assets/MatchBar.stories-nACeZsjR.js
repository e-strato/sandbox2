import{j as t}from"./iframe-DysenJnR.js";import{s as c}from"./WidgetStatus-C4kMwXDf.js";import{M as e}from"./MatchBar-D7hLllXB.js";import{n}from"./news-Ckikb_84.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Beu74ywm.js";import"./Button-JBJ7lLU9.js";import"./Icon-CTNc4azi.js";import"./EmptyState-BR21GLwO.js";import"./Skeleton-_Es4jiVJ.js";import"./db-Dse3CVJf.js";const j={title:"Сайт/Новости/Строка матчей/MatchBar v1",component:e,parameters:{layout:"fullscreen"},args:{matches:[]},argTypes:{matches:{description:"Матчи дня (идут и скоро): лого, команды, счёт live или время"},onPick:{description:"Нажали на матч — фильтр новостей по нему"},...c}},r={render:()=>t.jsx(e,{matches:n().MM,onPick:o=>console.log("матч",o)})},s={args:{status:"loading"}},a={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <MatchBar matches={newsData().MM} onPick={id => console.log('матч', id)} />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...a.parameters?.docs?.source}}};const k=["Обычная","Загрузка","Ошибка"];export{k as __namedExportsOrder,j as default,s as Загрузка,r as Обычная,a as Ошибка};
