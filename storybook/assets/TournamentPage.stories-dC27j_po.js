import{t as h}from"./storyArgs-BpVsX5PJ.js";import{r as m,j as e}from"./iframe-DR1nMtnk.js";import{N as v}from"./News-cLRovESQ.js";import"./NewsRow-BkRhh-mN.js";import"./NewsMore-DURD3W-4.js";import"./NewsPill-CS3hHq00.js";import"./index-B73PWW5j.js";import{S as x}from"./SiteHeader-CqPkHUXQ.js";import{F as T}from"./Format-eap6ozU_.js";import{G as w}from"./GroupStage-CKjhp53J.js";import{T as j}from"./TourHeader-Deqw8j_C.js";import{H as E}from"./HeroStats-BiiVvhkU.js";import{P as _}from"./Participants-IoUg0WQH.js";import{P as y}from"./Positions-aOLLBVC7.js";import{T as I}from"./state-DaSna9nF.js";import"./WidgetStatus-DhqTLsft.js";import"./Button-D9-UgcB_.js";import"./Icon-CPBztP-D.js";import"./EmptyState-eok0KMRR.js";import"./Skeleton-BFZMcAo_.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-BCFk5ZhB.js";import"./Segment-DyhaFfoJ.js";import"./WidgetDock-z-PNZF33.js";import"./db-Dse3CVJf.js";import"./data-dA9vliCR.js";import"./EntityTag-uW9wsHQr.js";import"./Avatar-BUy8LjKS.js";import"./TierTag-Cbd30oWr.js";import"./SearchField-L9PS-SsD.js";import"./data-DRksWldq.js";import"./Wallet-CLBjB5Lp.js";import"./Points-BmmxqKA7.js";import"./tour-D2tRy-Jj.js";import"./format-COz5OLWE.js";import"./HeroIcon-Bg3M_OlT.js";import"./Position-CE2CRmqf.js";import"./heroes-BvHKOtNu.js";import"./Flag-CaRdU-Gj.js";import"./teams-Cxn1GKqx.js";import"./PosIcon-BNR6-chk.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
