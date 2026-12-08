import{t as h}from"./storyArgs-CQYRQWus.js";import{r as m,j as e}from"./iframe-BXhhAlXp.js";import{N as v}from"./News-D7UyzURU.js";import"./NewsRow-BxnRhv5i.js";import"./NewsMore-W4tr12I9.js";import"./NewsPill-CQ2Q9i14.js";import"./index-U2dOGBQV.js";import{S as x}from"./SiteHeader-Csy4fic3.js";import{F as T}from"./Format-DMcKa-IA.js";import{G as w}from"./GroupStage-B_UwvjaZ.js";import{T as j}from"./TourHeader-BVSh1gWC.js";import{H as E}from"./HeroStats-CFWNYIbj.js";import{P as _}from"./Participants-B4SkX9h3.js";import{P as y}from"./Positions-D9cIZzIA.js";import{T as I}from"./state-20TGdwqv.js";import"./WidgetStatus-CnrcJCNg.js";import"./Button-BvWPUSwF.js";import"./Icon-4Z-8llRr.js";import"./EmptyState-DN4HtjNq.js";import"./Skeleton-DXev338o.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-DMXyzU9V.js";import"./Segment-Xkt23jIF.js";import"./WidgetDock-b7cAMuZ3.js";import"./db-C0JPCiI4.js";import"./data-DGpQ4qQg.js";import"./EntityTag-nW7JiRAZ.js";import"./Avatar-Bw1icOqo.js";import"./TierTag-4D9NZUMJ.js";import"./SearchField-JPS2sqAk.js";import"./data-DFBxftd5.js";import"./Wallet-CFDslDEj.js";import"./Points-zrpFBBr0.js";import"./tour-CBOz1tfJ.js";import"./format-CX8-8sml.js";import"./HeroIcon-Bd8Dphwn.js";import"./Position-BBy3LY5t.js";import"./heroes-lXt6ptK7.js";import"./Flag-Cn20jGTq.js";import"./teams-Ccz6mv5s.js";import"./PosIcon-DBneJCvr.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
