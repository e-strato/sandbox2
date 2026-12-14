import{j as i}from"./iframe-fmzzQ2rf.js";import{a,U as p}from"./examples-Clv47djR.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-BlSmoda_.js";import"./state-DREb8y7p.js";import"./index-Dk_Mx5ZM.js";import"./players-pqx4H7EZ.js";import"./PosIcon-CZuCjKzk.js";import"./TeamLogo-CLVSHPhv.js";import"./Avatar-PZ5uTqe2.js";import"./Icon-BzWSDP-r.js";import"./demo-DSos37Sy.js";import"./Button-4wDSIZPH.js";import"./Widget-DImlvcMi.js";import"./TableFilter-DXw8m7qe.js";import"./Segment-B0a0jSua.js";import"./TablePopover-CDNE4lGt.js";import"./Popover-C4MofExt.js";import"./index-CsukIvvz.js";import"./demo-D1oqlwvA.js";import"./Skeleton-CYhFmsy9.js";import"./WidgetStatus-Ceuusp9e.js";import"./EmptyState-DJQga4Vj.js";import"./Table-BRMlMxXD.js";/* empty css              */import"./Cell-CGcqqKbi.js";import"./Form-tHv5szjU.js";import"./EntityTag-CobR9NPN.js";import"./Flag-CPItj40V.js";import"./HeroIcon-cMZ8rBhB.js";import"./Position-uQF4kVij.js";import"./PlayerPhoto-D0kSLUNr.js";import"./Tooltip-nPR4RcL7.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-CRGfZZy9.js";import"./Row-CHBWsY-5.js";import"./CrossTable-DEkdTl0Z.js";import"./TableTools-ZUseH0zf.js";import"./tour-qkv-ecJq.js";const V={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
