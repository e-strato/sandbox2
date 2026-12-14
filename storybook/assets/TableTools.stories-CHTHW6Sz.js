import{j as n}from"./iframe-DR1nMtnk.js";import"./demo-BMQ5bQ1b.js";import{T as m}from"./CrossTable-B9_DSXNW.js";import{p}from"./players-BtAMLHCJ.js";import{T as l}from"./TableTools-1Zf9ZhSs.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B73PWW5j.js";import"./Button-D9-UgcB_.js";import"./Icon-CPBztP-D.js";import"./Skeleton-BFZMcAo_.js";import"./WidgetStatus-DhqTLsft.js";import"./EmptyState-eok0KMRR.js";import"./Table-BaOF6I8A.js";/* empty css              */import"./Cell-Ce3tWg2K.js";import"./Form-znoJrYIv.js";import"./EntityTag-uW9wsHQr.js";import"./Avatar-BUy8LjKS.js";import"./db-Dse3CVJf.js";import"./Flag-CaRdU-Gj.js";import"./HeroIcon-Bg3M_OlT.js";import"./Position-CE2CRmqf.js";import"./PlayerPhoto-B5bfAG3p.js";import"./PosIcon-BNR6-chk.js";import"./TeamLogo-BlDfKcS2.js";import"./Tooltip-D1dlXQBA.js";import"./index-B2mcu4Ju.js";import"./index-C4uz0sPT.js";import"./format-COz5OLWE.js";/* empty css             */import"./HeadCell-DDoZ50lu.js";import"./Row-B_QyFmSf.js";import"./Widget-BCFk5ZhB.js";import"./TableFilter-BSdAnMuO.js";import"./Segment-DyhaFfoJ.js";import"./TablePopover-dx3OgxDQ.js";import"./Popover-CH6gterX.js";import"./Combination-M24VKy-3.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:p().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const V={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(l,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
