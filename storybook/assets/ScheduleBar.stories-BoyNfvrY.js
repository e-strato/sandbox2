import{j as t,r as m}from"./iframe-C-nnSbuy.js";import{a as v,b,l as h,t as p}from"./data-CrYE8RqR.js";import{S as i}from"./ScheduleBar-BoFPSAdz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1yvvs2yv.js";import"./db-C0JPCiI4.js";import"./Segment-BYRCYPjU.js";import"./GameIcon-C4kyj4hq.js";import"./TourCards-D95Chc9N.js";import"./TierTag-DZVPJALZ.js";const c=o=>e=>t.jsx("div",{className:"eng-surface",style:{width:o,padding:16,background:"var(--w-page)"},children:t.jsx(e,{})}),O={tags:["deprecated"],title:"Движок/Расписание/Панель/ScheduleBar v2",component:i,parameters:{layout:"fullscreen"}},w=()=>{const o=v();return b().map(e=>({...e,n:h(o.filter(r=>r.tour===e.id),"soon","ok").length})).filter(e=>e.n>0||e.state!=="done").sort((e,r)=>+(r.state==="live")-+(e.state==="live")||p(e)-p(r)||e.from.localeCompare(r.from))};function d({more:o}){const e=w(),[r,l]=m.useState(["dota2"]),[u,x]=m.useState("soon"),[f,g]=m.useState("all");return t.jsx(i,{games:r,onGames:l,tab:u,counts:{live:2,soon:18,done:42},onTab:x,tours:o?e.slice(0,3):e,more:o,tour:f,onTour:g,total:e.reduce((S,j)=>S+j.n,0)})}const s={name:"Компьютер",render:()=>t.jsx(d,{}),decorators:[c(1040)]},a={name:"Турниры не влезли — «ещё»",render:()=>t.jsx(d,{more:5}),decorators:[c(1040)]},n={name:"Телефон",render:()=>t.jsx(d,{}),decorators:[c(390)],parameters:{viewport:{defaultViewport:"m390"}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Компьютер',
  render: () => <Demo />,
  decorators: [box(1040)]
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Турниры не влезли — «ещё»',
  render: () => <Demo more={5} />,
  decorators: [box(1040)]
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Телефон',
  render: () => <Demo />,
  decorators: [box(390)],
  parameters: {
    viewport: {
      defaultViewport: 'm390'
    }
  }
}`,...n.parameters?.docs?.source}}};const _=["Компьютер","Ещё","Телефон"];export{_ as __namedExportsOrder,O as default,a as Ещё,s as Компьютер,n as Телефон};
