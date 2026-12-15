import{r as h,j as l}from"./iframe-DysenJnR.js";import{G as P,b as E}from"./goatscout-DSlMJMXv.js";import{f as G,d as w,S as _,a as R}from"./filter-url-C65rwipF.js";import{D as b}from"./db-Dse3CVJf.js";import{u as O,d as U}from"./liveData-GdGfWorn.js";import{T as k}from"./TopBanner-M7x6r843.js";import{w as q}from"./demo-BMA9q-60.js";import{u as B}from"./site-data-B85lorsd.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-mZL5pkvd.js";import"./SiteHeader-CdMl9dhc.js";import"./index-Beu74ywm.js";import"./Avatar-BCjDTFbJ.js";import"./Icon-CTNc4azi.js";import"./Button-JBJ7lLU9.js";import"./Dialog-vEZkeH4E.js";import"./index-SNGhNFXx.js";import"./Combination-CCJAvBNi.js";import"./avatars-DSSCWyvV.js";import"./Flag-CBamvPd7.js";import"./MenuList-Cf5IxhSK.js";import"./Switch-D-Wk0oXL.js";import"./Popover-C-lDKQh1.js";import"./index-mwwnAhKV.js";import"./prefs-BHbN8el_.js";import"./SearchField-BVYVpgER.js";import"./data-18h13WW9.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DVewgneR.js";import"./EntityTag-CCTDHiF1.js";import"./Tooltip-Rh0zZbbw.js";import"./GameIcon-D9W4RMpB.js";import"./data-CZVQ4z4I.js";import"./format-COz5OLWE.js";import"./SiteFooter-F9-ojMK2.js";/* empty css                   */import"./Segment-C-WuTvEr.js";import"./EmptyState-BR21GLwO.js";import"./LiveCard-OPg616mR.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./WidgetStatus-C4kMwXDf.js";import"./Skeleton-_Es4jiVJ.js";import"./Form-BbpOZNb4.js";import"./Kda-BM0pI6Sj.js";import"./PosIcon-9mkfS9UV.js";import"./RoleIcon-CZ_Paany.js";import"./MapChip-Dfxj3aaH.js";import"./TimeTiles-DGH7J8w1.js";import"./ScoreBadge-Bd9FRZdR.js";import"./HeroBoard-C-oBCr_Z.js";import"./DraftSlot-DVRzsN0K.js";import"./MiniGraph-C503IRqh.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CvNsFCaS.js";import"./D3ShapeFactories-CpO04wCq.js";import"./LinePath-BMYKPT6x.js";import"./EventFeed-sttfQX8R.js";import"./EventChip-BdgiOSR1.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-kga_EBSw.js";import"./TourCards-DTVVEkp6.js";import"./TierTag-BbjzA5JF.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-BPITGqMh.js";import"./source-C3ftIie2.js";import"./draft-Dk-IUM4k.js";import"./teams-pz7L35zr.js";import"./clock-DFDbRkas.js";import"./TeamLogo-DksvxhSm.js";function V({seriesHref:t,spoil:f}){const e=B(),[g,S]=h.useState(()=>({...w(e),...G()})),F=r=>{S(r),R(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>b().now(),[]),y=O(x),T=l.jsx(k,{matches:y,pool:q(y,x),now:x,clock:U});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const mr={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},i={args:{fixture:"live_after_event"}},a={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'На сайте · наши матчи',
  render: () => <SchedulePageV10Site />
}`,...o.parameters?.docs?.source},description:{story:"Как на сайте: наши матчи (база лабы, ‼️ выдуманные идущие) в формате входа GoatScout — тот же путь данных",...o.parameters?.docs?.description}}};const pr=["ПоРасписанию","Идёт","ДанныеУстарели","НетСвязи","Завершён","МатчейНет","Загрузка","Ошибка","СкрытьСчёт","НаСайте"];export{pr as __namedExportsOrder,mr as default,a as ДанныеУстарели,m as Завершён,c as Загрузка,i as Идёт,p as МатчейНет,o as НаСайте,n as НетСвязи,u as Ошибка,s as ПоРасписанию,d as СкрытьСчёт};
