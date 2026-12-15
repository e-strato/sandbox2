import{j as i}from"./iframe-ug78kZMs.js";import{P as m}from"./demo-D58IQpIQ.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-fzEa0qAy.js";import"./Icon-CnczHc2c.js";import"./Widget-1g7yC7A6.js";import"./TableFilter-B0mdMIjG.js";import"./index-CxwgExPT.js";import"./Segment-DA6lmZv4.js";import"./TablePopover-Cm2b8b5v.js";import"./Popover-BiDCEQty.js";import"./index-DYrJKvof.js";import"./Combination-C82h1ohS.js";import"./index-Ci2JvkxJ.js";import"./players-D4lZ3bpx.js";import"./db-Dse3CVJf.js";import"./PosIcon-BtpIHDKA.js";import"./TeamLogo-C2VC4vKU.js";import"./Avatar-BjErmqNI.js";import"./demo-2R9Xqh9D.js";import"./Skeleton-D3aapdSd.js";import"./WidgetStatus-Bv9LAQ8Q.js";import"./EmptyState-Dik_lvIE.js";import"./Table-B8HrWbws.js";/* empty css              */import"./Cell-BkJNEY5_.js";import"./Form-15r2PPxr.js";import"./EntityTag-7a2wt5zk.js";import"./Flag-BPlrpFc6.js";import"./HeroIcon-BmPReFPE.js";import"./Position-BLi_s0jR.js";import"./PlayerPhoto-Umt5BvaB.js";import"./Tooltip-FeySnVPc.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-CIxS2so8.js";import"./Row-HuvCEwy6.js";const M={title:"Ядро/Таблица/DataTable v5",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"Таблица с данными v4 — ячейки из трёх слотов (Cell v4), заголовок и строка v2 и Фильтра v2 (лаба tables-mob v38)."}}},decorators:[(s,r)=>i.jsx("div",{style:{padding:r.args.narrow?0:20,minHeight:r.args.narrow&&r.args.filterOpen?760:void 0},children:i.jsx("div",{style:{width:"100%",maxWidth:r.args.narrow?390:1040},children:i.jsx(s,{})})})],argTypes:{density:{control:"inline-radio",options:["compact","normal","comfy"],description:"Высота строки: 34 / 44 / 52"},narrow:{control:"boolean",description:"Телефон (сам включается уже 640 px)"},filterOpen:{control:"boolean",description:"Фильтр открыт"},mine:{control:"text",description:"id «моего» игрока — строка выбранная"}}},o={args:{}},t={name:"Мой игрок",args:{mine:"yatoro"}},e={args:{narrow:!0}},a={name:"Телефон · фильтр",args:{narrow:!0,filterOpen:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Мой игрок',
  args: {
    mine: 'yatoro'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    narrow: true
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Телефон · фильтр',
  args: {
    narrow: true,
    filterOpen: true
  }
}`,...a.parameters?.docs?.source}}};const N=["Компьютер","МойИгрок","Телефон","ТелефонФильтр"];export{N as __namedExportsOrder,M as default,o as Компьютер,t as МойИгрок,e as Телефон,a as ТелефонФильтр};
