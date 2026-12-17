import{j as i,r as m}from"./iframe-BX3W1Ymh.js";import{S as p}from"./SiteHeader-UBt5xXmZ.js";import"./preload-helper-PPVm8Dsz.js";import"./Menu-DzKQ6zSn.js";import"./SiteHeader-BgLJUhbI.js";import"./index-CHGIE7bb.js";import"./Avatar-7MVWDeaq.js";import"./db-Dse3CVJf.js";import"./Icon-B0Zp2oE9.js";import"./Button-DZIhAVyO.js";import"./Dialog-55NJlFy_.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./avatars--evf9Pm0.js";import"./Flag-CoeqIEJB.js";import"./MenuList-C86UWW15.js";import"./Switch-CxqtKl80.js";import"./Popover-Cxx0Bzt5.js";import"./index-DYq0yJhG.js";import"./prefs-T7GKw_48.js";import"./SearchField-r7r7lvTr.js";import"./data-kVFK5hwZ.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DhPA9hIB.js";import"./EntityTag-Dkxw51u7.js";import"./Tooltip-c68ZNoVT.js";import"./GameIcon-D42V6V5j.js";import"./data-D6Hu7dZN.js";import"./format-COz5OLWE.js";const B={title:"Движок/Общие/Шапка сайта/SiteHeader v11",component:p,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:`v10: как v9, без «Dota 2 ⌄» — игры выбирает GamesFilter на страницах (лаба games-calendar v11, GS-016). Меню аватара — как v9 (MenuList v2 / Dialog / AvatarPicker). Вошёл — аватар → меню; гость — серый аватар → вход и язык в шапке.
 «Меню открыто» и «Гость · меню» открывают меню сами после загрузки. Ширина — как на страницах лабы при окне 1440: 1376`}}},decorators:[s=>i.jsx("div",{style:{width:1376,minHeight:360,margin:"0 var(--space-32)"},children:i.jsx(s,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes",""],description:"Раздел, где стоит страница"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар и меню; гость — серый аватар, «Войти через Telegram», язык в шапке"},ticker:{control:"boolean",description:"Бегущая строка матчей"},onLogin:{description:"Нажали «Войти через Telegram»; не задан — шапка сама переключит вид"},onLogout:{description:"Нажали «Выйти»; не задан — шапка сама переключит вид"}}},n=s=>(m.useEffect(()=>{const c=setTimeout(()=>document.querySelector(".site-header-avatar")?.click(),400);return()=>clearTimeout(c)},[]),i.jsx(s,{})),e={args:{active:"matches",viewer:"in"}},r={name:"Меню открыто",args:{active:"matches",viewer:"in"},decorators:[n]},t={args:{active:"matches",viewer:"guest"}},a={name:"Гость · меню",args:{active:"matches",viewer:"guest"},decorators:[n]},o={name:"Без строки матчей",args:{active:"matches",viewer:"in",ticker:!1}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Меню открыто',
  args: {
    active: 'matches',
    viewer: 'in'
  },
  decorators: [Open]
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Гость · меню',
  args: {
    active: 'matches',
    viewer: 'guest'
  },
  decorators: [Open]
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Без строки матчей',
  args: {
    active: 'matches',
    viewer: 'in',
    ticker: false
  }
}`,...o.parameters?.docs?.source}}};const C=["Вошёл","МенюОткрыто","Гость","ГостьМеню","БезСтроки"];export{C as __namedExportsOrder,B as default,o as БезСтроки,e as Вошёл,t as Гость,a as ГостьМеню,r as МенюОткрыто};
