import{r as h,j as l}from"./iframe-ug78kZMs.js";import{G as P,a as E}from"./goatscout-PCNmXBFG.js";import{u as G,f as R,d as w,S as _,a as O}from"./filter-url-DChePN1j.js";import{D as U}from"./db-Dse3CVJf.js";import{g as b,c as k}from"./liveData-fjUwzGut.js";import{T as q}from"./TopBanner-jI1ch4O6.js";import{w as B}from"./demo-ClUUPbUK.js";import"./preload-helper-PPVm8Dsz.js";import"./SiteHeader-BP4mXqFz.js";import"./SiteHeader-C4INvm3S.js";import"./index-CxwgExPT.js";import"./Avatar-BjErmqNI.js";import"./Icon-CnczHc2c.js";import"./Button-fzEa0qAy.js";import"./Dialog-CfE8Tjsc.js";import"./index-DYrJKvof.js";import"./Combination-C82h1ohS.js";import"./avatars-BJroZQyv.js";import"./Flag-BPlrpFc6.js";import"./MenuList-C9pCk8FC.js";import"./Switch-DEP_iBSB.js";import"./Popover-BiDCEQty.js";import"./index-Ci2JvkxJ.js";import"./prefs-CVjH78_u.js";import"./SearchField-DLaRHuVM.js";import"./data-DjsZslRz.js";import"./mark-white-DDnwkuNo.js";import"./MatchTicker-D2yL5xWs.js";import"./EntityTag-7a2wt5zk.js";import"./Tooltip-FeySnVPc.js";import"./GameIcon-b2NpGAp2.js";import"./data-f4m4GVrm.js";import"./format-COz5OLWE.js";import"./SiteFooter-B_XAKMjR.js";/* empty css                   */import"./Segment-DA6lmZv4.js";import"./EmptyState-Dik_lvIE.js";import"./LiveCard-_5BUI171.js";import"./HeroIcon-BmPReFPE.js";import"./Position-BLi_s0jR.js";import"./WidgetStatus-Bv9LAQ8Q.js";import"./Skeleton-D3aapdSd.js";import"./Form-15r2PPxr.js";import"./Kda-DVgaZVu8.js";import"./PosIcon-BtpIHDKA.js";import"./RoleIcon-CsWSyt-v.js";import"./MapChip-CaT8D_D0.js";import"./TimeTiles-BalabK3L.js";import"./ScoreBadge-DAgqnDdO.js";import"./HeroBoard-CsemoMjk.js";import"./DraftSlot-DAjDlQUE.js";import"./MiniGraph-Id5NgaD6.js";import"./MiniGraph-CM2aS09C.js";import"./EventFeed-tWwqDtE6.js";import"./EventChip-Cdm3xuMc.js";/* empty css                  *//* empty css                 */import"./ScheduleBar-wUgHRVOg.js";import"./TourCards-BVc4mNdi.js";import"./TierTag-D_WGzmhh.js";/* empty css              *//* empty css                     *//* empty css                     *//* empty css                     *//* empty css                */import"./gold-BV35ddQu.js";import"./clock-2ZK1Efys.js";import"./draft-CuJ4A5QL.js";import"./teams-BMeH-yyJ.js";import"./TeamLogo-C2VC4vKU.js";function V({seriesHref:t,spoil:f}){const e=G(),[g,S]=h.useState(()=>({...w(e),...R()})),F=r=>{S(r),O(r)},I=(r,j)=>{const v=t?.(r,j,e.kind==="ready"?e.series.find(D=>D.id===r):void 0);v&&(location.href=v)},x=h.useMemo(()=>U().now(),[]),y=b(x),T=l.jsx(q,{matches:y,pool:B(y,x),now:x,clock:k});return l.jsx(_,{top:T,view:e,filter:g,onFilterChange:F,onOpenSeries:I,onRetry:()=>location.reload(),spoil:f})}V.__docgenInfo={description:"",methods:[],displayName:"SchedulePageV10Site",props:{seriesHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined",signature:{arguments:[{type:{name:"string"},name:"seriesId"},{type:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},name:"mapId"},{type:{name:"union",raw:"SeriesView | undefined",elements:[{name:"SeriesView"},{name:"undefined"}]},name:"s"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:"Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда"},spoil:{required:!1,tsType:{name:"boolean"},description:""}}};function C({fixture:t,spoil:f}){const e=E(t),[g,S]=h.useState(()=>w(e));return l.jsx(_,{view:e,filter:g,onFilterChange:S,onOpenSeries:()=>{},onRetry:()=>{},spoil:f},t)}const or={title:"Движок/Страницы/Расписание/v10",component:C,parameters:{layout:"fullscreen"},tags:["no-figma"],argTypes:{fixture:{control:"select",options:P,description:"Снимок моков GoatScout 0.2.2"},spoil:{control:"boolean",description:"Скрывать счёт"}}},s={name:"По расписанию",args:{fixture:"scheduled"}},a={args:{fixture:"live_after_event"}},i={name:"Данные могли устареть",args:{fixture:"stale"}},n={name:"Нет связи с источником",args:{fixture:"offline"}},m={args:{fixture:"finished"}},p={name:"Матчей нет",args:{fixture:"empty"}},c={args:{fixture:"loading"}},u={name:"Ошибка · «Повторить»",args:{fixture:"error"}},d={name:"Скрывать счёт",args:{fixture:"live_after_event",spoil:!0}},o={name:"На сайте · наши матчи",render:()=>l.jsx(V,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
