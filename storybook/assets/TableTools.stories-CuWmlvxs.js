import{j as n}from"./iframe-DnMi1Vj5.js";import"./demo-NmYq1eiq.js";import{T as m}from"./CrossTable-Bh0NXBGG.js";import{p}from"./players-DR2eSfpF.js";import{T as l}from"./TableTools-Bi_2D9Ar.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./Button-B7Kffo-X.js";import"./Icon-DPY6D9e0.js";import"./Skeleton-Cox793jn.js";import"./WidgetStatus-C6Bixm4B.js";import"./EmptyState-CWFGTswN.js";import"./Table-BF7D5Egs.js";/* empty css              */import"./Cell-C_gesoRJ.js";import"./Form-CviZA9g3.js";import"./EntityTag-B5ob0UEB.js";import"./Avatar-Dw9JMyj5.js";import"./db-Dse3CVJf.js";import"./Flag-DFXBGSuq.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./PlayerPhoto-Bkum7z0v.js";import"./PosIcon-DxDg_PpV.js";import"./TeamLogo-DKbVx-Ax.js";import"./Tooltip-09Y1s0fN.js";import"./index-CrucK6o2.js";import"./index-E8pSqFt1.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-5-k__xgR.js";import"./Row-vATsIg4Z.js";import"./Widget-D9HglYxn.js";import"./TableFilter-BkRPxdDA.js";import"./Segment-EGnmFp_3.js";import"./TablePopover-BXLh2KOK.js";import"./Popover-Bmsj9KZd.js";import"./Combination-DzPY7Uf9.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const V={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
