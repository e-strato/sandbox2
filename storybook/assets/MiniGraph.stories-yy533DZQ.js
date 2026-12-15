import{j as n}from"./iframe-Ms2K00ds.js";import{g as c}from"./goatscout-PCNmXBFG.js";import{M as d}from"./MiniGraph-BiLXtxIV.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-CILVzKW4.js";import"./MiniGraph-DgZmSjPV.js";function p({fixture:o}){const r=c(o).s?.map;if(!r?.gold.known)return n.jsx("p",{children:"В снимке нет точек золота"});const i=r.events.filter(e=>e.kind==="tower"||e.kind==="rax"||e.kind==="rosh").map(e=>({id:e.id,clock:e.clock,kind:e.kind,top:e.team===r.sides.radiant,title:e.kind}));return n.jsx("div",{style:{width:320,height:180},children:n.jsx(d,{points:r.gold.value.map(e=>({clock:e.clock,lead:e.radiantLead})),clock:r.clock.known?r.clock.value:0,topSide:"radiant",events:i})})}const x={title:"Движок/Расписание/Карточка матча/MiniGraph v3",component:p,tags:["no-figma"],argTypes:{fixture:{control:"select",options:["lead_flip","event_feed","partial_stats","live_after_event"]}}},a={name:"Смена перевеса",args:{fixture:"lead_flip"}},t={name:"Башни, бараки, Рошан",args:{fixture:"event_feed"}},s={name:"Точки с неровным шагом (0, 60, 61 с)",args:{fixture:"partial_stats"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    fixture: 'lead_flip'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Башни, бараки, Рошан',
  args: {
    fixture: 'event_feed'
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Точки с неровным шагом (0, 60, 61 с)',
  args: {
    fixture: 'partial_stats'
  }
}`,...s.parameters?.docs?.source}}};const _=["СменаПеревеса","СоСобытиями","НеровныйШаг"];export{_ as __namedExportsOrder,x as default,s as НеровныйШаг,a as СменаПеревеса,t as СоСобытиями};
