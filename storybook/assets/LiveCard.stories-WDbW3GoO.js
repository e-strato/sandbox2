import{j as w,r as x}from"./iframe-C-nnSbuy.js";import{D as M}from"./db-C0JPCiI4.js";import{u as T}from"./liveData-Cd5OFzEY.js";import{L as C}from"./LiveCard-DRMqNK3-.js";import"./preload-helper-PPVm8Dsz.js";import"./gold-D4G8jPts.js";import"./index-1yvvs2yv.js";import"./draft-DEqCG4RE.js";import"./teams-D0w2PFxa.js";import"./clock-CMvSqDjz.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./Icon-CIoNk9R2.js";import"./HeroIcon-D4mp802d.js";import"./Position-BhXGtAtQ.js";import"./WidgetStatus-DvIRgb0J.js";import"./Button-DHGH5UeA.js";import"./EmptyState-CAbqIZYK.js";import"./Skeleton-Bgc5mN6m.js";import"./Form-6v3813Zq.js";import"./Kda-Cgr6D93B.js";import"./PosIcon-AjtVFpDL.js";import"./RoleIcon-DJ3q4tKE.js";import"./Segment-BYRCYPjU.js";import"./TeamLogo-CNKze1L1.js";import"./MapChip-CVlW59x1.js";import"./TimeTiles-CS4lqmbX.js";import"./data-CrYE8RqR.js";import"./MiniGraph-BPUlnBOk.js";import"./HeroBoard-CktlbaMW.js";import"./DraftSlot-UVvS1V0z.js";import"./EventFeed-X-l8E9dV.js";import"./Tooltip-CqHU5QFE.js";import"./index-BbXuE2o8.js";import"./Popover-CW7O-zcW.js";import"./EventChip-COooaTje.js";import"./Flash-QiQJ7JTe.js";import"./ScoreBadge-CnJJL2Dq.js";function I({id:k,kase:v,status:D}){const y=x.useMemo(()=>M().now(),[]),[h,j]=x.useState(0),b=T(y);x.useEffect(()=>{const S=setInterval(()=>j(L=>L+1e3),1e3);return()=>clearInterval(S)},[]);const E=b.find(S=>S.id===k)??b[0];return w.jsx(C,{m:E,now:y+h,kase:v,status:D})}const kr={title:"Движок/Расписание/Карточка матча/LiveCard v2",component:I,parameters:{layout:"padded"},decorators:[k=>w.jsx("div",{style:{width:1376},children:w.jsx(k,{})})],argTypes:{id:{control:"select",options:["f-s3","f-draft","f-1","f-x","f-d1"],description:"Матч примера: f-s3 до матча · f-draft драфт · f-1 идёт · f-x идёт, смена перевеса · f-d1 завершён"},kase:{control:"select",options:[void 0,"startDelay","waiting","delayed","cancel","subMatch","subTour","between","nodata","offline"],description:"Особый случай"},status:{control:"inline-radio",options:["ready","loading","error"],description:"Данные: готово · загрузка · ошибка"}}},r={name:"До матча",args:{id:"f-s3"}},e={name:"До матча · задержка старта",args:{id:"f-s3",kase:"startDelay"}},s={name:"До матча · ждём старта",args:{id:"f-s3",kase:"waiting"}},a={name:"До матча · перенесён",args:{id:"f-s3",kase:"delayed"}},o={name:"До матча · замена в составе",args:{id:"f-s3",kase:"subMatch"}},t={name:"До матча · стенд-ин",args:{id:"f-s3",kase:"subTour"}},n={name:"До матча · отменён",args:{id:"f-s3",kase:"cancel"}},c={args:{id:"f-draft"}},i={args:{id:"f-1"}},m={name:"Идёт · смена перевеса",args:{id:"f-x"}},d={name:"Между картами",args:{id:"f-1",kase:"between"}},p={name:"Идёт · нет данных о золоте",args:{id:"f-1",kase:"nodata"}},u={name:"Идёт · нет данных и трансляции",args:{id:"f-1",kase:"offline"}},f={args:{id:"f-d1"}},g={args:{id:"f-1",status:"loading"}},l={args:{id:"f-1",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-draft'
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'f-1'
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Идёт · смена перевеса',
  args: {
    id: 'f-x'
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};const Sr=["ДоМатча","Задержка","ЖдёмСтарта","Перенесён","Замена","СтендИн","Отменён","Драфт","Идёт","ИдётСменаПеревеса","МеждуКартами","НетДанных","НетТрансляции","Завершён","Загрузка","Ошибка"];export{Sr as __namedExportsOrder,kr as default,r as ДоМатча,c as Драфт,s as ЖдёмСтарта,f as Завершён,g as Загрузка,e as Задержка,o as Замена,i as Идёт,m as ИдётСменаПеревеса,d as МеждуКартами,p as НетДанных,u as НетТрансляции,n as Отменён,l as Ошибка,a as Перенесён,t as СтендИн};
