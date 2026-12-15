import{j as i}from"./iframe-Ms2K00ds.js";import{a,U as p}from"./examples-BewWqrlH.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-C70rlWRX.js";import"./state-uALaCShp.js";import"./index-CHJzGuNc.js";import"./players-D-5Zygf-.js";import"./PosIcon-WX-dNfwV.js";import"./TeamLogo-B755ILnb.js";import"./Avatar-Bij5LxoN.js";import"./Icon-CILVzKW4.js";import"./demo-DqI5N3vW.js";import"./Button-MruS5rfx.js";import"./Widget-C4eBNY1m.js";import"./TableFilter-DTdfsEXq.js";import"./Segment-BVwyhR7L.js";import"./TablePopover-CQ4Z-ViJ.js";import"./Popover-_Tr1TJrr.js";import"./index-CgH3bnXO.js";import"./Combination-B7G-NwBo.js";import"./index-CoddrA6g.js";import"./demo-DHEP6uDA.js";import"./Skeleton-BFuVOhJQ.js";import"./WidgetStatus-NEi8OY4Y.js";import"./EmptyState-B1EvFCsw.js";import"./Table-BjsU3Yz4.js";/* empty css              */import"./Cell-Rwuf_UZy.js";import"./Form-mV-SRbBC.js";import"./EntityTag-Ce6uMPvU.js";import"./Flag-WwQMEmmg.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./PlayerPhoto-mA8F6QlT.js";import"./Tooltip-DFmaIg40.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-BkLPFcS-.js";import"./Row-CeuPleN2.js";import"./CrossTable-DoxFGwd_.js";import"./TableTools-DM5jPD-y.js";import"./tour-Bc_-6lQF.js";const Y={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
