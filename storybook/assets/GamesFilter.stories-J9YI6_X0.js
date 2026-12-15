import{r as c,j as m}from"./iframe-ug78kZMs.js";import{G as n,s as p}from"./GamesFilter-DbQvZ522.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxwgExPT.js";import"./GameIcon-b2NpGAp2.js";import"./db-Dse3CVJf.js";import"./data-f4m4GVrm.js";const x={title:"Движок/Общие/Выбор игр/GamesFilter v1",component:n,tags:["no-figma"],argTypes:{className:{description:"Класс обёртки"}},parameters:{docs:{description:{component:`Выбор игр — мультивыбор дисциплин (лаба games-calendar v10–v11, GS-016, GS-080): «Все» + Dota 2, CS2, LoL; можно несколько, значок выбранной — цветом игры.
 Выбор общий на все страницы (games.ts, localStorage gs-games) — истории задают его при открытии. Стоит первым в фильтре «Матчей» и «Турниров».`}}}},o=a=>[t=>(c.useEffect(()=>p(a),[]),m.jsx(t,{}))],r={decorators:o([])},e={name:"Одна игра",decorators:o(["dota2"])},s={decorators:o(["cs2","lol"])};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  decorators: With([])
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Одна игра',
  decorators: With(['dota2'])
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: With(['cs2', 'lol'])
}`,...s.parameters?.docs?.source}}};const G=["Все","ОднаИгра","Несколько"];export{G as __namedExportsOrder,x as default,r as Все,s as Несколько,e as ОднаИгра};
