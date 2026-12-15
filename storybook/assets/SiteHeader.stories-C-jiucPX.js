import{j as i,r as m}from"./iframe-DysenJnR.js";import{b as p}from"./SiteHeader-mZL5pkvd.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-CdMl9dhc.js";import"./index-Beu74ywm.js";import"./Avatar-BCjDTFbJ.js";import"./db-Dse3CVJf.js";import"./Icon-CTNc4azi.js";import"./Button-JBJ7lLU9.js";import"./Dialog-vEZkeH4E.js";import"./index-SNGhNFXx.js";import"./Combination-CCJAvBNi.js";import"./avatars-DSSCWyvV.js";import"./Flag-CBamvPd7.js";import"./MenuList-Cf5IxhSK.js";import"./Switch-D-Wk0oXL.js";import"./Popover-C-lDKQh1.js";import"./index-mwwnAhKV.js";import"./prefs-BHbN8el_.js";import"./SearchField-BVYVpgER.js";import"./data-18h13WW9.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DVewgneR.js";import"./EntityTag-CCTDHiF1.js";import"./Tooltip-Rh0zZbbw.js";import"./GameIcon-D9W4RMpB.js";import"./data-CZVQ4z4I.js";import"./format-COz5OLWE.js";const z={title:"Движок/Общие/Шапка сайта/SiteHeader v10",component:p,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:`v10: как v9, без «Dota 2 ⌄» — игры выбирает GamesFilter на страницах (лаба games-calendar v11, GS-016). Меню аватара — как v9 (MenuList v2 / Dialog / AvatarPicker). Вошёл — аватар → меню; гость — серый аватар → вход и язык в шапке.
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
