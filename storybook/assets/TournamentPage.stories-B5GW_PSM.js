import{t as h}from"./storyArgs-Dx-iCQj3.js";import{r as m,j as e}from"./iframe-QKJCmgoX.js";import{N as v}from"./News-maEtIU-4.js";import"./NewsRow-p1i7Vo0Z.js";import"./NewsMore-jhIseFdJ.js";import"./NewsPill-C4ceuSSN.js";import"./index-Bzw9eapr.js";import{S as x}from"./SiteHeader-C3HQXGHk.js";import{F as T}from"./Format-Cq-55ZtJ.js";import{G as w}from"./GroupStage-BxmNWyQZ.js";import{T as j}from"./TourHeader-DUbLYfR3.js";import{H as E}from"./HeroStats-C3-E1kua.js";import{P as _}from"./Participants-OLEoiGme.js";import{P as y}from"./Positions-C7nrh40T.js";import{T as I}from"./state-CEC3NBVu.js";import"./WidgetStatus-BB3gPlKQ.js";import"./Button-DhilI3Yu.js";import"./Icon-ps1gFHf-.js";import"./EmptyState-BTqXH-4c.js";import"./Skeleton-OIUrUb1G.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-BeEJWd0C.js";import"./Segment-Di29CQ3H.js";import"./WidgetDock-BdmMvk2f.js";import"./db-C0JPCiI4.js";import"./data-Ci0nZWky.js";import"./EntityTag-DJDeLEcM.js";import"./Avatar-MtXzHTCh.js";import"./TierTag-CzvPXuNc.js";import"./SearchField-IYvTLRCR.js";import"./data-BBGomvQF.js";import"./Wallet-BX7CN5l7.js";import"./Points-sdi0Cr73.js";import"./tour-DKtIE9bE.js";import"./format-CX8-8sml.js";import"./HeroIcon-D6G0_Hmq.js";import"./Position-CiFX7FMk.js";import"./heroes-B2nRBXZG.js";import"./Flag-C0_zTcpw.js";import"./teams-Cv1vkDPB.js";import"./PosIcon-DpLbAzq5.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
