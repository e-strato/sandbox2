import{j as e,r as d}from"./iframe-oW9t6g_t.js";import{S as u,a as n}from"./Spec-CceRAR9P.js";import{p as x,a as S}from"./players-D4I0o00r.js";import{u as j,T as h}from"./TableFilter-UKTz_nSJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css              */import"./db-Dse3CVJf.js";import"./PosIcon-glb4XRxz.js";import"./index-B73PWW5j.js";import"./TeamLogo-DSROxO1P.js";import"./Avatar-BFNi_KI2.js";import"./Icon-CK4Jw_kg.js";import"./Button-CDvGPhqd.js";import"./Segment-Tq7y9lBi.js";import"./TablePopover-Dnv9K5hi.js";import"./Popover-DxMKgq5S.js";import"./index-C3lWGZlL.js";import"./Combination-DhF7t48j.js";import"./index-D2CNQr5D.js";function a({open:r,narrow:i,preset:c}){const p=d.useMemo(()=>x(),[]),m=d.useMemo(()=>S(p),[p]),l=j(m,p,{open:r,value:c?{pos:["1","2"]}:void 0});return e.jsx(h,{f:l,narrow:i})}const A={title:"Ядро/Фильтр таблицы/TableFilter v2",parameters:{layout:"fullscreen"}},o={name:"Кнопка",decorators:[r=>e.jsx("div",{style:{padding:20,width:760},children:e.jsx(r,{})})],render:()=>e.jsxs(u,{cols:2,children:[e.jsx(n,{name:"Ничего не выбрано",code:"count: 0",rule:"В шапке виджета справа: значок + «Фильтр», рамкой.",children:e.jsx(a,{})}),e.jsx(n,{name:"Выбрано",code:"count: 1",rule:"Число выбранных полей — кружком поверх угла кнопки, как уведомление в iOS; ширина кнопки не меняется. Пилюль под шапкой нет.",children:e.jsx(a,{preset:!0})})]})},t={name:"Открыт · компьютер",decorators:[r=>e.jsx("div",{style:{padding:"20px 20px 420px 420px"},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,preset:!0})},s={name:"Открыт · телефон",decorators:[r=>e.jsx("div",{style:{width:390,height:760,padding:12},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,narrow:!0,preset:!0})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
