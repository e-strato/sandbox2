import{j as a}from"./iframe-oW9t6g_t.js";import{t as m}from"./storyArgs-Be_jXUa7.js";import{B as n}from"./Bracket-B-tx_J9l.js";import{D as i}from"./cases-demo-BuTDRWXa.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-BMrJdJ0d.js";import"./index-B73PWW5j.js";import"./Button-CDvGPhqd.js";import"./Icon-CK4Jw_kg.js";import"./EmptyState-AM03YAhf.js";import"./Skeleton-DpTh_mpN.js";import"./Widget-yolmre6i.js";import"./format-COz5OLWE.js";import"./db-Dse3CVJf.js";import"./data-Lg_Wq7dX.js";import"./state-DaSna9nF.js";import"./tour-D2tRy-Jj.js";import"./EntityTag-4t9lBSg0.js";import"./Avatar-BFNi_KI2.js";const{tour:p}=m,k={title:"Движок/Турнир/Сетка плей-офф/Bracket v3",component:n,parameters:{layout:"fullscreen",docs:{description:{component:"Сетка плей-офф v2 — буквы матчей и «откуда упала» (лаба bracket v9, дирижёр 18.11). Double elimination на 8 команд, из единой базы (голосовое 16.11, 26-12). Universe Ep. 7 — сыгран целиком, TI 2026 — идёт: полуфинал ВС в эфире, дальше пар ещё нет."}}},decorators:[s=>a.jsx("div",{style:{padding:20},children:a.jsx("div",{style:{width:"100%",maxWidth:1016},children:a.jsx(s,{})})})],argTypes:{tour:p}},r={name:"TI 2026 · идёт",args:{tour:"ti"}},e={name:"Карточка — ссылка на матч",args:{tour:"ti",matchHref:s=>"#match-"+s.letter}},t={name:"TI 2026 · команда снялась (тех. победа)",args:{tour:"ti",cases:i.tiPlayoffOut}},o={name:"Universe Ep. 7 · сыгран",args:{tour:"ep7"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Карточка — ссылка на матч',
  args: {
    tour: 'ti',
    matchHref: m => '#match-' + m.letter
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · команда снялась (тех. победа)',
  args: {
    tour: 'ti',
    cases: DEMO_CASES.tiPlayoffOut
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · сыгран',
  args: {
    tour: 'ep7'
  }
}`,...o.parameters?.docs?.source}}};const A=["TI","Ссылки","Снялась","Universe"];export{r as TI,o as Universe,A as __namedExportsOrder,k as default,t as Снялась,e as Ссылки};
