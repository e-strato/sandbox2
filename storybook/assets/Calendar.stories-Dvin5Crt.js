import{j as e,r as u}from"./iframe-C-nnSbuy.js";import{D}from"./db-C0JPCiI4.js";import{t as h}from"./data-uayKAqwf.js";import{C as l,s as j,t as S}from"./Calendar-Dy0YDg9n.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1yvvs2yv.js";import"./GameIcon-C4kyj4hq.js";import"./data-CrYE8RqR.js";const n=m=>o=>e.jsx("div",{className:"eng-surface",style:{width:m,padding:16,background:"var(--w-page)"},children:e.jsx(o,{})}),V={title:"Движок/Турниры/Календарь/Calendar v12",component:l,parameters:{layout:"fullscreen"}};function d({mode:m}){const o=h().map(r=>({...r,game:"dota2"})),c={};for(const r of o)if(r.stages.length){const p=new Set;for(const i of r.stages)for(const y of j(i.from,i.to))p.add(y);c[r.id]=p}const[f,x]=u.useState(m),[g,w]=u.useState(null);return e.jsx(l,{rows:o,play:c,now:new Date(D().now()).toISOString().slice(0,10),color:S(o),perDay:{},mode:f,focus:null,dayOn:g,onDayClick:w,onMonth:()=>x("month")})}const t={name:"Месяц",render:()=>e.jsx(d,{mode:"month"}),decorators:[n(1040)]},a={name:"Год",render:()=>e.jsx(d,{mode:"year"}),decorators:[n(1040)]},s={name:"Телефон · месяц",render:()=>e.jsx(d,{mode:"month"}),decorators:[n(390)],parameters:{viewport:{defaultViewport:"m390"}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Месяц',
  render: () => <Demo mode="month" />,
  decorators: [box(1040)]
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Год',
  render: () => <Demo mode="year" />,
  decorators: [box(1040)]
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Телефон · месяц',
  render: () => <Demo mode="month" />,
  decorators: [box(390)],
  parameters: {
    viewport: {
      defaultViewport: 'm390'
    }
  }
}`,...s.parameters?.docs?.source}}};const _=["Месяц","Год","Телефон"];export{_ as __namedExportsOrder,V as default,a as Год,t as Месяц,s as Телефон};
