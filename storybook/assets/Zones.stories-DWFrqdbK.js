import{j as i}from"./iframe-B7-ZZJ0k.js";import{a,U as p}from"./examples-BFdGMPM6.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-BvHKOtNu.js";import"./state-DaSna9nF.js";import"./index-B73PWW5j.js";import"./players-D2cO-fH3.js";import"./PosIcon-CcjE9HJP.js";import"./TeamLogo-BxXGvurI.js";import"./Avatar-m0XJNG1_.js";import"./Icon-2fRG_IWn.js";import"./demo-B9jutZ8s.js";import"./Button-BGw9Erzn.js";import"./Widget-B3tQK-iH.js";import"./TableFilter-D4esJs4Y.js";import"./Segment-IxyBFd_o.js";import"./TablePopover-BIV8L9Q8.js";import"./Popover-GUsEkXrM.js";import"./index-Dy_kLNMb.js";import"./Combination-Bx6DxT1w.js";import"./index-DBeCjeY7.js";import"./demo-CEGSxAQM.js";import"./Skeleton-BXC91rJr.js";import"./WidgetStatus-CB_U2h4s.js";import"./EmptyState-DfzyXfXK.js";import"./Table-B-MIR6wD.js";/* empty css              */import"./Cell-BHFsw0BL.js";import"./Form-BOT33THX.js";import"./EntityTag-VZwiK6Ys.js";import"./Flag-DKyP3qIg.js";import"./HeroIcon-BhJ7ahhn.js";import"./Position-mH2r8DUp.js";import"./PlayerPhoto-BoL_C371.js";import"./Tooltip-B-Kyr4Xx.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-C8VT_tVo.js";import"./Row-C6EHw74W.js";import"./CrossTable-FgSKqWwY.js";import"./TableTools-DVbavGq6.js";import"./tour-D2tRy-Jj.js";const Y={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
