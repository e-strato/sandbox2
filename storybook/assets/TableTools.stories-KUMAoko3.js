import{j as n}from"./iframe-fmzzQ2rf.js";import"./demo-D1oqlwvA.js";import{T as m}from"./CrossTable-DEkdTl0Z.js";import{p}from"./players-pqx4H7EZ.js";import{T as l}from"./TableTools-ZUseH0zf.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dk_Mx5ZM.js";import"./Button-4wDSIZPH.js";import"./Icon-BzWSDP-r.js";import"./Skeleton-CYhFmsy9.js";import"./WidgetStatus-Ceuusp9e.js";import"./EmptyState-DJQga4Vj.js";import"./Table-BRMlMxXD.js";/* empty css              */import"./Cell-CGcqqKbi.js";import"./Form-tHv5szjU.js";import"./EntityTag-CobR9NPN.js";import"./Avatar-PZ5uTqe2.js";import"./db-Dse3CVJf.js";import"./Flag-CPItj40V.js";import"./HeroIcon-cMZ8rBhB.js";import"./Position-uQF4kVij.js";import"./PlayerPhoto-D0kSLUNr.js";import"./PosIcon-CZuCjKzk.js";import"./TeamLogo-CLVSHPhv.js";import"./Tooltip-nPR4RcL7.js";import"./index-CsukIvvz.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-CRGfZZy9.js";import"./Row-CHBWsY-5.js";import"./Widget-DImlvcMi.js";import"./TableFilter-DXw8m7qe.js";import"./Segment-B0a0jSua.js";import"./TablePopover-CDNE4lGt.js";import"./Popover-C4MofExt.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const Q={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
