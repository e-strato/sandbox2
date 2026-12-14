import{j as i}from"./iframe-oW9t6g_t.js";import{a,U as p}from"./examples-COVbkwOg.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-BvHKOtNu.js";import"./state-DaSna9nF.js";import"./index-B73PWW5j.js";import"./players-z2H4zAC5.js";import"./PosIcon-glb4XRxz.js";import"./TeamLogo-DSROxO1P.js";import"./Avatar-BFNi_KI2.js";import"./Icon-CK4Jw_kg.js";import"./demo-COyC1Qg0.js";import"./Button-CDvGPhqd.js";import"./Widget-yolmre6i.js";import"./TableFilter-UKTz_nSJ.js";import"./Segment-Tq7y9lBi.js";import"./TablePopover-Dnv9K5hi.js";import"./Popover-DxMKgq5S.js";import"./index-C3lWGZlL.js";import"./Combination-DhF7t48j.js";import"./index-D2CNQr5D.js";import"./demo-CJcqyYm6.js";import"./Skeleton-DpTh_mpN.js";import"./WidgetStatus-BMrJdJ0d.js";import"./EmptyState-AM03YAhf.js";import"./Table-CYVHmHPr.js";/* empty css              */import"./Cell-tridx8XW.js";import"./Form-C0Gd6DhE.js";import"./EntityTag-4t9lBSg0.js";import"./Flag-DvhNVcGd.js";import"./HeroIcon-xjKssYnU.js";import"./Position-nTQ2MWfw.js";import"./PlayerPhoto-Bsw1y5CD.js";import"./Tooltip-Cz-9WbdW.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-Cp9LCHBg.js";import"./Row-DaefOGf6.js";import"./CrossTable-zuLW5iRL.js";import"./TableTools-CnmGpwYc.js";import"./tour-D2tRy-Jj.js";const Y={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source},description:{story:"v3 — шахматка (Universe Ep. 7, группы «каждый с каждым»)",...e.parameters?.docs?.description}}};const $=["Выбрано","ВыбраноТелефон","Конструктор","Шахматка"];export{$ as __namedExportsOrder,Y as default,o as Выбрано,r as ВыбраноТелефон,n as Конструктор,e as Шахматка};
