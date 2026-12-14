import{j as c}from"./iframe-fmzzQ2rf.js";import{S as p}from"./SiteHeader-RuInDACx.js";import{s as l}from"./Menu-DqiBKhZK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dk_Mx5ZM.js";import"./db-Dse3CVJf.js";import"./EntityTag-CobR9NPN.js";import"./Avatar-PZ5uTqe2.js";import"./Icon-BzWSDP-r.js";import"./Tooltip-nPR4RcL7.js";import"./index-CsukIvvz.js";import"./GameIcon-Ci-R-GJP.js";import"./data-BJOjhEp2.js";import"./format-COz5OLWE.js";import"./Button-4wDSIZPH.js";import"./Flag-CPItj40V.js";import"./Popover-C4MofExt.js";import"./Switch-BnsGTm72.js";import"./SearchField-B_4QzHIG.js";import"./data-Bwid0Dxz.js";import"./mark-white-DDnwkuNo.js";const M={title:"Движок/Общие/Шапка сайта/SiteHeader v7",component:p,parameters:{layout:"fullscreen",docs:{description:{component:`v7: бегущая строка по созвону 11.12 (лаба ticker-call v8, GS-002…GS-005) — теги команд, Live без плашки, дата не сегодня, перенос с новой датой, листать колесом и мышью.
 Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376`}}},decorators:[a=>c.jsx("div",{style:{width:1376,margin:"0 var(--space-32)"},children:c.jsx(a,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes","profile",""],description:"Раздел, где стоит страница"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},matches:{control:!1,description:"Матчи строки вместо базы"}}},e=a=>{const m=new Date;return m.setUTCHours(a-3,0,0,0),m.toISOString()},t={tour:"ti-2026",stage:"Плей-офф",bo:3},d=[{...t,id:"l1",a:"parivision",b:"team-spirit",state:"live",start:e(13),score:[1,1],map:3,min:33},{...t,id:"l2",a:"natus-vincere",b:"the-mongolz",state:"live",start:e(13),score:[1,0],game:"cs2",map:2,round:17},{...t,id:"l3",a:"betboom-team",b:"og",state:"live",start:e(14),score:[0,0],map:1,min:6},{...t,id:"l4",a:"team-liquid",b:"team-falcons",state:"live",start:e(12),score:[1,0],phase:"draft",map:2},{...t,id:"l5",a:"team-resilience",b:"lgd-gaming",state:"live",start:e(12),score:[1,0],phase:"break"},{...t,id:"s1",a:"team-yandex",b:"nigma-galaxy",state:"soon",start:e(23),score:null},{...t,id:"s2",a:"tundra-esports",b:"vici-gaming",state:"soon",start:e(25),score:null},{...t,id:"m1",a:"aurora-gaming",b:"1w-team",state:"soon",start:e(19),score:null,moved:{to:e(66)}},{...t,id:"m2",a:"heroic",b:"team-tidebound",state:"soon",start:e(20),score:null,game:"cs2",moved:{to:null}},{...t,id:"d1",a:"team-liquid",b:"team-falcons",state:"done",start:e(9),score:[2,1]},{...t,id:"d2",a:"betboom-team",b:"1w-team",state:"done",start:e(10),score:[2,1]}],r={args:{active:"matches",viewer:"in"}},s={name:"Все состояния строки",args:{active:"matches",matches:d},parameters:{docs:{description:{story:"Live (Dota 2 — минута, CS2 — раунд, Map 1 — 0:0), Draft, Break, сегодня и завтра, перенос с новой датой и без неё (наведи — прежнее время), итоги. Наведи — стоп; колесо или мышь — листать."}}}},o={args:{active:"matches",viewer:"guest"}},n={name:"Без бегущей строки",args:{active:"matches",ticker:!1}},i={name:"Скрывать счёт",render:a=>(l({ticker:!0,spoil:!0}),c.jsx(p,{...a})),args:{active:"matches",matches:d}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Без бегущей строки',
  args: {
    active: 'matches',
    ticker: false
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const O=["Вошёл","ВсеСостояния","Гость","БезСтроки","СкрытСчёт"];export{O as __namedExportsOrder,M as default,n as БезСтроки,r as Вошёл,s as ВсеСостояния,o as Гость,i as СкрытСчёт};
