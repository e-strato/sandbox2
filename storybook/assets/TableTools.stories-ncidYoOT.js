import{j as n}from"./iframe-BXhhAlXp.js";import"./demo-Ce4fIFDX.js";import{T as m}from"./CrossTable-Da3r-6bC.js";import{p}from"./players-DQTuSG2w.js";import{T as l}from"./TableTools-ClYE1OtU.js";import"./preload-helper-PPVm8Dsz.js";import"./index-U2dOGBQV.js";import"./Button-BvWPUSwF.js";import"./Icon-4Z-8llRr.js";import"./Skeleton-DXev338o.js";import"./WidgetStatus-CnrcJCNg.js";import"./EmptyState-DN4HtjNq.js";import"./Table-CS61SY5y.js";/* empty css              */import"./Cell-DC5bfA-Y.js";import"./Form-CQQH56Xz.js";import"./EntityTag-nW7JiRAZ.js";import"./Avatar-Bw1icOqo.js";import"./db-C0JPCiI4.js";import"./Flag-Cn20jGTq.js";import"./HeroIcon-Bd8Dphwn.js";import"./Position-BBy3LY5t.js";import"./PlayerPhoto-DIdUXD6O.js";import"./PosIcon-DBneJCvr.js";import"./TeamLogo-CbNqvCLX.js";import"./Tooltip-DMqAtR_o.js";import"./index-C1q2D4t8.js";import"./format-CX8-8sml.js";/* empty css             */import"./HeadCell-Dn7ScQpn.js";import"./Row-DRevzy2l.js";import"./Widget-DMXyzU9V.js";import"./TableFilter-DHm9l_L8.js";import"./Segment-Xkt23jIF.js";import"./TablePopover-CQ_ksNZE.js";import"./Popover-2RzdWtqY.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const Q={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
