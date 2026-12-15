import{j as i}from"./iframe-DnMi1Vj5.js";import{a,U as p}from"./examples-6rmZ_Wb2.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./heroes-C70rlWRX.js";import"./state-uALaCShp.js";import"./index-CHJzGuNc.js";import"./players-DR2eSfpF.js";import"./PosIcon-DxDg_PpV.js";import"./TeamLogo-DKbVx-Ax.js";import"./Avatar-Dw9JMyj5.js";import"./Icon-DPY6D9e0.js";import"./demo-i5k4T-RZ.js";import"./Button-B7Kffo-X.js";import"./Widget-D9HglYxn.js";import"./TableFilter-BkRPxdDA.js";import"./Segment-EGnmFp_3.js";import"./TablePopover-BXLh2KOK.js";import"./Popover-Bmsj9KZd.js";import"./index-CrucK6o2.js";import"./Combination-DzPY7Uf9.js";import"./index-E8pSqFt1.js";import"./demo-NmYq1eiq.js";import"./Skeleton-Cox793jn.js";import"./WidgetStatus-C6Bixm4B.js";import"./EmptyState-CWFGTswN.js";import"./Table-BF7D5Egs.js";/* empty css              */import"./Cell-C_gesoRJ.js";import"./Form-CviZA9g3.js";import"./EntityTag-B5ob0UEB.js";import"./Flag-DFXBGSuq.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./PlayerPhoto-Bkum7z0v.js";import"./Tooltip-09Y1s0fN.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-5-k__xgR.js";import"./Row-vATsIg4Z.js";import"./CrossTable-Bh0NXBGG.js";import"./TableTools-Bi_2D9Ar.js";import"./tour-Bc_-6lQF.js";const Y={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
