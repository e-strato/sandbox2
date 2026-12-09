import{j as e}from"./iframe-C-nnSbuy.js";import{D as a}from"./DraftHero-DqO70y15.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";const p={title:"Ядро/Особые/Ячейка героя драфта/DraftHero v1",component:a,args:{hero:"sven",state:"wait",size:24},parameters:{docs:{description:{component:"Особый компонент «Ячейка героя драфта» (DECISIONS 04.12): пул героев на странице матча, вкладка драфта."}}}},t={name:"Все состояния",render:r=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(a,{...r,state:"wait"}),e.jsx(a,{...r,state:"pick",side:"radiant"}),e.jsx(a,{...r,state:"pick",side:"dire"}),e.jsx(a,{...r,state:"ban"})]})},s={name:"Ход — вспышка",args:{state:"pick",side:"radiant",fresh:!0}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния',
  render: a => <div style={{
    display: 'flex',
    gap: 8
  }}>
  <DraftHero {...a} state="wait" /><DraftHero {...a} state="pick" side="radiant" /><DraftHero {...a} state="pick" side="dire" /><DraftHero {...a} state="ban" /></div>
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Ход — вспышка',
  args: {
    state: 'pick',
    side: 'radiant',
    fresh: true
  }
}`,...s.parameters?.docs?.source}}};const c=["Все","Ход"];export{c as __namedExportsOrder,p as default,t as Все,s as Ход};
