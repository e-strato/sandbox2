import{r as v,j as e}from"./iframe-BX3W1Ymh.js";import{b as k}from"./Menu-DzKQ6zSn.js";import{M as T}from"./MatchTicker-DhPA9hIB.js";import{u as q}from"./prefs-T7GKw_48.js";import"./SiteHeader-BgLJUhbI.js";import"./avatars--evf9Pm0.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-7MVWDeaq.js";import"./db-Dse3CVJf.js";import"./Icon-B0Zp2oE9.js";import"./Flag-CoeqIEJB.js";import"./Popover-Cxx0Bzt5.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./index-DYq0yJhG.js";import"./index-CHGIE7bb.js";import"./SearchField-r7r7lvTr.js";import"./data-kVFK5hwZ.js";import"./mark-white-DDnwkuNo.js";import"./EntityTag-Dkxw51u7.js";import"./Tooltip-c68ZNoVT.js";import"./GameIcon-D42V6V5j.js";import"./data-D6Hu7dZN.js";import"./format-COz5OLWE.js";import"./Button-DZIhAVyO.js";import"./Dialog-55NJlFy_.js";import"./MenuList-C86UWW15.js";import"./Switch-CxqtKl80.js";let b;function g(r){const{ticker:o=!0,matches:h,viewer:m="in",onLogin:u,onLogout:c,...y}=r,l=q(),[w,p]=v.useState(m),S=u||c?m:w,d=o&&l.ticker;return e.jsxs("div",{className:"site-header-wrap"+(d?"":" site-header--no-tk"),children:[d&&e.jsx(T,{matches:h,matchHref:b,spoil:l.spoil}),e.jsx(k,{...y,viewer:S,onLogin:u??(()=>p("in")),onLogout:c??(()=>p("guest"))})]})}g.__docgenInfo={description:"",methods:[],displayName:"SiteHeader",props:{active:{required:!1,tsType:{name:"union",raw:"SiteSection | 'profile' | ''",elements:[{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},{name:"literal",value:"'profile'"},{name:"literal",value:"''"}]},description:"Раздел, где стоит страница; '' — ничего не подсвечено; 'profile' — страница профиля: в меню аватара «Профиль» выделен"},viewer:{required:!1,tsType:{name:"Viewer"},description:"Вошёл — аватар; гость — «Войти»"},avatar:{required:!1,tsType:{name:"string"},description:"Картинка аватара (путь в базе лабы)"},unread:{required:!1,tsType:{name:"number"},description:"Непрочитанное — числом на углу аватара (по умолчанию из configureSiteNav)"},onNavigate:{required:!1,tsType:{name:"signature",type:"function",raw:"(s: SiteSection) => void",signature:{arguments:[{type:{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},name:"s"}],return:{name:"void"}}},description:""},onHome:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLogin:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Войти через Telegram»"},onLogout:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Выйти»"},onProfile:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"v8: не используется — профиля на MVP 1 нет"},ticker:{required:!1,tsType:{name:"boolean"},description:""},matches:{required:!1,tsType:{name:"Array",elements:[{name:"intersection",raw:`StripMatch & {
  game?: GameId
  /** Номер идущей карты */
  map?: number
  /** Dota 2 — минута карты */
  min?: number
  /** CS2 — текущий раунд */
  round?: number
  /** Между картами: драфт следующей или перерыв */
  phase?: 'draft' | 'break'
  /** Перенесён: start — прежнее время, to — новое (null — пока неизвестно) */
  moved?: { to: string | null }
}`,elements:[{name:"StripMatch"},{name:"signature",type:"object",raw:`{
  game?: GameId
  /** Номер идущей карты */
  map?: number
  /** Dota 2 — минута карты */
  min?: number
  /** CS2 — текущий раунд */
  round?: number
  /** Между картами: драфт следующей или перерыв */
  phase?: 'draft' | 'break'
  /** Перенесён: start — прежнее время, to — новое (null — пока неизвестно) */
  moved?: { to: string | null }
}`,signature:{properties:[{key:"game",value:{name:"GameId",required:!1}},{key:"map",value:{name:"number",required:!1},description:"Номер идущей карты"},{key:"min",value:{name:"number",required:!1},description:"Dota 2 — минута карты"},{key:"round",value:{name:"number",required:!1},description:"CS2 — текущий раунд"},{key:"phase",value:{name:"union",raw:"'draft' | 'break'",elements:[{name:"literal",value:"'draft'"},{name:"literal",value:"'break'"}],required:!1},description:"Между картами: драфт следующей или перерыв"},{key:"moved",value:{name:"signature",type:"object",raw:"{ to: string | null }",signature:{properties:[{key:"to",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}}]},required:!1},description:"Перенесён: start — прежнее время, to — новое (null — пока неизвестно)"}]}}]}],raw:"TickerMatch[]"},description:"Матчи строки вместо базы (истории)"}}};const Z={title:"Движок/Общие/Шапка сайта/SiteHeader v10",component:g,tags:["no-figma"],parameters:{layout:"fullscreen",docs:{description:{component:`v10: как v9, без «Dota 2 ⌄» — игры выбирает GamesFilter на страницах (лаба games-calendar v11, GS-016). Меню аватара — как v9 (MenuList v2 / Dialog / AvatarPicker). Вошёл — аватар → меню; гость — серый аватар → вход и язык в шапке.
 «Меню открыто» и «Гость · меню» открывают меню сами после загрузки. Ширина — как на страницах лабы при окне 1440: 1376`}}},decorators:[r=>e.jsx("div",{style:{width:1376,minHeight:360,margin:"0 var(--space-32)"},children:e.jsx(r,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes",""],description:"Раздел, где стоит страница"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар и меню; гость — серый аватар, «Войти через Telegram», язык в шапке"},ticker:{control:"boolean",description:"Бегущая строка матчей"},onLogin:{description:"Нажали «Войти через Telegram»; не задан — шапка сама переключит вид"},onLogout:{description:"Нажали «Выйти»; не задан — шапка сама переключит вид"}}},f=r=>(v.useEffect(()=>{const o=setTimeout(()=>document.querySelector(".site-header-avatar")?.click(),400);return()=>clearTimeout(o)},[]),e.jsx(r,{})),a={args:{active:"matches",viewer:"in"}},t={name:"Меню открыто",args:{active:"matches",viewer:"in"},decorators:[f]},n={args:{active:"matches",viewer:"guest"}},i={name:"Гость · меню",args:{active:"matches",viewer:"guest"},decorators:[f]},s={name:"Без строки матчей",args:{active:"matches",viewer:"in",ticker:!1}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Меню открыто',
  args: {
    active: 'matches',
    viewer: 'in'
  },
  decorators: [Open]
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Гость · меню',
  args: {
    active: 'matches',
    viewer: 'guest'
  },
  decorators: [Open]
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Без строки матчей',
  args: {
    active: 'matches',
    viewer: 'in',
    ticker: false
  }
}`,...s.parameters?.docs?.source}}};const ee=["Вошёл","МенюОткрыто","Гость","ГостьМеню","БезСтроки"];export{ee as __namedExportsOrder,Z as default,s as БезСтроки,a as Вошёл,n as Гость,i as ГостьМеню,t as МенюОткрыто};
