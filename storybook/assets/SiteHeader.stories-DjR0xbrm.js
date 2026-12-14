import{j as i,r as m}from"./iframe-B7-ZZJ0k.js";import{b as p}from"./SiteHeader-CPSMDZLd.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-DHxzgxRw.js";import"./index-B73PWW5j.js";import"./Avatar-m0XJNG1_.js";import"./db-Dse3CVJf.js";import"./Icon-2fRG_IWn.js";import"./Button-BGw9Erzn.js";import"./Dialog-Cqh86ihh.js";import"./index-Dy_kLNMb.js";import"./Combination-Bx6DxT1w.js";import"./avatars-ikG9pAwb.js";import"./Flag-DKyP3qIg.js";import"./MenuList-BYizCyEt.js";import"./Switch-Bn4We0fZ.js";import"./Popover-GUsEkXrM.js";import"./index-DBeCjeY7.js";import"./prefs-DQYS-JGg.js";import"./SearchField-D0-Bu2VM.js";import"./data-DRksWldq.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-Bur5S635.js";import"./EntityTag-VZwiK6Ys.js";import"./Tooltip-B-Kyr4Xx.js";import"./GameIcon-CIjwlP_3.js";import"./data-D6kop8ZE.js";import"./format-COz5OLWE.js";const z={title:"Движок/Общие/Шапка сайта/SiteHeader v10",component:p,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:`v10: как v9, без «Dota 2 ⌄» — игры выбирает GamesFilter на страницах (лаба games-calendar v11, GS-016). Меню аватара — как v9 (MenuList v2 / Dialog / AvatarPicker). Вошёл — аватар → меню; гость — серый аватар → вход и язык в шапке.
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
}`,...o.parameters?.docs?.source}}};const B=["Вошёл","МенюОткрыто","Гость","ГостьМеню","БезСтроки"];export{B as __namedExportsOrder,z as default,o as БезСтроки,e as Вошёл,t as Гость,a as ГостьМеню,r as МенюОткрыто};
