import{r as h,j as l}from"./iframe-BX3W1Ymh.js";import{G as P,a as E}from"./goatscout-DlAfH50c.js";import{f as G,d as w,S as _,a as R}from"./filter-url-DmdfC0rc.js";import{D as O}from"./db-Dse3CVJf.js";import{u as U,d as b}from"./liveData-CFmE1mkF.js";import{T as k}from"./TopBanner-_oNusg5y.js";import{w as q}from"./demo-C5XqbvT3.js";import{u as B}from"./site-data-D3Dv0G8v.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-UBt5xXmZ.js";import"./Menu-DzKQ6zSn.js";import"./SiteHeader-BgLJUhbI.js";import"./index-CHGIE7bb.js";import"./Avatar-7MVWDeaq.js";import"./Icon-B0Zp2oE9.js";import"./Button-DZIhAVyO.js";import"./Dialog-55NJlFy_.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./avatars--evf9Pm0.js";import"./Flag-CoeqIEJB.js";import"./MenuList-C86UWW15.js";import"./Switch-CxqtKl80.js";import"./Popover-Cxx0Bzt5.js";import"./index-DYq0yJhG.js";import"./prefs-T7GKw_48.js";import"./SearchField-r7r7lvTr.js";import"./data-kVFK5hwZ.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DhPA9hIB.js";import"./EntityTag-Dkxw51u7.js";import"./Tooltip-c68ZNoVT.js";import"./GameIcon-D42V6V5j.js";import"./data-D6Hu7dZN.js";import"./format-COz5OLWE.js";import"./SiteFooter-Dxoo7KDO.js";/* empty css                   */import"./Segment-B1RGMmt7.js";import"./EmptyState-vF4mCw2S.js";import"./LiveCard-CyN7opdO.js";import"./HeroIcon-B1UU-bNi.js";import"./Position-vVanCGRg.js";import"./WidgetStatus-BGTeA8_5.js";import"./Skeleton-CsRDXq_3.js";import"./Form-zp7TQ_hP.js";import"./Kda-B4J8ftNI.js";import"./PosIcon-Cquqn5Gv.js";import"./RoleIcon-Cdec6VCE.js";import"./MapChip-Zb76Kh7q.js";import"./TimeTiles-BHe2qvck.js";import"./ScoreBadge-p78UYLSa.js";import"./HeroBoard-t1xl6WUU.js";import"./DraftSlot-B9Vzv4lR.js";import"./MiniGraph-CusV98tF.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CTN3p1Mm.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./LinePath-YVVT0c-W.js";import"./EventFeed-RENWTrh0.js";import"./EventChip-CrW8cY6W.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-p8lb5560.js";import"./TourCards-BwIHwx0M.js";import"./TierTag-Du7ZAOuH.js";import"./ScheduleBar-DLvQZaJi.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-DrdEabhN.js";import"./source-C3ftIie2.js";import"./draft-Srd1f4Vm.js";import"./teams-aLOsNsP7.js";import"./clock-DlvXExRC.js";import"./TopBanner-CTFK-wno.js";import"./TeamLogo-OQS7GyTk.js";function V({seriesHref:o,spoil:f}){const e=B(),[g,S]=h.useState(()=>({...w(e),...G()})),F=r=>{S(r),R(r)},I=(r,j)=>{const v=o?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>O().now(),[]),y=U(x),T=l.jsx(k,{matches:y,pool:q(y,x),now:x,clock:b});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:o,spoil:f}){const e=E(o),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},o)}const ur={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={tags:["живая"],name:"По расписанию",args:{fixture:"scheduled"}},i={args:{fixture:"live_after_event"}},a={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},t={tags:["живая"],name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'По расписанию',
  args: {
    fixture: 'scheduled'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    fixture: 'live_after_event'
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Данные могли устареть',
  args: {
    fixture: 'stale'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'На сайте · наши матчи',
  render: () => <SchedulePageV10Site />
}`,...t.parameters?.docs?.source},description:{story:"Как на сайте: наши матчи (база лабы, ‼️ выдуманные идущие) в формате входа GoatScout — тот же путь данных",...t.parameters?.docs?.description}}};const dr=["ПоРасписанию","Идёт","ДанныеУстарели","НетСвязи","Завершён","МатчейНет","Загрузка","Ошибка","СкрытьСчёт","НаСайте"];export{dr as __namedExportsOrder,ur as default,a as ДанныеУстарели,m as Завершён,c as Загрузка,i as Идёт,p as МатчейНет,t as НаСайте,n as НетСвязи,u as Ошибка,s as ПоРасписанию,d as СкрытьСчёт};
