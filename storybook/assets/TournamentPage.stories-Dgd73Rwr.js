import{t as h}from"./storyArgs-DNLIZoJj.js";import{r as m,j as e}from"./iframe-B7-ZZJ0k.js";import{N as v}from"./News-ClVEqkCr.js";import"./NewsRow-Bz4_c6Tx.js";import"./NewsMore-CunHEEtj.js";import"./NewsPill-Doap6Atc.js";import"./index-B73PWW5j.js";import{S as x}from"./SiteHeader-Duoo6XDb.js";import{F as T}from"./Format-RJ4dOCwD.js";import{G as w}from"./GroupStage-BGf2J4qy.js";import{T as j}from"./TourHeader-Baj_gbZW.js";import{H as E}from"./HeroStats-xin0QHvb.js";import{P as _}from"./Participants-DmWRSHfS.js";import{P as y}from"./Positions-BWPTojj7.js";import{T as I}from"./state-DaSna9nF.js";import"./WidgetStatus-CB_U2h4s.js";import"./Button-BGw9Erzn.js";import"./Icon-2fRG_IWn.js";import"./EmptyState-DfzyXfXK.js";import"./Skeleton-BXC91rJr.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-B3tQK-iH.js";import"./Segment-IxyBFd_o.js";import"./WidgetDock-8VvpmFTY.js";import"./db-Dse3CVJf.js";import"./data-dA9vliCR.js";import"./EntityTag-VZwiK6Ys.js";import"./Avatar-m0XJNG1_.js";import"./TierTag-BEsQv8Aa.js";import"./SearchField-D0-Bu2VM.js";import"./data-DRksWldq.js";import"./Wallet-hMtKFxMz.js";import"./Points-BfHtaRvL.js";import"./tour-D2tRy-Jj.js";import"./format-COz5OLWE.js";import"./HeroIcon-BhJ7ahhn.js";import"./Position-mH2r8DUp.js";import"./heroes-BvHKOtNu.js";import"./Flag-DKyP3qIg.js";import"./teams-Cxn1GKqx.js";import"./PosIcon-CcjE9HJP.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
