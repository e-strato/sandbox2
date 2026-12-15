import{r as h,j as l}from"./iframe-DnMi1Vj5.js";import{G as P,a as E}from"./goatscout-PCNmXBFG.js";import{u as G,f as R,d as w,S as _,a as O}from"./filter-url-CrgfvfB4.js";import{D as U}from"./db-Dse3CVJf.js";import{g as b,c as k}from"./liveData-Co0qahUn.js";import{T as q}from"./TopBanner-AV_wV9Bg.js";import{w as B}from"./demo-Gm6yHO2-.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-BtCBBbZM.js";import"./SiteHeader-DQZmZqro.js";import"./index-CHJzGuNc.js";import"./Avatar-Dw9JMyj5.js";import"./Icon-DPY6D9e0.js";import"./Button-B7Kffo-X.js";import"./Dialog-Bd-r3j46.js";import"./index-CrucK6o2.js";import"./Combination-DzPY7Uf9.js";import"./avatars-Cvq6XGYo.js";import"./Flag-DFXBGSuq.js";import"./MenuList-Coh6ZrI3.js";import"./Switch-BOIlv3P7.js";import"./Popover-Bmsj9KZd.js";import"./index-E8pSqFt1.js";import"./prefs-DQVnM796.js";import"./SearchField-BIMydcwM.js";import"./data-CA-StmbF.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-Dy6sUw5q.js";import"./EntityTag-B5ob0UEB.js";import"./Tooltip-09Y1s0fN.js";import"./GameIcon-BVODncow.js";import"./data-3rqDPB_c.js";import"./format-COz5OLWE.js";import"./SiteFooter-B35jKxf3.js";/* empty css                   */import"./Segment-EGnmFp_3.js";import"./EmptyState-CWFGTswN.js";import"./LiveCard-E6bxu4oz.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./WidgetStatus-C6Bixm4B.js";import"./Skeleton-Cox793jn.js";import"./Form-CviZA9g3.js";import"./Kda-Dbe_JzqY.js";import"./PosIcon-DxDg_PpV.js";import"./RoleIcon-CbHZtAPw.js";import"./MapChip-CHZmOFsJ.js";import"./TimeTiles-CrlqAWwO.js";import"./ScoreBadge-DYtosRt9.js";import"./HeroBoard-CiwpEJSv.js";import"./DraftSlot-pmIaP3vo.js";import"./MiniGraph-DzEwsQHx.js";import"./MiniGraph-BQ4D_EtK.js";import"./EventFeed-DjqSnVXD.js";import"./EventChip-CnKkfcv_.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-CfJDE1vV.js";import"./TourCards-C5F-66uW.js";import"./TierTag-BZtQ8kiK.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-BwP9PIdE.js";import"./clock-DvkKYK73.js";import"./draft-BatIiHQl.js";import"./teams-PlPFKAbQ.js";import"./TeamLogo-DKbVx-Ax.js";function V({seriesHref:t,spoil:f}){const e=G(),[g,S]=h.useState(()=>({...w(e),...R()})),F=r=>{S(r),O(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>U().now(),[]),y=b(x),T=l.jsx(q,{matches:y,pool:B(y,x),now:x,clock:k});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const or={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},a={args:{fixture:"live_after_event"}},i={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
