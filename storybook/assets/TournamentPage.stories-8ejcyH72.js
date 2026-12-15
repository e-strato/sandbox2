import{t as h}from"./storyArgs-BeJxWUDz.js";import{r as m,j as e}from"./iframe-ug78kZMs.js";import{N as v}from"./News-CSXKlCtP.js";import"./NewsRow-BDYhEqan.js";import"./NewsMore-DRASe9ji.js";import"./NewsPill-BOCBS7UT.js";import"./index-CxwgExPT.js";import{S as x}from"./SiteHeader-D1C1cuWe.js";import{F as T}from"./Format-CTqqbZAk.js";import{G as w}from"./GroupStage-28h2a-37.js";import{T as j}from"./TourHeader-CoJ-ZiD2.js";import{H as E}from"./HeroStats-DMFgEUmf.js";import{P as _}from"./Participants-UFbGqsaC.js";import{P as y}from"./Positions-Bjg7m73J.js";import{T as I}from"./state-CZe4NcP0.js";import"./WidgetStatus-Bv9LAQ8Q.js";import"./Button-fzEa0qAy.js";import"./Icon-CnczHc2c.js";import"./EmptyState-Dik_lvIE.js";import"./Skeleton-D3aapdSd.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-1g7yC7A6.js";import"./Segment-DA6lmZv4.js";import"./WidgetDock-DuhLNPsq.js";import"./db-Dse3CVJf.js";import"./data-BOn333DC.js";import"./EntityTag-7a2wt5zk.js";import"./Avatar-BjErmqNI.js";import"./TierTag-D_WGzmhh.js";import"./SearchField-DLaRHuVM.js";import"./data-DjsZslRz.js";import"./Wallet-B2hrYaH1.js";import"./Points-DLyqvP5a.js";import"./tour-CYLQRNoV.js";import"./format-COz5OLWE.js";import"./HeroIcon-BmPReFPE.js";import"./Position-BLi_s0jR.js";import"./heroes-Hlrs7Qw9.js";import"./Flag-BPlrpFc6.js";import"./teams-kWNt8gJw.js";import"./PosIcon-BtpIHDKA.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
