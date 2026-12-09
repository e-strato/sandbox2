import{j as i}from"./iframe-C-nnSbuy.js";import{a,U as p}from"./examples-BrypZLEY.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./heroes-DK1M6U-8.js";import"./state-P_yTW5dB.js";import"./index-1yvvs2yv.js";import"./players-D0lAo7L0.js";import"./PosIcon-AjtVFpDL.js";import"./TeamLogo-CNKze1L1.js";import"./Avatar-DqMtPKw0.js";import"./Icon-CIoNk9R2.js";import"./demo-Bk_9ODT2.js";import"./Button-DHGH5UeA.js";import"./Widget-DiyANUdc.js";import"./TableFilter-D7vxP5e6.js";import"./Segment-BYRCYPjU.js";import"./TablePopover-Hfe1jpsn.js";import"./Popover-CW7O-zcW.js";import"./index-BbXuE2o8.js";import"./demo-Qs2fhAE6.js";import"./Skeleton-Bgc5mN6m.js";import"./WidgetStatus-DvIRgb0J.js";import"./EmptyState-CAbqIZYK.js";import"./Table-eKKSLpRc.js";/* empty css              */import"./Cell-CuLXQ9Q4.js";import"./Form-6v3813Zq.js";import"./EntityTag-B__nVEy2.js";import"./Flag-B3SiPdLO.js";import"./HeroIcon-D4mp802d.js";import"./Position-BhXGtAtQ.js";import"./PlayerPhoto-CfYwd7x6.js";import"./Tooltip-CqHU5QFE.js";import"./format-CX8-8sml.js";/* empty css             */import"./HeadCell-Bgc-_PtM.js";import"./Row-9ch6HG64.js";import"./CrossTable-CdldQDsN.js";import"./TableTools-BpLq-i0S.js";import"./tour-BL91xpmE.js";const V={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
