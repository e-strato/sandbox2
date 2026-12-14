import{j as r,r as n}from"./iframe-oW9t6g_t.js";import{A as s,a}from"./avatars-BoQ94ekj.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Ядро/Атомы/Выбор аватара/AvatarPicker v1",component:s,tags:["no-figma"],decorators:[t=>r.jsx("div",{style:{width:320},children:r.jsx(t,{})})],argTypes:{items:{description:"Адреса картинок"},value:{description:"Выбранный"},onChange:{description:"Выбрали"},label:{description:"Подпись для скринридера"}},parameters:{docs:{description:{component:"Выбор аватара из готовых (лаба account-menu v11, 14.12): сетка 5 в ряд, выбранный — рамкой бренда. Набор — Pixelbot (DiceBear, CC0). Ширина — как в окне: 320"}}}},e={name:"Pixelbot · нажми",render:()=>{const[t,o]=n.useState(a[0]);return r.jsx(s,{items:a,value:t,onChange:o,label:"Аватар"})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Pixelbot · нажми',
  render: () => {
    const [v, set] = useState(AVATARS[0]);
    return <AvatarPicker items={AVATARS} value={v} onChange={set} label="Аватар" />;
  }
}`,...e.parameters?.docs?.source}}};const d=["Набор"];export{d as __namedExportsOrder,p as default,e as Набор};
