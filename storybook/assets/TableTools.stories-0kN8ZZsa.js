import{j as n}from"./iframe-QKJCmgoX.js";import"./demo-POKUUMem.js";import{T as m}from"./CrossTable-BHbB8yUT.js";import{p}from"./players-BNv7WJxl.js";import{T as l}from"./TableTools-CzpKsFy6.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-DhilI3Yu.js";import"./Icon-ps1gFHf-.js";import"./Skeleton-OIUrUb1G.js";import"./WidgetStatus-BB3gPlKQ.js";import"./EmptyState-BTqXH-4c.js";import"./Table-CRc-kJBQ.js";/* empty css              */import"./Cell-BKPPWHUT.js";import"./Form-d1ds7aJW.js";import"./EntityTag-DJDeLEcM.js";import"./Avatar-MtXzHTCh.js";import"./db-C0JPCiI4.js";import"./Flag-C0_zTcpw.js";import"./HeroIcon-D6G0_Hmq.js";import"./Position-CiFX7FMk.js";import"./PlayerPhoto-DuJjTIVh.js";import"./PosIcon-DpLbAzq5.js";import"./TeamLogo-BOzkyd_4.js";import"./Tooltip-Bydx_god.js";import"./index-DijUYK5G.js";import"./format-CX8-8sml.js";/* empty css             */import"./HeadCell-olUKKlKT.js";import"./Row-BWYVjCBv.js";import"./Widget-BeEJWd0C.js";import"./TableFilter-DC2LNymo.js";import"./Segment-Di29CQ3H.js";import"./TablePopover-Ct0e6M6Q.js";import"./Popover-DHRgDbbe.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const Q={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
