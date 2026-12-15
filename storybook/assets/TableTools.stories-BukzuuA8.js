import{j as n}from"./iframe-Ms2K00ds.js";import"./demo-DHEP6uDA.js";import{T as m}from"./CrossTable-DoxFGwd_.js";import{p}from"./players-D-5Zygf-.js";import{T as l}from"./TableTools-DM5jPD-y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./Button-MruS5rfx.js";import"./Icon-CILVzKW4.js";import"./Skeleton-BFuVOhJQ.js";import"./WidgetStatus-NEi8OY4Y.js";import"./EmptyState-B1EvFCsw.js";import"./Table-BjsU3Yz4.js";/* empty css              */import"./Cell-Rwuf_UZy.js";import"./Form-mV-SRbBC.js";import"./EntityTag-Ce6uMPvU.js";import"./Avatar-Bij5LxoN.js";import"./db-Dse3CVJf.js";import"./Flag-WwQMEmmg.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./PlayerPhoto-mA8F6QlT.js";import"./PosIcon-WX-dNfwV.js";import"./TeamLogo-B755ILnb.js";import"./Tooltip-DFmaIg40.js";import"./index-CgH3bnXO.js";import"./index-CoddrA6g.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-BkLPFcS-.js";import"./Row-CeuPleN2.js";import"./Widget-C4eBNY1m.js";import"./TableFilter-DTdfsEXq.js";import"./Segment-BVwyhR7L.js";import"./TablePopover-CQ4Z-ViJ.js";import"./Popover-_Tr1TJrr.js";import"./Combination-B7G-NwBo.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const V={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 80
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Короткая — без «Показать ещё»',
  args: {
    rows: 8
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    padding: 20,
    display: 'flex',
    justifyContent: 'flex-end',
    maxWidth: 520,
    minHeight: 360
  }}>
    <TableSettings info={INFO} columns={COLS.filter(c => !c.pin).map(c => ({
      key: c.key,
      label: c.label,
      group: c.group
    }))} hidden={['wins']} dirty onResetAll={() => {}} />
  </div>,
  play: async ({
    canvasElement
  }) => {
    (canvasElement.querySelector('.tt-btn') as HTMLButtonElement | null)?.click();
  }
}`,...r.parameters?.docs?.source},description:{story:"Шестерёнка открыта: сведения и колонки",...r.parameters?.docs?.description}}};const Y=["Таблица","Короткая","Настройки"];export{Y as __namedExportsOrder,V as default,o as Короткая,r as Настройки,t as Таблица};
