import{j as w,r as x}from"./iframe-BX3W1Ymh.js";import{D as M}from"./db-Dse3CVJf.js";import{u as T}from"./liveData-CFmE1mkF.js";import{L as C}from"./LiveCard-CcbbR-yH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHGIE7bb.js";import"./gold-DrdEabhN.js";import"./source-C3ftIie2.js";import"./draft-Srd1f4Vm.js";import"./teams-aLOsNsP7.js";import"./clock-DlvXExRC.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./Icon-B0Zp2oE9.js";import"./HeroIcon-B1UU-bNi.js";import"./Position-vVanCGRg.js";import"./WidgetStatus-BGTeA8_5.js";import"./Button-DZIhAVyO.js";import"./EmptyState-vF4mCw2S.js";import"./Skeleton-CsRDXq_3.js";import"./Form-zp7TQ_hP.js";import"./Kda-B4J8ftNI.js";import"./PosIcon-Cquqn5Gv.js";import"./RoleIcon-Cdec6VCE.js";import"./Segment-B1RGMmt7.js";import"./TeamLogo-OQS7GyTk.js";import"./MapChip-Zb76Kh7q.js";import"./TimeTiles-BHe2qvck.js";import"./data-D6Hu7dZN.js";import"./MiniGraph-BEEtjV8G.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CTN3p1Mm.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./LinePath-YVVT0c-W.js";import"./HeroBoard-t1xl6WUU.js";import"./DraftSlot-B9Vzv4lR.js";import"./EventFeed-Bm5SGoD3.js";import"./Tooltip-c68ZNoVT.js";import"./index-JvHAOoHI.js";import"./index-DYq0yJhG.js";import"./Popover-Cxx0Bzt5.js";import"./Combination-O5VwFh5F.js";import"./EventChip-CrW8cY6W.js";/* empty css                  */import"./Flash-nCJjBM_T.js";import"./ScoreBadge-p78UYLSa.js";/* empty css                 */function I({id:k,kase:v,status:D}){const y=x.useMemo(()=>M().now(),[]),[h,j]=x.useState(0),b=T(y);x.useEffect(()=>{const S=setInterval(()=>j(L=>L+1e3),1e3);return()=>clearInterval(S)},[]);const E=b.find(S=>S.id===k)??b[0];return w.jsx(C,{m:E,now:y+h,kase:v,status:D})}const Er={title:"Движок/Расписание/Карточка матча/LiveCard v2",component:I,parameters:{layout:"padded"},decorators:[k=>w.jsx("div",{style:{width:1376},children:w.jsx(k,{})})],argTypes:{id:{control:"select",options:["f-s3","f-draft","f-1","f-x","f-d1"],description:"Матч примера: f-s3 до матча · f-draft драфт · f-1 идёт · f-x идёт, смена перевеса · f-d1 завершён"},kase:{control:"select",options:[void 0,"startDelay","waiting","delayed","cancel","subMatch","subTour","between","nodata","offline"],description:"Особый случай"},status:{control:"inline-radio",options:["ready","loading","error"],description:"Данные: готово · загрузка · ошибка"}}},r={name:"До матча",args:{id:"f-s3"}},e={name:"До матча · задержка старта",args:{id:"f-s3",kase:"startDelay"}},s={name:"До матча · ждём старта",args:{id:"f-s3",kase:"waiting"}},a={name:"До матча · перенесён",args:{id:"f-s3",kase:"delayed"}},o={name:"До матча · замена в составе",args:{id:"f-s3",kase:"subMatch"}},t={name:"До матча · стенд-ин",args:{id:"f-s3",kase:"subTour"}},n={name:"До матча · отменён",args:{id:"f-s3",kase:"cancel"}},i={args:{id:"f-draft"}},m={args:{id:"f-1"}},c={tags:["живая"],name:"Идёт · смена перевеса",args:{id:"f-x"}},p={name:"Между картами",args:{id:"f-1",kase:"between"}},d={tags:["живая"],name:"Идёт · нет данных о золоте",args:{id:"f-1",kase:"nodata"}},u={tags:["живая"],name:"Идёт · нет данных и трансляции",args:{id:"f-1",kase:"offline"}},f={args:{id:"f-d1"}},g={args:{id:"f-1",status:"loading"}},l={args:{id:"f-1",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
  tags: ['живая'],
  name: 'Идёт · смена перевеса',
  args: {
    id: 'f-x'
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Между картами',
  args: {
    id: 'f-1',
    kase: 'between'
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'Идёт · нет данных о золоте',
  args: {
    id: 'f-1',
    kase: 'nodata'
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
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
}`,...l.parameters?.docs?.source}}};const Lr=["ДоМатча","Задержка","ЖдёмСтарта","Перенесён","Замена","СтендИн","Отменён","Драфт","Идёт","ИдётСменаПеревеса","МеждуКартами","НетДанных","НетТрансляции","Завершён","Загрузка","Ошибка"];export{Lr as __namedExportsOrder,Er as default,r as ДоМатча,i as Драфт,s as ЖдёмСтарта,f as Завершён,g as Загрузка,e as Задержка,o as Замена,m as Идёт,c as ИдётСменаПеревеса,p as МеждуКартами,d as НетДанных,u as НетТрансляции,n as Отменён,l as Ошибка,a as Перенесён,t as СтендИн};
