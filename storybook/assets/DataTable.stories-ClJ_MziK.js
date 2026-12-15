import{j as i}from"./iframe-Ms2K00ds.js";import{P as m}from"./demo-DqI5N3vW.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-MruS5rfx.js";import"./Icon-CILVzKW4.js";import"./Widget-C4eBNY1m.js";import"./TableFilter-DTdfsEXq.js";import"./index-CHJzGuNc.js";import"./Segment-BVwyhR7L.js";import"./TablePopover-CQ4Z-ViJ.js";import"./Popover-_Tr1TJrr.js";import"./index-CgH3bnXO.js";import"./Combination-B7G-NwBo.js";import"./index-CoddrA6g.js";import"./players-D-5Zygf-.js";import"./db-Dse3CVJf.js";import"./PosIcon-WX-dNfwV.js";import"./TeamLogo-B755ILnb.js";import"./Avatar-Bij5LxoN.js";import"./demo-DHEP6uDA.js";import"./Skeleton-BFuVOhJQ.js";import"./WidgetStatus-NEi8OY4Y.js";import"./EmptyState-B1EvFCsw.js";import"./Table-BjsU3Yz4.js";/* empty css              */import"./Cell-Rwuf_UZy.js";import"./Form-mV-SRbBC.js";import"./EntityTag-Ce6uMPvU.js";import"./Flag-WwQMEmmg.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./PlayerPhoto-mA8F6QlT.js";import"./Tooltip-DFmaIg40.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-BkLPFcS-.js";import"./Row-CeuPleN2.js";const M={title:"Ядро/Таблица/DataTable v5",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"Таблица с данными v4 — ячейки из трёх слотов (Cell v4), заголовок и строка v2 и Фильтра v2 (лаба tables-mob v38)."}}},decorators:[(s,r)=>i.jsx("div",{style:{padding:r.args.narrow?0:20,minHeight:r.args.narrow&&r.args.filterOpen?760:void 0},children:i.jsx("div",{style:{width:"100%",maxWidth:r.args.narrow?390:1040},children:i.jsx(s,{})})})],argTypes:{density:{control:"inline-radio",options:["compact","normal","comfy"],description:"Высота строки: 34 / 44 / 52"},narrow:{control:"boolean",description:"Телефон (сам включается уже 640 px)"},filterOpen:{control:"boolean",description:"Фильтр открыт"},mine:{control:"text",description:"id «моего» игрока — строка выбранная"}}},o={args:{}},t={name:"Мой игрок",args:{mine:"yatoro"}},e={args:{narrow:!0}},a={name:"Телефон · фильтр",args:{narrow:!0,filterOpen:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
