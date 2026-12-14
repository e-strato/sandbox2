import{r as h,j as l}from"./iframe-oW9t6g_t.js";import{G as P,a as E}from"./goatscout-PCNmXBFG.js";import{u as G,f as R,d as w,S as _,a as O}from"./filter-url-DLuAmXcM.js";import{D as U}from"./db-Dse3CVJf.js";import{g as b,c as k}from"./liveData-BU1jrHtu.js";import{T as q}from"./TopBanner-jy02D7Na.js";import{w as B}from"./demo-C01Vj0QZ.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-BAADV3jp.js";import"./SiteHeader-lrX_FwWq.js";import"./index-B73PWW5j.js";import"./Avatar-BFNi_KI2.js";import"./Icon-CK4Jw_kg.js";import"./Button-CDvGPhqd.js";import"./Dialog-BkSgYT3i.js";import"./index-C3lWGZlL.js";import"./Combination-DhF7t48j.js";import"./avatars-BoQ94ekj.js";import"./Flag-DvhNVcGd.js";import"./MenuList-Dfu_gd3v.js";import"./Switch-C4u-HiHm.js";import"./Popover-DxMKgq5S.js";import"./index-D2CNQr5D.js";import"./prefs-DTT3aWeh.js";import"./SearchField-D9ooFaI_.js";import"./data-DRksWldq.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-D1-Sud-p.js";import"./EntityTag-4t9lBSg0.js";import"./Tooltip-Cz-9WbdW.js";import"./GameIcon-y_zEk_Ma.js";import"./data-D6kop8ZE.js";import"./format-COz5OLWE.js";import"./SiteFooter-BeIfP1NC.js";/* empty css                   */import"./Segment-Tq7y9lBi.js";import"./EmptyState-AM03YAhf.js";import"./LiveCard-BWMwFwxc.js";import"./HeroIcon-xjKssYnU.js";import"./Position-nTQ2MWfw.js";import"./WidgetStatus-BMrJdJ0d.js";import"./Skeleton-DpTh_mpN.js";import"./Form-C0Gd6DhE.js";import"./Kda-rXkw1v4L.js";import"./PosIcon-glb4XRxz.js";import"./RoleIcon-Cdp2DDdX.js";import"./MapChip-BmKFot7B.js";import"./TimeTiles-BqczfOQ_.js";import"./ScoreBadge-emwHVbom.js";import"./HeroBoard-Cq6iqNac.js";import"./DraftSlot-dKHD7k1d.js";import"./MiniGraph-CQzeMLzQ.js";import"./MiniGraph-BRqqWv_s.js";import"./EventFeed-CYz_ir9t.js";import"./EventChip-2z4lojjl.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-DwH2zHQC.js";import"./TourCards-C9OJbjJK.js";import"./TierTag-C-PVRa_D.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-QExvAfua.js";import"./clock-iw7HIsqq.js";import"./draft-k-7jtb9e.js";import"./teams-D687PVh5.js";import"./TeamLogo-DSROxO1P.js";function V({seriesHref:t,spoil:f}){const e=G(),[g,S]=h.useState(()=>({...w(e),...R()})),F=r=>{S(r),O(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>U().now(),[]),y=b(x),T=l.jsx(q,{matches:y,pool:B(y,x),now:x,clock:k});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const or={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},a={args:{fixture:"live_after_event"}},i={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
