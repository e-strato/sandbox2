import{j as t,r as n}from"./iframe-BX3W1Ymh.js";import{A as s,a}from"./avatars--evf9Pm0.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Ядро/Атомы/Выбор аватара/AvatarPicker v1",component:s,tags:["no-figma"],decorators:[r=>t.jsx("div",{style:{width:320},children:t.jsx(r,{})})],argTypes:{items:{description:"Адреса картинок"},value:{description:"Выбранный"},onChange:{description:"Выбрали"},label:{description:"Подпись для скринридера"}},parameters:{docs:{description:{component:"Выбор аватара из готовых (лаба account-menu v11, 14.12): сетка 6 в ряд, выбранный — рамкой бренда. Набор — двенадцать персонажей (SiteHeader v8 avatars). Ширина — как в окне: 320"}}}},e={name:"Персонажи · нажми",render:()=>{const[r,o]=n.useState(a[0]);return t.jsx(s,{items:a,value:r,onChange:o,label:"Аватар"})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Персонажи · нажми',
  render: () => {
    const [v, set] = useState(AVATARS[0]);
    return <AvatarPicker items={AVATARS} value={v} onChange={set} label="Аватар" />;
  }
}`,...e.parameters?.docs?.source}}};const d=["Набор"];export{d as __namedExportsOrder,p as default,e as Набор};
