import{t as h}from"./storyArgs-OHXiWQbN.js";import{r as m,j as e}from"./iframe-DysenJnR.js";import{N as v}from"./News-BFbl634r.js";import"./NewsRow-D0W93ruY.js";import"./NewsMore-AR6qhoTn.js";import"./NewsPill-DxFx7Qhq.js";import"./index-Beu74ywm.js";import{S as x}from"./SiteHeader-DKcw2yq1.js";import{F as T}from"./Format-DzdtKzYq.js";import{G as w}from"./GroupStage-C9-kovTF.js";import{T as j}from"./TourHeader-ZF6pXxO-.js";import{H as E}from"./HeroStats-Bxz7GFSy.js";import{P as _}from"./Participants-ClXBk9rb.js";import{P as y}from"./Positions-v1yx1rgG.js";import{T as I}from"./state-D6msdKM5.js";import"./WidgetStatus-C4kMwXDf.js";import"./Button-JBJ7lLU9.js";import"./Icon-CTNc4azi.js";import"./EmptyState-BR21GLwO.js";import"./Skeleton-_Es4jiVJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-BQOJeeZV.js";import"./Segment-C-WuTvEr.js";import"./WidgetDock-h-zfwVAp.js";import"./db-Dse3CVJf.js";import"./data-B7GSWhow.js";import"./EntityTag-CCTDHiF1.js";import"./Avatar-BCjDTFbJ.js";import"./TierTag-BbjzA5JF.js";import"./SearchField-BVYVpgER.js";import"./data-18h13WW9.js";import"./Wallet-CWSZr4og.js";import"./Points-BKAJD2Og.js";import"./tour-AvURV2AE.js";import"./format-COz5OLWE.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./heroes-rZ1nU8Ln.js";import"./Flag-CBamvPd7.js";import"./teams-CNnhpEXd.js";import"./PosIcon-9mkfS9UV.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
