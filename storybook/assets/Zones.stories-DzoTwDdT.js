import{j as i}from"./iframe-DysenJnR.js";import{a,U as p}from"./examples-CznfhEUZ.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-rZ1nU8Ln.js";import"./state-D6msdKM5.js";import"./index-Beu74ywm.js";import"./players-CIgPBMKU.js";import"./PosIcon-9mkfS9UV.js";import"./TeamLogo-DksvxhSm.js";import"./Avatar-BCjDTFbJ.js";import"./Icon-CTNc4azi.js";import"./demo-D4FqtoOv.js";import"./Button-JBJ7lLU9.js";import"./Widget-BQOJeeZV.js";import"./TableFilter-BD3Lc19X.js";import"./Segment-C-WuTvEr.js";import"./TablePopover-NYVGHzLn.js";import"./Popover-C-lDKQh1.js";import"./index-SNGhNFXx.js";import"./Combination-CCJAvBNi.js";import"./index-mwwnAhKV.js";import"./demo-DRD6U31j.js";import"./Skeleton-_Es4jiVJ.js";import"./WidgetStatus-C4kMwXDf.js";import"./EmptyState-BR21GLwO.js";import"./Table-BBwFSXKK.js";/* empty css              */import"./Cell-BRxKY5UL.js";import"./Form-BbpOZNb4.js";import"./EntityTag-CCTDHiF1.js";import"./Flag-CBamvPd7.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./PlayerPhoto-B4PgKaeR.js";import"./Tooltip-Rh0zZbbw.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-Cn2VQJ0z.js";import"./Row-fOo0_uR-.js";import"./CrossTable-B3qlLCi4.js";import"./TableTools-B5zPbMkJ.js";import"./tour-AvURV2AE.js";const Y={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
