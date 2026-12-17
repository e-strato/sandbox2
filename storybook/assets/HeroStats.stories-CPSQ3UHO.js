import{j as n}from"./iframe-BX3W1Ymh.js";import{t as i}from"./storyArgs-BFQF_u5Q.js";import{H as c}from"./HeroStats--ILq3dGn.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-BGTeA8_5.js";import"./index-CHGIE7bb.js";import"./Button-DZIhAVyO.js";import"./Icon-B0Zp2oE9.js";import"./EmptyState-vF4mCw2S.js";import"./Skeleton-CsRDXq_3.js";import"./HeroIcon-B1UU-bNi.js";import"./db-Dse3CVJf.js";import"./Position-vVanCGRg.js";import"./Widget-dP5_ELBX.js";import"./heroes-Br1wdnMW.js";import"./state-DpwQImHn.js";const{tour:m,status:d,onRetry:u}=i,R={title:"Сайт/Турнир/Статистика героев/HeroStats v2",tags:["deprecated"],component:c,parameters:{layout:"fullscreen",docs:{description:{component:"⚠️ Устарело (дирижёр 17.11) → Ядро/Таблица/DataTable v4 (пример «Статистика героев»). Не использовать в новых страницах."}}},decorators:[p=>n.jsx("div",{style:{padding:20},children:n.jsx("div",{style:{width:1016},children:n.jsx(p,{})})})],argTypes:{tour:m,status:d,onRetry:u,sort:{control:"select",options:["n","p","pv","pwr","pt","r","rv","rwr","d","dv","dwr","b","bt","pb","pbt"],description:"Колонка сортировки при открытии: n — герой, p* — пики, r* — Radiant, d* — Dire, b* — баны, pb* — пик + бан (по умолчанию pb)"},dir:{control:"inline-radio",options:[-1,1],description:"Направление: −1 — по убыванию (по умолчанию), 1 — по возрастанию"}}},r={name:"Universe Ep. 7",args:{tour:"ep7"}},e={name:"TI 2026",args:{tour:"ti"}},s={name:"Сортировка: пики",args:{tour:"ep7",sort:"p"}},t={name:"Сортировка: герой А–Я",args:{tour:"ep7",sort:"n",dir:1}},o={args:{tour:"ti",status:"loading"}},a={args:{tour:"ti",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7',
  args: {
    tour: 'ep7'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026',
  args: {
    tour: 'ti'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка: пики',
  args: {
    tour: 'ep7',
    sort: 'p'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка: герой А–Я',
  args: {
    tour: 'ep7',
    sort: 'n',
    dir: 1
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'loading'
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'error'
  }
}`,...a.parameters?.docs?.source}}};const D=["Universe","TI","ПоПикам","ПоИмени","Загрузка","Ошибка"];export{e as TI,r as Universe,D as __namedExportsOrder,R as default,o as Загрузка,a as Ошибка,t as ПоИмени,s as ПоПикам};
