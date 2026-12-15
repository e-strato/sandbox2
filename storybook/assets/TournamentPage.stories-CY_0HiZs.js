import{t as h}from"./storyArgs-BYeh-son.js";import{r as m,j as e}from"./iframe-Ms2K00ds.js";import{N as v}from"./News-DSRMgGKQ.js";import"./NewsRow-DTcED1ru.js";import"./NewsMore-D9KNZFob.js";import"./NewsPill-xBjwKAO3.js";import"./index-CHJzGuNc.js";import{S as x}from"./SiteHeader-B7nkYcbF.js";import{F as T}from"./Format-vbrt-rr4.js";import{G as w}from"./GroupStage-D1gCcRZV.js";import{T as j}from"./TourHeader-3noE60U3.js";import{H as E}from"./HeroStats-0IoRfoga.js";import{P as _}from"./Participants-D-bGs01f.js";import{P as y}from"./Positions-C6g8jx-I.js";import{T as I}from"./state-uALaCShp.js";import"./WidgetStatus-NEi8OY4Y.js";import"./Button-MruS5rfx.js";import"./Icon-CILVzKW4.js";import"./EmptyState-B1EvFCsw.js";import"./Skeleton-BFuVOhJQ.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-C4eBNY1m.js";import"./Segment-BVwyhR7L.js";import"./WidgetDock-D3Kd-lsc.js";import"./db-Dse3CVJf.js";import"./data-BcLgf4fw.js";import"./EntityTag-Ce6uMPvU.js";import"./Avatar-Bij5LxoN.js";import"./TierTag-BLawnc2y.js";import"./SearchField-Cwchltf1.js";import"./data-CA-StmbF.js";import"./Wallet-BBJl1sbF.js";import"./Points-DEiTOc1u.js";import"./tour-Bc_-6lQF.js";import"./format-COz5OLWE.js";import"./HeroIcon-4LKoxv7q.js";import"./Position-_VNBPtHF.js";import"./heroes-C70rlWRX.js";import"./Flag-WwQMEmmg.js";import"./teams-C3BF8fQ4.js";import"./PosIcon-WX-dNfwV.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
