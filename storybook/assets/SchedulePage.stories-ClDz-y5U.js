import{r as h,j as l}from"./iframe-Ms2K00ds.js";import{G as P,a as E}from"./goatscout-PCNmXBFG.js";import{u as G,f as R,d as w,S as _,a as O}from"./filter-url-Vq2oaum3.js";import{D as U}from"./db-Dse3CVJf.js";import{g as b,c as k}from"./liveData-CV7WWYNC.js";import{T as q}from"./TopBanner-Z4H4Kam-.js";import{w as B}from"./demo-CowN5dJc.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-CNn-ayYI.js";import"./SiteHeader-h-hI37-s.js";import"./index-CHJzGuNc.js";import"./Avatar-Bij5LxoN.js";import"./Icon-CILVzKW4.js";import"./Button-MruS5rfx.js";import"./Dialog-BanEwjAI.js";import"./index-CgH3bnXO.js";import"./Combination-B7G-NwBo.js";import"./avatars-i7uH1T4d.js";import"./Flag-WwQMEmmg.js";import"./MenuList-DRqmOy57.js";import"./Switch-DHe8jwbe.js";import"./Popover-_Tr1TJrr.js";import"./index-CoddrA6g.js";import"./prefs-D_Ee1dWQ.js";import"./SearchField-Cwchltf1.js";import"./data-CA-StmbF.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-BgPTZXqm.js";import"./EntityTag-Ce6uMPvU.js";import"./Tooltip-DFmaIg40.js";import"./GameIcon-BT6MG20g.js";import"./data-3rqDPB_c.js";import"./format-COz5OLWE.js";import"./SiteFooter-CIwZvwDT.js";/* empty css                   */import"./Segment-BVwyhR7L.js";import"./EmptyState-B1EvFCsw.js";import"./LiveCard-B6g34vzW.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./WidgetStatus-NEi8OY4Y.js";import"./Skeleton-BFuVOhJQ.js";import"./Form-mV-SRbBC.js";import"./Kda-B7Oj3rCV.js";import"./PosIcon-WX-dNfwV.js";import"./RoleIcon-C0MTRPuw.js";import"./MapChip-CSuHM02d.js";import"./TimeTiles-CMU4btOq.js";import"./ScoreBadge-BX3RqnyI.js";import"./HeroBoard-219U9gmW.js";import"./DraftSlot-BRBUQz3l.js";import"./MiniGraph-BiLXtxIV.js";import"./MiniGraph-DgZmSjPV.js";import"./EventFeed-eJ9404GB.js";import"./EventChip-BC43opc5.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-B0_52LQB.js";import"./TourCards-BUkE7DiF.js";import"./TierTag-BLawnc2y.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-BwP9PIdE.js";import"./clock-DvvrruqI.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./TeamLogo-B755ILnb.js";function V({seriesHref:t,spoil:f}){const e=G(),[g,S]=h.useState(()=>({...w(e),...R()})),F=r=>{S(r),O(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>U().now(),[]),y=b(x),T=l.jsx(q,{matches:y,pool:B(y,x),now:x,clock:k});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const or={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},a={args:{fixture:"live_after_event"}},i={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'По расписанию',
  args: {
    fixture: 'scheduled'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    fixture: 'live_after_event'
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Данные могли устареть',
  args: {
    fixture: 'stale'
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Нет связи с источником',
  args: {
    fixture: 'offline'
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    fixture: 'finished'
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Матчей нет',
  args: {
    fixture: 'empty'
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    fixture: 'loading'
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Ошибка · «Повторить»',
  args: {
    fixture: 'error'
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Скрывать счёт',
  args: {
    fixture: 'live_after_event',
    spoil: true
  }
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'На сайте · наши матчи',
  render: () => <SchedulePageV10Site />
}`,...o.parameters?.docs?.source},description:{story:"Как на сайте: наши матчи (база лабы, ‼️ выдуманные идущие) в формате входа GoatScout — тот же путь данных",...o.parameters?.docs?.description}}};const tr=["ПоРасписанию","Идёт","ДанныеУстарели","НетСвязи","Завершён","МатчейНет","Загрузка","Ошибка","СкрытьСчёт","НаСайте"];export{tr as __namedExportsOrder,or as default,i as ДанныеУстарели,m as Завершён,c as Загрузка,a as Идёт,p as МатчейНет,o as НаСайте,n as НетСвязи,u as Ошибка,s as ПоРасписанию,d as СкрытьСчёт};
