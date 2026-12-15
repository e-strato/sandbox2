import{j as a}from"./iframe-ug78kZMs.js";import{s as m}from"./WidgetStatus-Bv9LAQ8Q.js";import{M as e}from"./MatchColumns-dTwQsvbD.js";import{a as n}from"./view-B20vRFlL.js";import{n as c}from"./news-CyOXRR_w.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxwgExPT.js";import"./Button-fzEa0qAy.js";import"./Icon-CnczHc2c.js";import"./EmptyState-Dik_lvIE.js";import"./Skeleton-D3aapdSd.js";import"./NewsRow-C6Oij9ky.js";import"./TierTag-D_WGzmhh.js";import"./Title-C7Iy0FPK.js";import"./db-Dse3CVJf.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
