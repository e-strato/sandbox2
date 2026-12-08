import{t as v}from"./storyArgs-CQYRQWus.js";import{r as T,j as r}from"./iframe-BXhhAlXp.js";import{D as x}from"./db-C0JPCiI4.js";import{t as u}from"./format-CX8-8sml.js";import{E as g}from"./EntityTag-nW7JiRAZ.js";import{T as j}from"./state-20TGdwqv.js";const k=s=>new Date(Date.parse(s)+3*36e5),y=s=>{const c=k(s);return`${String(c.getUTCHours()).padStart(2,"0")}:${String(c.getUTCMinutes()).padStart(2,"0")}`};function _({tour:s,matchHref:c}){const m=T.useMemo(()=>{const e=x().data.matches.filter(t=>t.tour===j[s]).sort((t,h)=>t.start.localeCompare(h.start)),l=e.filter(t=>t.state==="live"),a=e.filter(t=>t.state==="soon"),p=e.filter(t=>t.state==="done");return[...l,...a,...p.slice(-6).reverse()]},[s]);if(!m.length)return null;const f=e=>y(e.start),d=(e,l)=>{const a=c?.(e),p=a?"a":"span";return r.jsxs(p,{className:"ticker__m"+(e.state==="live"?" is-live":""),...a?{href:a}:{},title:`${u(e.a)} — ${u(e.b)} · ${e.stage}`,children:[e.state==="live"?r.jsxs("b",{className:"ticker__lv",children:[r.jsx("i",{}),e.live?e.live.replace("Карта","Map"):"LIVE"]}):r.jsx("span",{className:"ticker__w num",children:f(e)}),r.jsx(g,{kind:"team",id:e.a,size:"s",plain:!0}),e.score&&e.state!=="soon"?r.jsx("b",{className:"ticker__s ticker__s--b num",children:`${e.score[0]}:${e.score[1]}`}):r.jsx("b",{className:"ticker__s num",children:"—"}),r.jsx(g,{kind:"team",id:e.b,size:"s",plain:!0})]},l)};return r.jsx("nav",{className:"ticker","aria-label":"Матчи турнира",style:{"--d":`${m.length*6}s`},children:r.jsxs("div",{className:"ticker__in",children:[m.map(e=>d(e,e.id)),m.map(e=>d(e,e.id+"-2"))]})})}_.__docgenInfo={description:"",methods:[],displayName:"Ticker",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""},matchHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(m: StripMatch) => string | undefined",signature:{arguments:[{type:{name:"StripMatch"},name:"m"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:""}}};const{tour:b}=v,S={tags:["deprecated"],title:"Движок/Турнир/Бегущая строка/Ticker v2",component:_,parameters:{layout:"fullscreen",docs:{description:{component:"‼️ Устарело (07.12): на страницах сайта не стоит — архив.  Бегущая строка матчей турнира — под верхним меню, во всю ширину, текстом (созвон 20.11, 85-24). Навёл — встала. Стоит на странице турнира v5."}}},argTypes:{tour:b}},n={name:"TI 2026 · идёт",args:{tour:"ti"}},i={name:"Universe Ep. 7 · прошёл",args:{tour:"ep7"}},o={name:"Матч — ссылка",args:{tour:"ti",matchHref:s=>"#"+s.id}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · прошёл',
  args: {
    tour: 'ep7'
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Матч — ссылка',
  args: {
    tour: 'ti',
    matchHref: m => '#' + m.id
  }
}`,...o.parameters?.docs?.source}}};const N=["TI","Universe","Ссылки"],D=Object.freeze(Object.defineProperty({__proto__:null,TI:n,Universe:i,__namedExportsOrder:N,default:S,Ссылки:o},Symbol.toStringTag,{value:"Module"}));export{D as _};
