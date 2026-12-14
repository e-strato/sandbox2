import{r as h,j as l}from"./iframe-DR1nMtnk.js";import{G as P,a as E}from"./goatscout-PCNmXBFG.js";import{u as G,f as R,d as w,S as _,a as O}from"./filter-url-C3VzArxe.js";import{D as U}from"./db-Dse3CVJf.js";import{g as b,c as k}from"./liveData-D7cXdMdt.js";import{T as q}from"./TopBanner-DZywKITw.js";import{w as B}from"./demo-fi8JXsXU.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-CX5chMEV.js";import"./SiteHeader-DUupcSoY.js";import"./index-B73PWW5j.js";import"./Avatar-BUy8LjKS.js";import"./Icon-CPBztP-D.js";import"./Button-D9-UgcB_.js";import"./Dialog-hiDr1m0C.js";import"./index-B2mcu4Ju.js";import"./Combination-M24VKy-3.js";import"./avatars-CYidnGDt.js";import"./Flag-CaRdU-Gj.js";import"./MenuList-D12j4JEx.js";import"./Switch-BCjeZb6J.js";import"./Popover-CH6gterX.js";import"./index-C4uz0sPT.js";import"./prefs-DX3Ghz_F.js";import"./SearchField-L9PS-SsD.js";import"./data-DRksWldq.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DrF6BrmC.js";import"./EntityTag-uW9wsHQr.js";import"./Tooltip-D1dlXQBA.js";import"./GameIcon-di2lkEZF.js";import"./data-D6kop8ZE.js";import"./format-COz5OLWE.js";import"./SiteFooter-CleYAZYK.js";/* empty css                   */import"./Segment-DyhaFfoJ.js";import"./EmptyState-eok0KMRR.js";import"./LiveCard-B3qNrPfb.js";import"./HeroIcon-Bg3M_OlT.js";import"./Position-CE2CRmqf.js";import"./WidgetStatus-DhqTLsft.js";import"./Skeleton-BFZMcAo_.js";import"./Form-znoJrYIv.js";import"./Kda-DhusUZN5.js";import"./PosIcon-BNR6-chk.js";import"./RoleIcon-N9eGDkHk.js";import"./MapChip-cI8cwTke.js";import"./TimeTiles-CYtaVaIy.js";import"./ScoreBadge-CKrn4jeG.js";import"./HeroBoard-NlDAbVcH.js";import"./DraftSlot-DISqvtLe.js";import"./MiniGraph-D29pSxl5.js";import"./MiniGraph-3p7QZG6h.js";import"./EventFeed-CiZMFvXL.js";import"./EventChip-HGWbBkGT.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-CSH9Vm1q.js";import"./TourCards-DrAr1zT6.js";import"./TierTag-Cbd30oWr.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-QExvAfua.js";import"./clock-C6wBWJ4w.js";import"./draft-k-7jtb9e.js";import"./teams-D687PVh5.js";import"./TeamLogo-BlDfKcS2.js";function V({seriesHref:t,spoil:f}){const e=G(),[g,S]=h.useState(()=>({...w(e),...R()})),F=r=>{S(r),O(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>U().now(),[]),y=b(x),T=l.jsx(q,{matches:y,pool:B(y,x),now:x,clock:k});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const or={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},a={args:{fixture:"live_after_event"}},i={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
