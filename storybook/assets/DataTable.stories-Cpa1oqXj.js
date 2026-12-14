import{j as i}from"./iframe-B7-ZZJ0k.js";import{P as m}from"./demo-B9jutZ8s.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BGw9Erzn.js";import"./Icon-2fRG_IWn.js";import"./Widget-B3tQK-iH.js";import"./TableFilter-D4esJs4Y.js";import"./index-B73PWW5j.js";import"./Segment-IxyBFd_o.js";import"./TablePopover-BIV8L9Q8.js";import"./Popover-GUsEkXrM.js";import"./index-Dy_kLNMb.js";import"./Combination-Bx6DxT1w.js";import"./index-DBeCjeY7.js";import"./players-D2cO-fH3.js";import"./db-Dse3CVJf.js";import"./PosIcon-CcjE9HJP.js";import"./TeamLogo-BxXGvurI.js";import"./Avatar-m0XJNG1_.js";import"./demo-CEGSxAQM.js";import"./Skeleton-BXC91rJr.js";import"./WidgetStatus-CB_U2h4s.js";import"./EmptyState-DfzyXfXK.js";import"./Table-B-MIR6wD.js";/* empty css              */import"./Cell-BHFsw0BL.js";import"./Form-BOT33THX.js";import"./EntityTag-VZwiK6Ys.js";import"./Flag-DKyP3qIg.js";import"./HeroIcon-BhJ7ahhn.js";import"./Position-mH2r8DUp.js";import"./PlayerPhoto-BoL_C371.js";import"./Tooltip-B-Kyr4Xx.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-C8VT_tVo.js";import"./Row-C6EHw74W.js";const M={title:"Ядро/Таблица/DataTable v5",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"Таблица с данными v4 — ячейки из трёх слотов (Cell v4), заголовок и строка v2 и Фильтра v2 (лаба tables-mob v38)."}}},decorators:[(s,r)=>i.jsx("div",{style:{padding:r.args.narrow?0:20,minHeight:r.args.narrow&&r.args.filterOpen?760:void 0},children:i.jsx("div",{style:{width:"100%",maxWidth:r.args.narrow?390:1040},children:i.jsx(s,{})})})],argTypes:{density:{control:"inline-radio",options:["compact","normal","comfy"],description:"Высота строки: 34 / 44 / 52"},narrow:{control:"boolean",description:"Телефон (сам включается уже 640 px)"},filterOpen:{control:"boolean",description:"Фильтр открыт"},mine:{control:"text",description:"id «моего» игрока — строка выбранная"}}},o={args:{}},t={name:"Мой игрок",args:{mine:"yatoro"}},e={args:{narrow:!0}},a={name:"Телефон · фильтр",args:{narrow:!0,filterOpen:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
