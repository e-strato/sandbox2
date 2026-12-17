import{r as x,j as d}from"./iframe-BX3W1Ymh.js";import{G as S,a as _}from"./goatscout-DlAfH50c.js";import{S as v,a as h}from"./SchedulePageSite-DU88zmIF.js";import{d as y}from"./filter-url-DmdfC0rc.js";import"./preload-helper-PPVm8Dsz.js";import"./db-Dse3CVJf.js";import"./liveData-CFmE1mkF.js";import"./index-CHGIE7bb.js";import"./gold-DrdEabhN.js";import"./source-C3ftIie2.js";import"./draft-Srd1f4Vm.js";import"./teams-aLOsNsP7.js";import"./clock-DlvXExRC.js";import"./TopBanner-CTFK-wno.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./Icon-B0Zp2oE9.js";import"./demo-C5XqbvT3.js";import"./TeamLogo-OQS7GyTk.js";import"./TierTag-Du7ZAOuH.js";import"./data-D6Hu7dZN.js";import"./site-data-D3Dv0G8v.js";import"./SiteHeader-UBt5xXmZ.js";import"./Menu-DzKQ6zSn.js";import"./SiteHeader-BgLJUhbI.js";import"./Button-DZIhAVyO.js";import"./Dialog-55NJlFy_.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./avatars--evf9Pm0.js";import"./Flag-CoeqIEJB.js";import"./MenuList-C86UWW15.js";import"./Switch-CxqtKl80.js";import"./Popover-Cxx0Bzt5.js";import"./index-DYq0yJhG.js";import"./prefs-T7GKw_48.js";import"./SearchField-r7r7lvTr.js";import"./data-kVFK5hwZ.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-DhPA9hIB.js";import"./Tooltip-c68ZNoVT.js";import"./GameIcon-D42V6V5j.js";import"./format-COz5OLWE.js";import"./SiteFooter-Dxoo7KDO.js";/* empty css                   */import"./Segment-B1RGMmt7.js";import"./GamesFilter-FZ3pc5bQ.js";import"./EmptyState-vF4mCw2S.js";import"./LiveCard-CyN7opdO.js";import"./HeroIcon-B1UU-bNi.js";import"./Position-vVanCGRg.js";import"./WidgetStatus-BGTeA8_5.js";import"./Skeleton-CsRDXq_3.js";import"./Form-zp7TQ_hP.js";import"./Kda-B4J8ftNI.js";import"./PosIcon-Cquqn5Gv.js";import"./RoleIcon-Cdec6VCE.js";import"./MapChip-Zb76Kh7q.js";import"./TimeTiles-BHe2qvck.js";import"./ScoreBadge-p78UYLSa.js";import"./HeroBoard-t1xl6WUU.js";import"./DraftSlot-B9Vzv4lR.js";import"./MiniGraph-CusV98tF.js";import"./MiniGraph-CXcXdakp.js";import"./linear-D5KQICbw.js";import"./Area-CTN3p1Mm.js";import"./D3ShapeFactories-CtMF72Mm.js";import"./LinePath-YVVT0c-W.js";import"./EventFeed-RENWTrh0.js";import"./EventChip-CrW8cY6W.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-p8lb5560.js";import"./TourCards-BwIHwx0M.js";import"./ScheduleBar-DLvQZaJi.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */function j({fixture:c,spoil:g}){const u=_(c),[l,f]=x.useState(()=>y(u));return d.jsx(v,{view:u,filter:l,onFilterChange:f,onOpenSeries:()=>{},onRetry:()=>{},spoil:g},c)}const Wr={title:"Движок/Страницы/Расписание/v12",component:j,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:S,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},e={tags:["живая"],name:"По расписанию",args:{fixture:"scheduled"}},t={args:{fixture:"live_after_event"}},o={name:"Данные могли устареть",args:{fixture:"stale"}},s={name:"Нет связи с источником",args:{fixture:"offline"}},a={tags:["живая"],args:{fixture:"finished"}},i={name:"Матчей нет",args:{fixture:"empty"}},m={tags:["живая"],args:{fixture:"loading"}},p={name:"Ошибка · «Повторить»",args:{fixture:"error"}},n={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},r={tags:["живая"],name:"На сайте · наши матчи",render:()=>d.jsx(h,{})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'По расписанию',
  args: {
    fixture: 'scheduled'
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    fixture: 'live_after_event'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Данные могли устареть',
  args: {
    fixture: 'stale'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Нет связи с источником',
  args: {
    fixture: 'offline'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  args: {
    fixture: 'finished'
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Матчей нет',
  args: {
    fixture: 'empty'
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  args: {
    fixture: 'loading'
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Ошибка · «Повторить»',
  args: {
    fixture: 'error'
  }
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Скрывать счёт',
  args: {
    fixture: 'live_after_event',
    spoil: true
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'На сайте · наши матчи',
  render: () => <SchedulePageV11Site />
}`,...r.parameters?.docs?.source},description:{story:"Как на сайте: наши матчи (база лабы, ‼️ выдуманные идущие) в формате входа GoatScout — тот же путь данных",...r.parameters?.docs?.description}}};const Yr=["ПоРасписанию","Идёт","ДанныеУстарели","НетСвязи","Завершён","МатчейНет","Загрузка","Ошибка","СкрытьСчёт","НаСайте"];export{Yr as __namedExportsOrder,Wr as default,o as ДанныеУстарели,a as Завершён,m as Загрузка,t as Идёт,i as МатчейНет,r as НаСайте,s as НетСвязи,p as Ошибка,e as ПоРасписанию,n as СкрытьСчёт};
