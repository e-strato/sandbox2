import{j as e}from"./iframe-C-nnSbuy.js";import{P as n}from"./PosCandidates-BJMiL3ZL.js";import"./preload-helper-PPVm8Dsz.js";import"./RoleIcon-DJ3q4tKE.js";import"./PosIcon-AjtVFpDL.js";import"./index-1yvvs2yv.js";const l={title:"Ядро/Атомы/Возможные позиции/PosCandidates v1",component:n,tags:["no-figma"],argTypes:{roles:{description:"Позиции по убыванию вероятности (p 0…1); null — пока неизвестно"},max:{description:"Сколько показать, если не ясна"}},decorators:[a=>e.jsx("div",{style:{width:96},children:e.jsx(a,{})})]},s={args:{roles:[{pos:2,p:.6},{pos:4,p:.25},{pos:1,p:.15}]}},r={args:{roles:[{pos:3,p:.95}]}},o={args:{roles:null}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    roles: [{
      pos: 2,
      p: 0.6
    }, {
      pos: 4,
      p: 0.25
    }, {
      pos: 1,
      p: 0.15
    }]
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    roles: [{
      pos: 3,
      p: 0.95
    }]
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    roles: null
  }
}`,...o.parameters?.docs?.source}}};const u=["Несколько","Ясна","Неизвестно"];export{u as __namedExportsOrder,l as default,o as Неизвестно,s as Несколько,r as Ясна};
