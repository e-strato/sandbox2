import{j as w,r as x}from"./iframe-DnMi1Vj5.js";import{D as M}from"./db-Dse3CVJf.js";import{g as T}from"./liveData-Co0qahUn.js";import{L as C}from"./LiveCard-CatieuKx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHJzGuNc.js";import"./gold-BwP9PIdE.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./clock-DvkKYK73.js";import"./EntityTag-B5ob0UEB.js";import"./Avatar-Dw9JMyj5.js";import"./Icon-DPY6D9e0.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./WidgetStatus-C6Bixm4B.js";import"./Button-B7Kffo-X.js";import"./EmptyState-CWFGTswN.js";import"./Skeleton-Cox793jn.js";import"./Form-CviZA9g3.js";import"./Kda-Dbe_JzqY.js";import"./PosIcon-DxDg_PpV.js";import"./RoleIcon-CbHZtAPw.js";import"./Segment-EGnmFp_3.js";import"./TeamLogo-DKbVx-Ax.js";import"./MapChip-CHZmOFsJ.js";import"./TimeTiles-CrlqAWwO.js";import"./data-3rqDPB_c.js";import"./MiniGraph-Bgd-BrUf.js";import"./MiniGraph-BQ4D_EtK.js";import"./HeroBoard-CiwpEJSv.js";import"./DraftSlot-pmIaP3vo.js";import"./EventFeed-BBMKlBRs.js";import"./Tooltip-09Y1s0fN.js";import"./index-CrucK6o2.js";import"./index-E8pSqFt1.js";import"./Popover-Bmsj9KZd.js";import"./Combination-DzPY7Uf9.js";import"./EventChip-CnKkfcv_.js";/* empty css                  */import"./Flash-DCTIk6pp.js";import"./ScoreBadge-DYtosRt9.js";/* empty css                 */function I({id:k,kase:v,status:D}){const y=x.useMemo(()=>M().now(),[]),[h,j]=x.useState(0),b=T(y);x.useEffect(()=>{const S=setInterval(()=>j(L=>L+1e3),1e3);return()=>clearInterval(S)},[]);const E=b.find(S=>S.id===k)??b[0];return w.jsx(C,{m:E,now:y+h,kase:v,status:D})}const br={title:"Движок/Расписание/Карточка матча/LiveCard v2",component:I,parameters:{layout:"padded"},decorators:[k=>w.jsx("div",{style:{width:1376},children:w.jsx(k,{})})],argTypes:{id:{control:"select",options:["f-s3","f-draft","f-1","f-x","f-d1"],description:"Матч примера: f-s3 до матча · f-draft драфт · f-1 идёт · f-x идёт, смена перевеса · f-d1 завершён"},kase:{control:"select",options:[void 0,"startDelay","waiting","delayed","cancel","subMatch","subTour","between","nodata","offline"],description:"Особый случай"},status:{control:"inline-radio",options:["ready","loading","error"],description:"Данные: готово · загрузка · ошибка"}}},r={name:"До матча",args:{id:"f-s3"}},e={name:"До матча · задержка старта",args:{id:"f-s3",kase:"startDelay"}},s={name:"До матча · ждём старта",args:{id:"f-s3",kase:"waiting"}},a={name:"До матча · перенесён",args:{id:"f-s3",kase:"delayed"}},o={name:"До матча · замена в составе",args:{id:"f-s3",kase:"subMatch"}},t={name:"До матча · стенд-ин",args:{id:"f-s3",kase:"subTour"}},n={name:"До матча · отменён",args:{id:"f-s3",kase:"cancel"}},i={args:{id:"f-draft"}},m={args:{id:"f-1"}},c={name:"Идёт · смена перевеса",args:{id:"f-x"}},d={name:"Между картами",args:{id:"f-1",kase:"between"}},p={name:"Идёт · нет данных о золоте",args:{id:"f-1",kase:"nodata"}},u={name:"Идёт · нет данных и трансляции",args:{id:"f-1",kase:"offline"}},f={args:{id:"f-d1"}},g={args:{id:"f-1",status:"loading"}},l={args:{id:"f-1",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
