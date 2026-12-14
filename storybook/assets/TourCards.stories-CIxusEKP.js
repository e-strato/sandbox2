import{j as o,r as l}from"./iframe-oW9t6g_t.js";import{a as p,b as u,l as f,c as m}from"./data-D6kop8ZE.js";import{T as x}from"./TourCards-C9OJbjJK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B73PWW5j.js";import"./db-Dse3CVJf.js";import"./TierTag-C-PVRa_D.js";const j=()=>{const s=p();return u().map(e=>({...e,n:f(s.filter(r=>r.tour===e.id),"soon","ok").length})).filter(e=>e.n>0||e.state!=="done").sort((e,r)=>+(r.state==="live")-+(e.state==="live")||m(e)-m(r)||e.from.localeCompare(r.from))};function c({more:s}){const[e,r]=l.useState("all"),n=j();return o.jsx(x,{tours:s?n.slice(0,3):n,more:s,value:e,onChange:r,total:n.reduce((i,d)=>i+d.n,0)})}const N={title:"Движок/Расписание/Карточки турниров/TourCards v1",parameters:{layout:"padded"},decorators:[s=>o.jsx("div",{style:{width:1376},children:o.jsx(s,{})})]},t={name:"Все турниры",render:()=>o.jsx(c,{})},a={name:"С карточкой «Ещё N»",render:()=>o.jsx(c,{more:5})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Все турниры',
  render: () => <Demo />
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'С карточкой «Ещё N»',
  render: () => <Demo more={5} />
}`,...a.parameters?.docs?.source}}};const S=["Все","Ещё"];export{S as __namedExportsOrder,N as default,t as Все,a as Ещё};
