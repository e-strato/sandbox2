import{j as r,r as n}from"./iframe-C-nnSbuy.js";import{F as t}from"./Flash-QiQJ7JTe.js";import"./preload-helper-PPVm8Dsz.js";function m({tone:e}){const[c,d]=n.useState(1);return n.useEffect(()=>{const i=setInterval(()=>d(p=>p+1),2e3);return()=>clearInterval(i)},[]),r.jsxs("div",{style:{position:"relative",display:"grid",placeItems:"center",width:96,height:72,borderRadius:"var(--radius-card)",background:"var(--c-surface)",color:"var(--c-text-2)",font:"var(--metric-s)",overflow:"hidden"},children:[r.jsx(t,{tone:e},c),e==="gold"?"+7.6k":e==="up"?"15":"✕"]})}const v={title:"Ядро/Атомы/Вспышка/Flash v1",component:t,tags:["no-figma"],argTypes:{tone:{control:"inline-radio",options:["gold","up","down"]}},render:e=>r.jsx(m,{...e}),decorators:[e=>r.jsx("div",{style:{padding:"var(--space-24)"},children:r.jsx(e,{})})]},s={name:"Золото — перевес сменился",args:{tone:"gold"}},a={name:"Убийство — счёт вырос",args:{tone:"up"}},o={name:"Гибель",args:{tone:"down"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Золото — перевес сменился',
  args: {
    tone: 'gold'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Убийство — счёт вырос',
  args: {
    tone: 'up'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Гибель',
  args: {
    tone: 'down'
  }
}`,...o.parameters?.docs?.source}}};const x=["Золото","Убийство","Гибель"];export{x as __namedExportsOrder,v as default,o as Гибель,s as Золото,a as Убийство};
