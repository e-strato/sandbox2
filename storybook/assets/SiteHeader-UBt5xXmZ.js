import{r as c,j as e}from"./iframe-BX3W1Ymh.js";import{b as v}from"./Menu-DzKQ6zSn.js";import{M as f}from"./MatchTicker-DhPA9hIB.js";import{u as g}from"./prefs-T7GKw_48.js";import"./SiteHeader-BgLJUhbI.js";import"./avatars--evf9Pm0.js";let y;function h(o){const{ticker:m=!0,matches:u,viewer:n="in",onLogin:r,onLogout:a,...l}=o,t=g(),[d,i]=c.useState(n),p=r||a?n:d,s=m&&t.ticker;return e.jsxs("div",{className:"site-header-wrap"+(s?"":" site-header--no-tk"),children:[s&&e.jsx(f,{matches:u,matchHref:y,spoil:t.spoil}),e.jsx(v,{...l,viewer:p,onLogin:r??(()=>i("in")),onLogout:a??(()=>i("guest"))})]})}h.__docgenInfo={description:"",methods:[],displayName:"SiteHeader",props:{active:{required:!1,tsType:{name:"union",raw:"SiteSection | 'profile' | ''",elements:[{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},{name:"literal",value:"'profile'"},{name:"literal",value:"''"}]},description:"Раздел, где стоит страница; '' — ничего не подсвечено; 'profile' — страница профиля: в меню аватара «Профиль» выделен"},viewer:{required:!1,tsType:{name:"Viewer"},description:"Вошёл — аватар; гость — «Войти»"},avatar:{required:!1,tsType:{name:"string"},description:"Картинка аватара (путь в базе лабы)"},unread:{required:!1,tsType:{name:"number"},description:"Непрочитанное — числом на углу аватара (по умолчанию из configureSiteNav)"},onNavigate:{required:!1,tsType:{name:"signature",type:"function",raw:"(s: SiteSection) => void",signature:{arguments:[{type:{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},name:"s"}],return:{name:"void"}}},description:""},onHome:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLogin:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Войти через Telegram»"},onLogout:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Выйти»"},onProfile:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"v8: не используется — профиля на MVP 1 нет"},ticker:{required:!1,tsType:{name:"boolean"},description:""},matches:{required:!1,tsType:{name:"Array",elements:[{name:"intersection",raw:`StripMatch & {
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
}`,signature:{properties:[{key:"game",value:{name:"GameId",required:!1}},{key:"map",value:{name:"number",required:!1},description:"Номер идущей карты"},{key:"min",value:{name:"number",required:!1},description:"Dota 2 — минута карты"},{key:"round",value:{name:"number",required:!1},description:"CS2 — текущий раунд"},{key:"phase",value:{name:"union",raw:"'draft' | 'break'",elements:[{name:"literal",value:"'draft'"},{name:"literal",value:"'break'"}],required:!1},description:"Между картами: драфт следующей или перерыв"},{key:"moved",value:{name:"signature",type:"object",raw:"{ to: string | null }",signature:{properties:[{key:"to",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}}]},required:!1},description:"Перенесён: start — прежнее время, to — новое (null — пока неизвестно)"}]}}]}],raw:"TickerMatch[]"},description:"Матчи строки вместо базы (истории)"}}};export{h as S};
