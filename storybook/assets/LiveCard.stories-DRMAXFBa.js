import{j as w,r as x}from"./iframe-B7-ZZJ0k.js";import{D as M}from"./db-Dse3CVJf.js";import{g as T}from"./liveData-B95PMCPk.js";import{L as C}from"./LiveCard-BxEfMHoy.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-QExvAfua.js";import"./index-B73PWW5j.js";import"./draft-k-7jtb9e.js";import"./teams-D687PVh5.js";import"./clock-BrkEpMKJ.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./Icon-2fRG_IWn.js";import"./HeroIcon-BhJ7ahhn.js";import"./Position-mH2r8DUp.js";import"./WidgetStatus-CB_U2h4s.js";import"./Button-BGw9Erzn.js";import"./EmptyState-DfzyXfXK.js";import"./Skeleton-BXC91rJr.js";import"./Form-BOT33THX.js";import"./Kda-D6Yz5eYe.js";import"./PosIcon-CcjE9HJP.js";import"./RoleIcon-uiy77m_z.js";import"./Segment-IxyBFd_o.js";import"./TeamLogo-BxXGvurI.js";import"./MapChip-oR9_tYSt.js";import"./TimeTiles-B4eQZuag.js";import"./data-D6kop8ZE.js";import"./MiniGraph-B58eVaXR.js";import"./MiniGraph-X1JoIAPI.js";import"./HeroBoard-BsHebcfe.js";import"./DraftSlot-DZpig2oa.js";import"./EventFeed-DM0H8apc.js";import"./Tooltip-B-Kyr4Xx.js";import"./index-Dy_kLNMb.js";import"./index-DBeCjeY7.js";import"./Popover-GUsEkXrM.js";import"./Combination-Bx6DxT1w.js";import"./EventChip-ArGbClK0.js";/* empty css                  */import"./Flash-CkfXVSEC.js";import"./ScoreBadge-CelCnf-2.js";/* empty css                 */function I({id:k,kase:v,status:D}){const y=x.useMemo(()=>M().now(),[]),[h,j]=x.useState(0),b=T(y);x.useEffect(()=>{const S=setInterval(()=>j(L=>L+1e3),1e3);return()=>clearInterval(S)},[]);const E=b.find(S=>S.id===k)??b[0];return w.jsx(C,{m:E,now:y+h,kase:v,status:D})}const br={title:"Движок/Расписание/Карточка матча/LiveCard v2",component:I,parameters:{layout:"padded"},decorators:[k=>w.jsx("div",{style:{width:1376},children:w.jsx(k,{})})],argTypes:{id:{control:"select",options:["f-s3","f-draft","f-1","f-x","f-d1"],description:"Матч примера: f-s3 до матча · f-draft драфт · f-1 идёт · f-x идёт, смена перевеса · f-d1 завершён"},kase:{control:"select",options:[void 0,"startDelay","waiting","delayed","cancel","subMatch","subTour","between","nodata","offline"],description:"Особый случай"},status:{control:"inline-radio",options:["ready","loading","error"],description:"Данные: готово · загрузка · ошибка"}}},r={name:"До матча",args:{id:"f-s3"}},e={name:"До матча · задержка старта",args:{id:"f-s3",kase:"startDelay"}},s={name:"До матча · ждём старта",args:{id:"f-s3",kase:"waiting"}},a={name:"До матча · перенесён",args:{id:"f-s3",kase:"delayed"}},o={name:"До матча · замена в составе",args:{id:"f-s3",kase:"subMatch"}},t={name:"До матча · стенд-ин",args:{id:"f-s3",kase:"subTour"}},n={name:"До матча · отменён",args:{id:"f-s3",kase:"cancel"}},i={args:{id:"f-draft"}},m={args:{id:"f-1"}},c={name:"Идёт · смена перевеса",args:{id:"f-x"}},d={name:"Между картами",args:{id:"f-1",kase:"between"}},p={name:"Идёт · нет данных о золоте",args:{id:"f-1",kase:"nodata"}},u={name:"Идёт · нет данных и трансляции",args:{id:"f-1",kase:"offline"}},f={args:{id:"f-d1"}},g={args:{id:"f-1",status:"loading"}},l={args:{id:"f-1",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    id: 'f-s3'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'До матча · задержка старта',
  args: {
    id: 'f-s3',
    kase: 'startDelay'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'До матча · ждём старта',
  args: {
    id: 'f-s3',
    kase: 'waiting'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'До матча · перенесён',
  args: {
    id: 'f-s3',
    kase: 'delayed'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'До матча · замена в составе',
  args: {
    id: 'f-s3',
    kase: 'subMatch'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'До матча · стенд-ин',
  args: {
    id: 'f-s3',
    kase: 'subTour'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'До матча · отменён',
  args: {
    id: 'f-s3',
    kase: 'cancel'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-draft'
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-1'
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Идёт · смена перевеса',
  args: {
    id: 'f-x'
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Между картами',
  args: {
    id: 'f-1',
    kase: 'between'
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Идёт · нет данных о золоте',
  args: {
    id: 'f-1',
    kase: 'nodata'
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Идёт · нет данных и трансляции',
  args: {
    id: 'f-1',
    kase: 'offline'
  }
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-d1'
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-1',
    status: 'loading'
  }
}`,...g.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-1',
    status: 'error'
  }
}`,...l.parameters?.docs?.source}}};const vr=["ДоМатча","Задержка","ЖдёмСтарта","Перенесён","Замена","СтендИн","Отменён","Драфт","Идёт","ИдётСменаПеревеса","МеждуКартами","НетДанных","НетТрансляции","Завершён","Загрузка","Ошибка"];export{vr as __namedExportsOrder,br as default,r as ДоМатча,i as Драфт,s as ЖдёмСтарта,f as Завершён,g as Загрузка,e as Задержка,o as Замена,m as Идёт,c as ИдётСменаПеревеса,d as МеждуКартами,p as НетДанных,u as НетТрансляции,n as Отменён,l as Ошибка,a as Перенесён,t as СтендИн};
