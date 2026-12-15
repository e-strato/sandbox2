import{r as $,j as a}from"./iframe-Ms2K00ds.js";import{S as P}from"./Menu-DUi9JTVp.js";import{t as k,a as D}from"./index-CHJzGuNc.js";import{D as b}from"./db-Dse3CVJf.js";import{T as z}from"./TeamLogo-B755ILnb.js";import{a as C}from"./Icon-CILVzKW4.js";import{G as I}from"./GameIcon-BT6MG20g.js";import{t as _}from"./format-COz5OLWE.js";import{u as E,s as L}from"./prefs-D_Ee1dWQ.js";const O=r=>new Date(Date.parse(r)+3*36e5),A=r=>{const i=O(r);return`${String(i.getUTCHours()).padStart(2,"0")}:${String(i.getUTCMinutes()).padStart(2,"0")}`},B=r=>b().team(r)?.tag??_(r);function N({matches:r,matchHref:i,spoil:v=!1}){const n=$.useMemo(()=>{const e=(r??b().data.matches??[]).slice().sort((t,s)=>t.start.localeCompare(s.start));return[...e.filter(t=>t.state==="live"),...e.filter(t=>t.state==="soon"),...e.filter(t=>t.state==="done").slice(-6).reverse()]},[r]);if(!n.length)return null;const o=(e,t)=>{const s=e.score??[0,0],j=s[0]+s[1],f=e.state==="live"&&!e.live,w=e.state==="done"&&!v?s[0]>s[1]?"a":"b":"",y=i?.(e),H=y?"a":"span",q=e.game??"dota2",T=(S,M)=>a.jsxs("span",{className:"site-header-ticker__t"+(M?" is-dim":""),title:_(S),children:[a.jsx(z,{team:S,size:18,alt:""}),B(S)]});return a.jsxs(H,{className:`site-header-ticker__m is-${f?"pause":e.state}`,...y?{href:y}:{},title:`${_(e.a)} — ${_(e.b)} · ${D(e.stage)} · Bo${e.bo}`,children:[a.jsx(I,{game:q,size:12,className:"site-header-ticker__g"}),e.state==="live"&&!f&&a.jsxs("b",{className:"site-header-ticker__st site-header-ticker__st--live",children:[a.jsx("i",{}),e.live.replace("Карта","Map")]}),f&&a.jsx("b",{className:"site-header-ticker__st",children:k("common:ticker.mapDone",{n:j})}),T(e.a,w==="b"),e.state==="soon"?a.jsxs("b",{className:"site-header-ticker__s site-header-ticker__s--time num",children:[a.jsx(C,{name:"clock",size:12}),A(e.start)]}):v?a.jsx("b",{className:"site-header-ticker__s num","aria-label":k("common:ticker.scoreHidden"),children:"•:•"}):a.jsx("b",{className:"site-header-ticker__s num"+(e.state==="done"?" site-header-ticker__s--fin":""),children:`${s[0]}:${s[1]}`}),T(e.b,w==="a"),f&&a.jsxs("span",{className:"site-header-ticker__nx",children:["Map ",j+1]})]},t)};return a.jsx("nav",{className:"site-header-ticker site-header-ticker-row","aria-label":k("common:nav.matches"),style:{"--d":`${n.length*10}s`},children:a.jsxs("div",{className:"site-header-ticker__in",children:[n.map(e=>o(e,e.id)),n.map(e=>o(e,e.id+"-2"))]})})}N.__docgenInfo={description:"",methods:[],displayName:"MatchTicker",props:{matches:{required:!1,tsType:{name:"Array",elements:[{name:"StripMatch"}],raw:"StripMatch[]"},description:""},matchHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(m: StripMatch) => string | undefined",signature:{arguments:[{type:{name:"StripMatch"},name:"m"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:""},spoil:{required:!1,tsType:{name:"boolean"},description:"Скрывать счёт",defaultValue:{value:"false",computed:!1}}}};let G;function x(r){const{ticker:i=!0,...v}=r,n=E(),o=i&&n.ticker;return a.jsxs("div",{className:"site-header-wrap"+(o?"":" site-header--no-tk"),children:[o&&a.jsx(N,{matchHref:G,spoil:n.spoil}),a.jsx(P,{...v})]})}x.__docgenInfo={description:"",methods:[],displayName:"SiteHeader",props:{active:{required:!1,tsType:{name:"union",raw:"SiteSection | 'profile' | ''",elements:[{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},{name:"literal",value:"'profile'"},{name:"literal",value:"''"}]},description:"Раздел, где стоит страница; '' — ничего не подсвечено; 'profile' — страница профиля: в меню аватара «Профиль» выделен"},viewer:{required:!1,tsType:{name:"Viewer"},description:"Вошёл — аватар; гость — «Войти»"},avatar:{required:!1,tsType:{name:"string"},description:"Картинка аватара (путь в базе лабы)"},unread:{required:!1,tsType:{name:"number"},description:"Непрочитанное — числом на углу аватара (по умолчанию из configureSiteNav)"},onNavigate:{required:!1,tsType:{name:"signature",type:"function",raw:"(s: SiteSection) => void",signature:{arguments:[{type:{name:"union",raw:"'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'",elements:[{name:"literal",value:"'matches'"},{name:"literal",value:"'tournaments'"},{name:"literal",value:"'teams'"},{name:"literal",value:"'players'"},{name:"literal",value:"'heroes'"}]},name:"s"}],return:{name:"void"}}},description:""},onHome:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onLogin:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onProfile:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Нажали «Профиль» в меню аватара"},ticker:{required:!1,tsType:{name:"boolean"},description:""}}};const U={title:"Движок/Общие/Шапка сайта/SiteHeader v6",component:x,parameters:{layout:"fullscreen",docs:{description:{component:`Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376
v6: меню аватара — «Профиль» и «Отображение» (строка матчей, скрывать счёт); строка — медленнее, значок игры, время по центру (лаба ticker-2 v18, 168-1 / 169-2)`}}},decorators:[r=>a.jsx("div",{style:{width:1376,margin:"0 32px"},children:a.jsx(r,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes","profile",""],description:"Раздел, где стоит страница: матч — «Матчи», турнир — «Турниры»"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},avatar:{description:"Картинка аватара (путь в базе лабы)"},onNavigate:{description:"Нажали раздел"},onHome:{description:"Нажали лого"},onSearch:{description:"Нажали поиск"},onLogin:{description:"Нажали «Войти»"},onProfile:{description:"Нажали «Профиль» в меню аватара"}}},c={args:{active:"matches",viewer:"in"}},m={args:{active:"matches",viewer:"guest"}},l={name:"Страница матча",args:{active:"matches"}},d={name:"Страница турнира",args:{active:"tournaments"}},p={name:"Непрочитанное · 2",args:{active:"matches",unread:2}},u={name:"Без бегущей строки",args:{active:"matches",ticker:!1}},g={name:"Страница профиля · меню аватара",args:{active:"profile",unread:2},parameters:{docs:{description:{story:"Нажми аватар: «Профиль» выделен, с числом непрочитанного"}}}},h={name:"Скрывать счёт",render:r=>(L({ticker:!0,spoil:!0}),a.jsx(x,{...r})),args:{active:"matches"}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Страница матча',
  args: {
    active: 'matches'
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Страница турнира',
  args: {
    active: 'tournaments'
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Непрочитанное · 2',
  args: {
    active: 'matches',
    unread: 2
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Без бегущей строки',
  args: {
    active: 'matches',
    ticker: false
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Страница профиля · меню аватара',
  args: {
    active: 'profile',
    unread: 2
  },
  parameters: {
    docs: {
      description: {
        story: 'Нажми аватар: «Профиль» выделен, с числом непрочитанного'
      }
    }
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Скрывать счёт',
  render: a => {
    setHeaderPrefs({
      ticker: true,
      spoil: true
    });
    return <SiteHeader {...a} />;
  },
  args: {
    active: 'matches'
  }
}`,...h.parameters?.docs?.source}}};const V=["Вошёл","Гость","Матч","Турнир","Непрочитанное","БезСтроки","Профиль","СкрытСчёт"],ee=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:V,default:U,БезСтроки:u,Вошёл:c,Гость:m,Матч:l,Непрочитанное:p,Профиль:g,СкрытСчёт:h,Турнир:d},Symbol.toStringTag,{value:"Module"}));export{ee as _};
