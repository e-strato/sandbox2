import{j as r,r as g}from"./iframe-DysenJnR.js";import{D as v}from"./db-Dse3CVJf.js";import{t as x}from"./data-4GME8f2e.js";import{C as h,s as C,g as b}from"./Calendar-DIeBPO81.js";import{B as M}from"./Button-JBJ7lLU9.js";import{t as O}from"./index-Beu74ywm.js";import"./preload-helper-PPVm8Dsz.js";import"./GameIcon-D9W4RMpB.js";import"./data-CZVQ4z4I.js";import"./Calendar-D8A_wITw.js";import"./Icon-CTNc4azi.js";const d=o=>e=>r.jsx("div",{className:"eng-surface",style:{width:o,padding:"var(--space-16)",background:"var(--w-page)"},children:r.jsx(e,{})}),Z={title:"Движок/Турниры/Календарь/Calendar v13",component:h,tags:["no-figma"],parameters:{layout:"fullscreen"}},B=()=>new Date(v().now()).toISOString().slice(0,10),E=o=>{const e=new Date(o.slice(0,7)+"-01T00:00:00Z");return e.setUTCMonth(e.getUTCMonth()-1),e.toISOString().slice(0,7)},T=o=>["cs2","lol"].map((e,t)=>({...x()[0],id:"ex-"+e,name:e==="cs2"?"CS2 Major":"LCK Summer",short:e==="cs2"?"CS2 Major":"LCK Summer",game:e,tier:t+1,logo:void 0,stages:[],from:o,to:o.slice(0,8)+"28",page:!1}));function p({mode:o,top:e}){const t=B(),i=[...x().map(s=>({...s,game:"dota2"})),...T(t)],l={};for(const s of i)if(s.stages.length){const u=new Set;for(const f of s.stages)for(const j of C(f.from,f.to))u.add(j);l[s.id]=u}const[S,w]=g.useState(o),[y,D]=g.useState(null);return r.jsx(h,{rows:i,play:l,now:t,color:b(i),start:E(t),top:e?r.jsx(M,{variant:"secondary",size:"l",iconStart:"chevron-up",style:{width:"100%",marginBottom:"var(--layout-widget-gap)"},children:O("pages:tours.pastShow")}):void 0,perDay:{},mode:S,focus:null,dayOn:y,onDayClick:D,onMonth:()=>w("month")})}const a={name:"Месяц",render:()=>r.jsx(p,{mode:"month"}),decorators:[d(1040)]},m={name:"Месяц · над прошлым месяцем — кнопка (пролистай вверх)",render:()=>r.jsx(p,{mode:"month",top:!0}),decorators:[d(1040)]},n={name:"Год",render:()=>r.jsx(p,{mode:"year"}),decorators:[d(1040)]},c={name:"Телефон · месяц",render:()=>r.jsx(p,{mode:"month"}),decorators:[d(390)],parameters:{viewport:{defaultViewport:"m390"}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Месяц',
  render: () => <Demo mode="month" />,
  decorators: [box(1040)]
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Месяц · над прошлым месяцем — кнопка (пролистай вверх)',
  render: () => <Demo mode="month" top />,
  decorators: [box(1040)]
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Год',
  render: () => <Demo mode="year" />,
  decorators: [box(1040)]
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Телефон · месяц',
  render: () => <Demo mode="month" />,
  decorators: [box(390)],
  parameters: {
    viewport: {
      defaultViewport: 'm390'
    }
  }
}`,...c.parameters?.docs?.source}}};const q=["Месяц","Сверху","Год","Телефон"];export{q as __namedExportsOrder,Z as default,n as Год,a as Месяц,m as Сверху,c as Телефон};
