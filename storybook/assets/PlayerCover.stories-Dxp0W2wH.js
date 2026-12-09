import{j as a}from"./iframe-C-nnSbuy.js";import{p as t}from"./data-YZ7hEa70.js";import{P as s}from"./PlayerCover-yRaKYy02.js";const n=p=>c=>a.jsx("div",{className:"eng-surface",style:{width:p,padding:16,background:"var(--w-page)"},children:a.jsx(c,{})}),m={title:"Движок/Игрок/Обложка/PlayerCover v1",component:s,parameters:{layout:"fullscreen"}},e={name:"Профи",render:()=>a.jsx(s,{p:t("pro")}),decorators:[n(1040)]},r={name:"Пабы",render:()=>a.jsx(s,{p:t("pub")}),decorators:[n(1040)]},o={name:"Телефон · Профи",render:()=>a.jsx(s,{p:t("pro")}),decorators:[n(390)],parameters:{viewport:{defaultViewport:"m390"}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Профи',
  render: () => <PlayerCover p={player('pro')} />,
  decorators: [box(1040)]
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Пабы',
  render: () => <PlayerCover p={player('pub')} />,
  decorators: [box(1040)]
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Телефон · Профи',
  render: () => <PlayerCover p={player('pro')} />,
  decorators: [box(390)],
  parameters: {
    viewport: {
      defaultViewport: 'm390'
    }
  }
}`,...o.parameters?.docs?.source}}};const d=["A","B","Телефон"],x=Object.freeze(Object.defineProperty({__proto__:null,A:e,B:r,__namedExportsOrder:d,default:m,Телефон:o},Symbol.toStringTag,{value:"Module"}));export{x as _};
