import{t as s}from"./storyArgs-DNLIZoJj.js";import{T as a}from"./Ticker-BYLt54Cd.js";import"./WidgetStatus-CB_U2h4s.js";import"./iframe-B7-ZZJ0k.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B73PWW5j.js";import"./Button-BGw9Erzn.js";import"./Icon-2fRG_IWn.js";import"./EmptyState-DfzyXfXK.js";import"./Skeleton-BXC91rJr.js";import"./db-Dse3CVJf.js";import"./format-COz5OLWE.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./state-DaSna9nF.js";const{tour:m}=s,S={tags:["deprecated"],title:"Движок/Турнир/Бегущая строка/Ticker v1",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"‼️ Устарело (07.12): на страницах сайта не стоит — архив.  Бегущая строка матчей турнира — под верхним меню, во всю ширину, текстом (созвон 20.11, 85-24). Навёл — встала. Стоит на странице турнира v5."}}},argTypes:{tour:m}},r={name:"TI 2026 · идёт",args:{tour:"ti"}},e={name:"Universe Ep. 7 · прошёл",args:{tour:"ep7"}},o={name:"Матч — ссылка",args:{tour:"ti",matchHref:t=>"#"+t.id}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · прошёл',
  args: {
    tour: 'ep7'
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Матч — ссылка',
  args: {
    tour: 'ti',
    matchHref: m => '#' + m.id
  }
}`,...o.parameters?.docs?.source}}};const h=["TI","Universe","Ссылки"];export{r as TI,e as Universe,h as __namedExportsOrder,S as default,o as Ссылки};
