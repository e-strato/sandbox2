import{j as n}from"./iframe-ug78kZMs.js";import"./demo-2R9Xqh9D.js";import{T as m}from"./CrossTable-CQKQ7DSi.js";import{p}from"./players-D4lZ3bpx.js";import{T as l}from"./TableTools-CPHUj6Yk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxwgExPT.js";import"./Button-fzEa0qAy.js";import"./Icon-CnczHc2c.js";import"./Skeleton-D3aapdSd.js";import"./WidgetStatus-Bv9LAQ8Q.js";import"./EmptyState-Dik_lvIE.js";import"./Table-B8HrWbws.js";/* empty css              */import"./Cell-BkJNEY5_.js";import"./Form-15r2PPxr.js";import"./EntityTag-7a2wt5zk.js";import"./Avatar-BjErmqNI.js";import"./db-Dse3CVJf.js";import"./Flag-BPlrpFc6.js";import"./HeroIcon-BmPReFPE.js";import"./Position-BLi_s0jR.js";import"./PlayerPhoto-Umt5BvaB.js";import"./PosIcon-BtpIHDKA.js";import"./TeamLogo-C2VC4vKU.js";import"./Tooltip-FeySnVPc.js";import"./index-DYrJKvof.js";import"./index-Ci2JvkxJ.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-CIxS2so8.js";import"./Row-HuvCEwy6.js";import"./Widget-1g7yC7A6.js";import"./TableFilter-B0mdMIjG.js";import"./Segment-DA6lmZv4.js";import"./TablePopover-Cm2b8b5v.js";import"./Popover-BiDCEQty.js";import"./Combination-C82h1ohS.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const V={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
