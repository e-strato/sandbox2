import{j as e,r as d}from"./iframe-DR1nMtnk.js";import{S as u,a as n}from"./Spec-Dyv8Gg3k.js";import{p as x,a as S}from"./players-BpIkozX1.js";import{u as j,T as h}from"./TableFilter-BSdAnMuO.js";import"./preload-helper-PPVm8Dsz.js";/* empty css              */import"./db-Dse3CVJf.js";import"./PosIcon-BNR6-chk.js";import"./index-B73PWW5j.js";import"./TeamLogo-BlDfKcS2.js";import"./Avatar-BUy8LjKS.js";import"./Icon-CPBztP-D.js";import"./Button-D9-UgcB_.js";import"./Segment-DyhaFfoJ.js";import"./TablePopover-dx3OgxDQ.js";import"./Popover-CH6gterX.js";import"./index-B2mcu4Ju.js";import"./Combination-M24VKy-3.js";import"./index-C4uz0sPT.js";function a({open:r,narrow:i,preset:c}){const p=d.useMemo(()=>x(),[]),m=d.useMemo(()=>S(p),[p]),l=j(m,p,{open:r,value:c?{pos:["1","2"]}:void 0});return e.jsx(h,{f:l,narrow:i})}const A={title:"Ядро/Фильтр таблицы/TableFilter v2",parameters:{layout:"fullscreen"}},o={name:"Кнопка",decorators:[r=>e.jsx("div",{style:{padding:20,width:760},children:e.jsx(r,{})})],render:()=>e.jsxs(u,{cols:2,children:[e.jsx(n,{name:"Ничего не выбрано",code:"count: 0",rule:"В шапке виджета справа: значок + «Фильтр», рамкой.",children:e.jsx(a,{})}),e.jsx(n,{name:"Выбрано",code:"count: 1",rule:"Число выбранных полей — кружком поверх угла кнопки, как уведомление в iOS; ширина кнопки не меняется. Пилюль под шапкой нет.",children:e.jsx(a,{preset:!0})})]})},t={name:"Открыт · компьютер",decorators:[r=>e.jsx("div",{style:{padding:"20px 20px 420px 420px"},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,preset:!0})},s={name:"Открыт · телефон",decorators:[r=>e.jsx("div",{style:{width:390,height:760,padding:12},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,narrow:!0,preset:!0})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка',
  decorators: [St => <div style={{
    padding: 20,
    width: 760
  }}><St /></div>],
  render: () => <SpecGrid cols={2}>
      <SpecCard name="Ничего не выбрано" code="count: 0" rule="В шапке виджета справа: значок + «Фильтр», рамкой."><Demo /></SpecCard>
      <SpecCard name="Выбрано" code="count: 1" rule="Число выбранных полей — кружком поверх угла кнопки, как уведомление в iOS; ширина кнопки не меняется. Пилюль под шапкой нет."><Demo preset /></SpecCard>
    </SpecGrid>
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Открыт · компьютер',
  decorators: [St => <div style={{
    padding: '20px 20px 420px 420px'
  }}><St /></div>],
  render: () => <Demo open preset />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Открыт · телефон',
  decorators: [St => <div style={{
    width: 390,
    height: 760,
    padding: 12
  }}><St /></div>],
  render: () => <Demo open narrow preset />
}`,...s.parameters?.docs?.source}}};const B=["Кнопка","Попап","Шторка"];export{B as __namedExportsOrder,A as default,o as Кнопка,t as Попап,s as Шторка};
