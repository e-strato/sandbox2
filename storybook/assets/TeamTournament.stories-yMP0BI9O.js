import{j as t}from"./iframe-C-nnSbuy.js";import{t as o}from"./data-DPz0HCYi.js";import{T as a}from"./TeamTournament-Cq9Bagrm.js";const m={title:"Движок/Команда/Турнир/TeamTournament v2",component:a,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница команды движка (концепт) — «Турнир». Стоит на странице команды v1. Команды — TI 2026 из базы."}}},decorators:[s=>t.jsx("div",{className:"eng-surface",style:{padding:20,width:320},children:t.jsx(s,{})})]},e={name:"Team Spirit · идёт матч",render:()=>t.jsx(a,{t:o("team-spirit")})},r={name:"Team Liquid",render:()=>t.jsx(a,{t:o("team-liquid")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Team Spirit · идёт матч',
  render: () => <TeamTournament t={team('team-spirit')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Team Liquid',
  render: () => <TeamTournament t={team('team-liquid')} />
}`,...r.parameters?.docs?.source}}};const n=["Spirit","Liquid"],p=Object.freeze(Object.defineProperty({__proto__:null,Liquid:r,Spirit:e,__namedExportsOrder:n,default:m},Symbol.toStringTag,{value:"Module"}));export{p as _};
