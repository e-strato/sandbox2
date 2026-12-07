import{j as e}from"./iframe-QKJCmgoX.js";import{s as c}from"./storyArgs-Dip-X86f.js";import{T as d}from"./TeamLogo-BOzkyd_4.js";import{P as g}from"./PlayerPhoto-DuJjTIVh.js";import{h as v}from"./heroImg-BLVE_N0p.js";import{s as y}from"./stats-C5Wtntp5.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-MtXzHTCh.js";import"./db-C0JPCiI4.js";import"./Icon-ps1gFHf-.js";import"./format-CX8-8sml.js";import"./gold-DgFad3K0.js";import"./index-Bzw9eapr.js";import"./refs-jDo2IhOK.js";function p({state:l="pre0",data:u=y(l)}){return e.jsx("section",{className:"st-lineups",children:e.jsxs("div",{className:"st-lineups__in",children:[e.jsxs("div",{className:"st-lineups__hd",children:[e.jsx("b",{children:u.title}),e.jsx("small",{children:u.sub})]}),e.jsx("div",{className:"st-lineups__cols",children:u.cols.map(s=>e.jsxs("div",{children:[e.jsxs("div",{className:"st-lineups__team",children:[e.jsx(d,{team:s.team,size:20}),e.jsx("b",{children:s.name})]}),s.rows.map(r=>e.jsxs("div",{className:"st-lineups__row",children:[e.jsx(g,{player:r.player,size:40,radius:8,pos:r.pos}),e.jsx("b",{children:r.nick}),e.jsxs("span",{className:"st-lineups__hero"+(r.top?" is-top":""),title:r.title,children:[e.jsx("img",{src:v(r.hero),alt:"",title:r.heroName}),e.jsx("span",{children:r.heroName}),e.jsx("b",{className:"num",children:r.value})]})]},r.player))]},s.team))})]})})}p.__docgenInfo={description:"«Составы» — ожидаемые пятёрки двух команд: фото с позицией, ник, главный герой до матча и сколько карт на нём выиграно (лаба w-preview-2 + w-stats). Подсказка героя — при наведении.",methods:[],displayName:"Lineups",props:{state:{required:!1,tsType:{name:"union",raw:"'pre0' | 'draft' | 'pre' | 'live12' | 'live' | 'post'",elements:[{name:"literal",value:"'pre0'"},{name:"literal",value:"'draft'"},{name:"literal",value:"'pre'"},{name:"literal",value:"'live12'"},{name:"literal",value:"'live'"},{name:"literal",value:"'post'"}]},description:"состояние матча — данные по нему",defaultValue:{value:"'pre0'",computed:!1}},data:{required:!1,tsType:{name:"signature",type:"object",raw:"{ title: string; sub: string; cols: { team: number; name: string; rows: LineupRow[] }[] }",signature:{properties:[{key:"title",value:{name:"string",required:!0}},{key:"sub",value:{name:"string",required:!0}},{key:"cols",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ team: number; name: string; rows: LineupRow[] }",signature:{properties:[{key:"team",value:{name:"number",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"rows",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ /** id игрока в базе */ player: string; pos: number; nick: string; hero: string; heroName: string; value: string; title: string; top: boolean }",signature:{properties:[{key:"player",value:{name:"string",required:!0},description:"id игрока в базе"},{key:"pos",value:{name:"number",required:!0}},{key:"nick",value:{name:"string",required:!0}},{key:"hero",value:{name:"string",required:!0}},{key:"heroName",value:{name:"string",required:!0}},{key:"value",value:{name:"string",required:!0}},{key:"title",value:{name:"string",required:!0}},{key:"top",value:{name:"boolean",required:!0}}]}}],raw:"LineupRow[]",required:!0}}]}}],raw:"{ team: number; name: string; rows: LineupRow[] }[]",required:!0}}]}},description:"",defaultValue:{value:"statsLineups(state)",computed:!0}}}};const A={title:"Сайт/Матч/Статистика/Составы/Lineups v1",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"«Составы» — во всех состояниях: до матча, идёт, после — свои команды"}}},argTypes:{state:c(),data:{control:!1,description:"Данные блока; нет — по состоянию (statsLineups)"}},decorators:[l=>e.jsx("div",{style:{width:1040,background:"var(--w-bg)"},children:e.jsx(l,{})})]},a={name:"До матча",args:{state:"pre0"}},t={args:{state:"draft"}},n={name:"Пики готовы",args:{state:"pre"}},i={name:"Первые 12′",args:{state:"live12"}},o={args:{state:"live"}},m={args:{state:"post"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...m.parameters?.docs?.source}}};const P=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После"];export{o as Live,P as __namedExportsOrder,A as default,a as ДоМатча,t as Драфт,i as Первые12,n as ПикиГотовы,m as После};
