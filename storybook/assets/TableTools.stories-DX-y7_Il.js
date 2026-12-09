import{j as n}from"./iframe-C-nnSbuy.js";import"./demo-Qs2fhAE6.js";import{T as m}from"./CrossTable-CdldQDsN.js";import{p}from"./players-D0lAo7L0.js";import{T as l}from"./TableTools-BpLq-i0S.js";import"./preload-helper-PPVm8Dsz.js";import"./index-1yvvs2yv.js";import"./Button-DHGH5UeA.js";import"./Icon-CIoNk9R2.js";import"./Skeleton-Bgc5mN6m.js";import"./WidgetStatus-DvIRgb0J.js";import"./EmptyState-CAbqIZYK.js";import"./Table-eKKSLpRc.js";/* empty css              */import"./Cell-CuLXQ9Q4.js";import"./Form-6v3813Zq.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./db-C0JPCiI4.js";import"./Flag-B3SiPdLO.js";import"./HeroIcon-D4mp802d.js";import"./Position-BhXGtAtQ.js";import"./PlayerPhoto-CfYwd7x6.js";import"./PosIcon-AjtVFpDL.js";import"./TeamLogo-CNKze1L1.js";import"./Tooltip-CqHU5QFE.js";import"./index-BbXuE2o8.js";import"./format-CX8-8sml.js";/* empty css             */import"./HeadCell-Bgc-_PtM.js";import"./Row-9ch6HG64.js";import"./Widget-DiyANUdc.js";import"./TableFilter-D7vxP5e6.js";import"./Segment-BYRCYPjU.js";import"./TablePopover-Hfe1jpsn.js";import"./Popover-CW7O-zcW.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const Q={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source},description:{story:"Шестерёнка открыта: сведения и колонки",...r.parameters?.docs?.description}}};const U=["Таблица","Короткая","Настройки"];export{U as __namedExportsOrder,Q as default,o as Короткая,r as Настройки,t as Таблица};
