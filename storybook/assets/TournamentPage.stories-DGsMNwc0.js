import{t as h}from"./storyArgs-BG3TjA0a.js";import{r as m,j as e}from"./iframe-DnMi1Vj5.js";import{N as v}from"./News-kM_zGy7u.js";import"./NewsRow-fpThQleY.js";import"./NewsMore-BEsXvUq_.js";import"./NewsPill-CNjyPT5k.js";import"./index-CHJzGuNc.js";import{S as x}from"./SiteHeader-g7lEe0Ey.js";import{F as T}from"./Format-B3UBTxN9.js";import{G as w}from"./GroupStage-DizIPU-Y.js";import{T as j}from"./TourHeader-DNO5NROQ.js";import{H as E}from"./HeroStats-DqHZo0G-.js";import{P as _}from"./Participants-CU_Obrm1.js";import{P as y}from"./Positions-CNzrX2nH.js";import{T as I}from"./state-uALaCShp.js";import"./WidgetStatus-C6Bixm4B.js";import"./Button-B7Kffo-X.js";import"./Icon-DPY6D9e0.js";import"./EmptyState-CWFGTswN.js";import"./Skeleton-Cox793jn.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-D9HglYxn.js";import"./Segment-EGnmFp_3.js";import"./WidgetDock-Mjhs7mQK.js";import"./db-Dse3CVJf.js";import"./data-BcLgf4fw.js";import"./EntityTag-B5ob0UEB.js";import"./Avatar-Dw9JMyj5.js";import"./TierTag-BZtQ8kiK.js";import"./SearchField-BIMydcwM.js";import"./data-CA-StmbF.js";import"./Wallet-BnCRASOX.js";import"./Points-Dj7x0Rr6.js";import"./tour-Bc_-6lQF.js";import"./format-COz5OLWE.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./heroes-C70rlWRX.js";import"./Flag-DFXBGSuq.js";import"./teams-C3BF8fQ4.js";import"./PosIcon-DxDg_PpV.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
