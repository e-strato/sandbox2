import{t as h}from"./storyArgs-DmDtDJTV.js";import{r as m,j as e}from"./iframe-C-nnSbuy.js";import{N as v}from"./News-B_3Qe0B0.js";import"./NewsRow-BN46xqGX.js";import"./NewsMore-CMGOgelu.js";import"./NewsPill-xSY35Vaf.js";import"./index-1yvvs2yv.js";import{S as x}from"./SiteHeader-B7-iWsKO.js";import{F as T}from"./Format-CZzEA5cl.js";import{G as w}from"./GroupStage-Cg2Mfbvc.js";import{T as j}from"./TourHeader-atl9nUYN.js";import{H as E}from"./HeroStats-B8xKGqFb.js";import{P as _}from"./Participants-BS0Qy_CP.js";import{P as y}from"./Positions-DJukgnj3.js";import{T as I}from"./state-P_yTW5dB.js";import"./WidgetStatus-DvIRgb0J.js";import"./Button-DHGH5UeA.js";import"./Icon-CIoNk9R2.js";import"./EmptyState-CAbqIZYK.js";import"./Skeleton-Bgc5mN6m.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-DiyANUdc.js";import"./Segment-BYRCYPjU.js";import"./WidgetDock-CJHNwqt8.js";import"./db-C0JPCiI4.js";import"./data-Bi10q8Zn.js";import"./EntityTag-B__nVEy2.js";import"./Avatar-DqMtPKw0.js";import"./TierTag-DZVPJALZ.js";import"./SearchField-CQ2m-BcH.js";import"./data-UT_2Zvva.js";import"./Wallet-Dkcg0kKx.js";import"./Points-BCNssiyc.js";import"./tour-BL91xpmE.js";import"./format-CX8-8sml.js";import"./HeroIcon-D4mp802d.js";import"./Position-BhXGtAtQ.js";import"./heroes-DK1M6U-8.js";import"./Flag-B3SiPdLO.js";import"./teams-CxAWkvGs.js";import"./PosIcon-AjtVFpDL.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
 главная колонка — групповой этап, участники, игроки по позициям, статистика героев; справа (340, прилипает) — формат и новости турнира.`,methods:[],displayName:"TournamentPage",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""},who:{required:!0,tsType:{name:"Who"},description:""},viewer:{required:!1,tsType:{name:"Viewer"},description:"",defaultValue:{value:"'in'",computed:!1}}}};const{tour:U,who:N}=h,ge={title:"Сайт/Страницы/Турнир",component:l,parameters:{layout:"fullscreen",viewport:{defaultViewport:"d1440"},docs:{description:{component:"Страница турнира целиком. Состояния — как в песочнице: «Турнир» × «Кто смотрит». Окно — 1440."}}},argTypes:{tour:U,who:N,viewer:{control:"inline-radio",options:["in","guest"],description:"Зритель в шапке сайта: in — вошёл · guest — гость"}}},o={name:"Universe Ep. 7 · Зритель",args:{tour:"ep7",who:"fan"}},s={name:"Universe Ep. 7 · Редактор",args:{tour:"ep7",who:"ed"}},i={name:"TI 2026 · Зритель",args:{tour:"ti",who:"fan"}},a={name:"TI 2026 · Редактор",args:{tour:"ti",who:"ed"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Зритель',
  args: {
    tour: 'ep7',
    who: 'fan'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Редактор',
  args: {
    tour: 'ep7',
    who: 'ed'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Зритель',
  args: {
    tour: 'ti',
    who: 'fan'
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Редактор',
  args: {
    tour: 'ti',
    who: 'ed'
  }
}`,...a.parameters?.docs?.source}}};const he=["Universe","UniverseEd","TI","TIEd"];export{i as TI,a as TIEd,o as Universe,s as UniverseEd,he as __namedExportsOrder,ge as default};
