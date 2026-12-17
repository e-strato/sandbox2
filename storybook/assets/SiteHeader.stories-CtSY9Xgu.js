import{j as t}from"./iframe-BX3W1Ymh.js";import{S as f}from"./Menu-BhEgNR87.js";import{M as h}from"./MatchTicker-DhPA9hIB.js";import{u as y,s as b}from"./prefs-T7GKw_48.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-7MVWDeaq.js";import"./db-Dse3CVJf.js";import"./Icon-B0Zp2oE9.js";import"./Button-DZIhAVyO.js";import"./Flag-CoeqIEJB.js";import"./Popover-Cxx0Bzt5.js";import"./index-JvHAOoHI.js";import"./Combination-O5VwFh5F.js";import"./index-DYq0yJhG.js";import"./Switch-CxqtKl80.js";import"./index-CHGIE7bb.js";import"./SearchField-r7r7lvTr.js";import"./data-kVFK5hwZ.js";import"./mark-white-DDnwkuNo.js";import"./EntityTag-Dkxw51u7.js";import"./Tooltip-c68ZNoVT.js";import"./GameIcon-D42V6V5j.js";import"./data-D6Hu7dZN.js";import"./format-COz5OLWE.js";let S;function l(r){const{ticker:n=!0,matches:v,...g}=r,u=y(),p=n&&u.ticker;return t.jsxs("div",{className:"site-header-wrap"+(p?"":" site-header--no-tk"),children:[p&&t.jsx(h,{matches:v,matchHref:S,spoil:u.spoil}),t.jsx(f,{...g})]})}l.__docgenInfo={description:"",methods:[],displayName:"SiteHeader",props:{active:{required:!1,tsType:{name:"union",raw:"SiteSection | 'profile' | ''",elements:[{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},{name:"literal",value:"'profile'"},{name:"literal",value:"''"}]},description:"Раздел, где стоит страница; '' — ничего не подсвечено; 'profile' — страница профиля: в меню аватара «Профиль» выделен"},viewer:{required:!1,tsType:{name:"Viewer"},description:"Вошёл — аватар; гость — «Войти»"},avatar:{required:!1,tsType:{name:"string"},description:"Картинка аватара (путь в базе лабы)"},unread:{required:!1,tsType:{name:"number"},description:"Непрочитанное — числом на углу аватара (по умолчанию из configureSiteNav)"},onNavigate:{required:!1,tsType:{name:"signature",type:"function",raw:"(s: SiteSection) => void",signature:{arguments:[{type:{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},name:"s"}],return:{name:"void"}}},description:""},onHome:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLogin:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onProfile:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Профиль» в меню аватара"},ticker:{required:!1,tsType:{name:"boolean"},description:""},matches:{required:!1,tsType:{name:"Array",elements:[{name:"intersection",raw:`StripMatch & {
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
}`,signature:{properties:[{key:"game",value:{name:"GameId",required:!1}},{key:"map",value:{name:"number",required:!1},description:"Номер идущей карты"},{key:"min",value:{name:"number",required:!1},description:"Dota 2 — минута карты"},{key:"round",value:{name:"number",required:!1},description:"CS2 — текущий раунд"},{key:"phase",value:{name:"union",raw:"'draft' | 'break'",elements:[{name:"literal",value:"'draft'"},{name:"literal",value:"'break'"}],required:!1},description:"Между картами: драфт следующей или перерыв"},{key:"moved",value:{name:"signature",type:"object",raw:"{ to: string | null }",signature:{properties:[{key:"to",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}}]},required:!1},description:"Перенесён: start — прежнее время, to — новое (null — пока неизвестно)"}]}}]}],raw:"TickerMatch[]"},description:"Матчи строки вместо базы (истории)"}}};const $={title:"Движок/Общие/Шапка сайта/SiteHeader v7",component:l,parameters:{layout:"fullscreen",docs:{description:{component:`v7: бегущая строка по созвону 11.12 (лаба ticker-call v8, GS-002…GS-005) — теги команд, Live без плашки, дата не сегодня, перенос с новой датой, листать колесом и мышью.
 Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376`}}},decorators:[r=>t.jsx("div",{style:{width:1376,margin:"0 var(--space-32)"},children:t.jsx(r,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes","profile",""],description:"Раздел, где стоит страница"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},matches:{control:!1,description:"Матчи строки вместо базы"}}},e=r=>{const n=new Date;return n.setUTCHours(r-3,0,0,0),n.toISOString()},a={tour:"ti-2026",stage:"Плей-офф",bo:3},d=[{...a,id:"l1",a:"parivision",b:"team-spirit",state:"live",start:e(13),score:[1,1],map:3,min:33},{...a,id:"l2",a:"natus-vincere",b:"the-mongolz",state:"live",start:e(13),score:[1,0],game:"cs2",map:2,round:17},{...a,id:"l3",a:"betboom-team",b:"og",state:"live",start:e(14),score:[0,0],map:1,min:6},{...a,id:"l4",a:"team-liquid",b:"team-falcons",state:"live",start:e(12),score:[1,0],phase:"draft",map:2},{...a,id:"l5",a:"team-resilience",b:"lgd-gaming",state:"live",start:e(12),score:[1,0],phase:"break"},{...a,id:"s1",a:"team-yandex",b:"nigma-galaxy",state:"soon",start:e(23),score:null},{...a,id:"s2",a:"tundra-esports",b:"vici-gaming",state:"soon",start:e(25),score:null},{...a,id:"m1",a:"aurora-gaming",b:"1w-team",state:"soon",start:e(19),score:null,moved:{to:e(66)}},{...a,id:"m2",a:"heroic",b:"team-tidebound",state:"soon",start:e(20),score:null,game:"cs2",moved:{to:null}},{...a,id:"d1",a:"team-liquid",b:"team-falcons",state:"done",start:e(9),score:[2,1]},{...a,id:"d2",a:"betboom-team",b:"1w-team",state:"done",start:e(10),score:[2,1]}],s={args:{active:"matches",viewer:"in"}},i={name:"Все состояния строки",args:{active:"matches",matches:d},parameters:{docs:{description:{story:"Live (Dota 2 — минута, CS2 — раунд, Map 1 — 0:0), Draft, Break, сегодня и завтра, перенос с новой датой и без неё (наведи — прежнее время), итоги. Наведи — стоп; колесо или мышь — листать."}}}},o={args:{active:"matches",viewer:"guest"}},m={name:"Без бегущей строки",args:{active:"matches",ticker:!1}},c={name:"Скрывать счёт",render:r=>(b({ticker:!0,spoil:!0}),t.jsx(l,{...r})),args:{active:"matches",matches:d}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Все состояния строки',
  args: {
    active: 'matches',
    matches: ALL
  },
  parameters: {
    docs: {
      description: {
        story: 'Live (Dota 2 — минута, CS2 — раунд, Map 1 — 0:0), Draft, Break, сегодня и завтра, перенос с новой датой и без неё (наведи — прежнее время), итоги. Наведи — стоп; колесо или мышь — листать.'
      }
    }
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Без бегущей строки',
  args: {
    active: 'matches',
    ticker: false
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Скрывать счёт',
  render: a => {
    setHeaderPrefs({
      ticker: true,
      spoil: true
    });
    return <SiteHeader {...a} />;
  },
  args: {
    active: 'matches',
    matches: ALL
  }
}`,...c.parameters?.docs?.source}}};const F=["Вошёл","ВсеСостояния","Гость","БезСтроки","СкрытСчёт"];export{F as __namedExportsOrder,$ as default,m as БезСтроки,s as Вошёл,i as ВсеСостояния,o as Гость,c as СкрытСчёт};
