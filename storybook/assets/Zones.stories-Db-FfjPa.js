import{j as i}from"./iframe-QKJCmgoX.js";import{a,U as p}from"./examples-BYkUIodL.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./heroes-B2nRBXZG.js";import"./state-CEC3NBVu.js";import"./index-Bzw9eapr.js";import"./players-BNv7WJxl.js";import"./PosIcon-DpLbAzq5.js";import"./TeamLogo-BOzkyd_4.js";import"./Avatar-MtXzHTCh.js";import"./Icon-ps1gFHf-.js";import"./demo-BrNWH0SH.js";import"./Button-DhilI3Yu.js";import"./Widget-BeEJWd0C.js";import"./TableFilter-DC2LNymo.js";import"./Segment-Di29CQ3H.js";import"./TablePopover-Ct0e6M6Q.js";import"./Popover-DHRgDbbe.js";import"./index-DijUYK5G.js";import"./demo-POKUUMem.js";import"./Skeleton-OIUrUb1G.js";import"./WidgetStatus-BB3gPlKQ.js";import"./EmptyState-BTqXH-4c.js";import"./Table-CRc-kJBQ.js";/* empty css              */import"./Cell-BKPPWHUT.js";import"./Form-d1ds7aJW.js";import"./EntityTag-DJDeLEcM.js";import"./Flag-C0_zTcpw.js";import"./HeroIcon-D6G0_Hmq.js";import"./Position-CiFX7FMk.js";import"./PlayerPhoto-DuJjTIVh.js";import"./Tooltip-Bydx_god.js";import"./format-CX8-8sml.js";/* empty css             */import"./HeadCell-olUKKlKT.js";import"./Row-BWYVjCBv.js";import"./CrossTable-BHbB8yUT.js";import"./TableTools-CzpKsFy6.js";import"./tour-DKtIE9bE.js";const V={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...o.parameters?.docs?.source},description:{story:"Выбрано (дирижёр 17.11, v9): слабый фон + кружок места, разделитель — чёрная плашка 32 с внутренним бордером. Это вид по умолчанию.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Выбрано · телефон',
  args: {
    narrow: true
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    toneLook: 'bg',
    zoneLook: 'line',
    tone: true
  },
  argTypes: {
    toneLook: {
      control: 'inline-radio',
      options: ['bg', 'place', 'both']
    },
    zoneLook: {
      control: 'inline-radio',
      options: ['line', 'thick', 'dash', 'dots', 'label', 'none', 'band4', 'band8', 'band-label', 'band-cut', 'black24', 'black32', 'black24-2', 'black28-strong', 'inset24', 'inset32', 'inset24-2', 'inset28-strong', 'edge24', 'edge32', 'edge24-2', 'edge28-strong']
    }
  }
}`,...n.parameters?.docs?.source},description:{story:"Конструктор для лабы v2: переключатели фона и черты меняют args в адресе",...n.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: a => <UniverseCross {...a} />,
  args: {
    group: 0,
    look: 'fill',
    zoneLook: 'line'
  },
  argTypes: {
    look: {
      control: 'inline-radio',
      options: ['fill', 'pill', 'text']
    },
    toneLook: {
      control: 'inline-radio',
      options: ['bg', 'place', 'both', 'off']
    },
    zoneLook: {
      control: 'inline-radio',
      options: ['line', 'thick', 'dash', 'dots', 'label', 'none', 'black24', 'black32', 'black24-2', 'black28-strong', 'inset24', 'inset32', 'inset24-2', 'inset28-strong', 'edge24', 'edge32', 'edge24-2', 'edge28-strong']
    },
    group: {
      control: {
        type: 'number',
        min: 0,
        max: 1
      }
    }
  }
}`,...e.parameters?.docs?.source},description:{story:"v3 — шахматка (Universe Ep. 7, группы «каждый с каждым»)",...e.parameters?.docs?.description}}};const X=["Выбрано","ВыбраноТелефон","Конструктор","Шахматка"];export{X as __namedExportsOrder,V as default,o as Выбрано,r as ВыбраноТелефон,n as Конструктор,e as Шахматка};
