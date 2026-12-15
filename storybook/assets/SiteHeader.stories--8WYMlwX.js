import{j as n}from"./iframe-DysenJnR.js";import{S as c}from"./SiteHeader-CQneeiP_.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-BCjDTFbJ.js";import"./db-Dse3CVJf.js";import"./Icon-CTNc4azi.js";import"./Button-JBJ7lLU9.js";import"./Popover-C-lDKQh1.js";import"./index-SNGhNFXx.js";import"./Combination-CCJAvBNi.js";import"./index-mwwnAhKV.js";import"./SearchField-BVYVpgER.js";import"./index-Beu74ywm.js";import"./TeamLogo-DksvxhSm.js";import"./format-COz5OLWE.js";import"./data-18h13WW9.js";import"./data-CZVQ4z4I.js";import"./mark-white-DDnwkuNo.js";/* empty css                   *//* empty css                   *//* empty css                   */const P={title:"Движок/Общие/Шапка сайта/SiteHeader v3",component:c,parameters:{layout:"fullscreen",docs:{description:{component:"Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376"}}},decorators:[i=>n.jsx("div",{style:{width:1376,margin:"0 32px"},children:n.jsx(i,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes",""],description:"Раздел, где стоит страница: матч — «Матчи», турнир — «Турниры»"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},avatar:{description:"Картинка аватара (путь в базе лабы)"},onNavigate:{description:"Нажали раздел"},onHome:{description:"Нажали лого"},onSearch:{description:"Нажали поиск"},onLogin:{description:"Нажали «Войти»"},onProfile:{description:"Нажали аватар"}}},e={args:{active:"matches",viewer:"in"}},r={args:{active:"matches",viewer:"guest"}},a={name:"Страница матча",args:{active:"matches"}},t={name:"Страница турнира",args:{active:"tournaments"}},s={name:"Непрочитанное · 2",args:{active:"matches",unread:2}},o={name:"Нет идущих матчей",args:{active:"teams",live:[]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Страница матча',
  args: {
    active: 'matches'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Страница турнира',
  args: {
    active: 'tournaments'
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Непрочитанное · 2',
  args: {
    active: 'matches',
    unread: 2
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Нет идущих матчей',
  args: {
    active: 'teams',
    live: []
  }
}`,...o.parameters?.docs?.source}}};const R=["Вошёл","Гость","Матч","Турнир","Непрочитанное","БезLive"];export{R as __namedExportsOrder,P as default,o as БезLive,e as Вошёл,r as Гость,a as Матч,s as Непрочитанное,t as Турнир};
