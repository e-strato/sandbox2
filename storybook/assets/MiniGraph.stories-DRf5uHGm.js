import{j as s}from"./iframe-BX3W1Ymh.js";import{b as c}from"./goatscout-DlAfH50c.js";import{M as p}from"./MiniGraph-CusV98tF.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./Icon-B0Zp2oE9.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CTN3p1Mm.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./LinePath-YVVT0c-W.js";function m({fixture:n}){const r=c(n).s?.map;if(!r?.gold.known)return s.jsx("p",{children:"В снимке нет точек золота"});const i=r.events.filter(e=>e.kind==="tower"||e.kind==="rax"||e.kind==="rosh").map(e=>({id:e.id,clock:e.clock,kind:e.kind,top:e.team===r.sides.radiant,title:e.kind}));return s.jsx("div",{style:{width:320,height:180},children:s.jsx(p,{points:r.gold.value.map(e=>({clock:e.clock,lead:e.radiantLead})),clock:r.clock.known?r.clock.value:0,topSide:"radiant",events:i})})}const S={title:"Движок/Расписание/Карточка матча/MiniGraph v3",component:m,tags:["no-figma"],argTypes:{fixture:{control:"select",options:["lead_flip","event_feed","partial_stats","live_after_event"]}}},t={name:"Смена перевеса",args:{fixture:"lead_flip"}},a={name:"Башни, бараки, Рошан",args:{fixture:"event_feed"}},o={name:"Точки с неровным шагом (0, 60, 61 с)",args:{fixture:"partial_stats"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Смена перевеса',
  args: {
    fixture: 'lead_flip'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Башни, бараки, Рошан',
  args: {
    fixture: 'event_feed'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Точки с неровным шагом (0, 60, 61 с)',
  args: {
    fixture: 'partial_stats'
  }
}`,...o.parameters?.docs?.source}}};const w=["СменаПеревеса","СоСобытиями","НеровныйШаг"];export{w as __namedExportsOrder,S as default,o as НеровныйШаг,t as СменаПеревеса,a as СоСобытиями};
