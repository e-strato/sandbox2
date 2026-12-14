import{r as i,j as t}from"./iframe-DR1nMtnk.js";import{D as a}from"./Dialog-hiDr1m0C.js";import{B as s}from"./Button-D9-UgcB_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B2mcu4Ju.js";import"./Combination-M24VKy-3.js";import"./index-B73PWW5j.js";import"./Icon-CPBztP-D.js";const g={title:"Ядро/Атомы/Окно/Dialog v1",component:a,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:"Окно по центру (лаба account-menu v11, 14.12) на Radix Dialog: фокус внутри, Esc и клик мимо закрывают, страница под окном не прокручивается"}}},argTypes:{title:{description:"Заголовок"},onClose:{description:"Закрыли: крестик, Esc, клик мимо"},actions:{description:"Кнопки снизу справа"}}},e={render:()=>t.jsx(a,{title:"Аватар",onClose:()=>{},actions:t.jsx(s,{variant:"primary",size:"s",children:"Готово"}),children:t.jsx("p",{style:{margin:0,color:"var(--c-text-2)",font:"var(--type-body-2)"},children:"Содержимое окна"})})},r={name:"Открыть кнопкой",render:()=>{const[n,o]=i.useState(!1);return t.jsxs("div",{style:{padding:"var(--space-32)"},children:[t.jsx(s,{onClick:()=>o(!0),children:"Открыть окно"}),n&&t.jsx(a,{title:"Аватар",onClose:()=>o(!1),actions:t.jsx(s,{variant:"primary",size:"s",onClick:()=>o(!1),children:"Готово"}),children:t.jsx("p",{style:{margin:0,color:"var(--c-text-2)",font:"var(--type-body-2)"},children:"Esc, крестик или клик мимо — закрыть"})})]})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog title="Аватар" onClose={() => {}} actions={<Button variant="primary" size="s">Готово</Button>}><p style={{
      margin: 0,
      color: 'var(--c-text-2)',
      font: 'var(--type-body-2)'
    }}>Содержимое окна</p></Dialog>
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Открыть кнопкой',
  render: () => {
    const [on, set] = useState(false);
    return <div style={{
      padding: 'var(--space-32)'
    }}><Button onClick={() => set(true)}>Открыть окно</Button>{on && <Dialog title="Аватар" onClose={() => set(false)} actions={<Button variant="primary" size="s" onClick={() => set(false)}>Готово</Button>}><p style={{
          margin: 0,
          color: 'var(--c-text-2)',
          font: 'var(--type-body-2)'
        }}>Esc, крестик или клик мимо — закрыть</p></Dialog>}</div>;
  }
}`,...r.parameters?.docs?.source}}};const x=["Открыто","Кнопкой"];export{x as __namedExportsOrder,g as default,r as Кнопкой,e as Открыто};
