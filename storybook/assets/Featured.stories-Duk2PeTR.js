import{j as r}from"./iframe-BXhhAlXp.js";import{b as o,u as g,t as m}from"./data-BYag4qcJ.js";import{i as c}from"./db-C0JPCiI4.js";import{T as p}from"./TierTag-4D9NZUMJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-U2dOGBQV.js";function t({tours:s,onOpen:i}){const l=s.filter(e=>e.cover&&e.tier===1&&e.state!=="done").sort((e,u)=>e.from.localeCompare(u.from)).slice(0,4);return l.length?r.jsx("section",{className:"tfeat","aria-label":"Главные турниры",children:l.map(e=>r.jsxs("a",{className:"tfeat__c",href:"#",onClick:u=>{u.preventDefault(),i?.(e)},children:[r.jsx("img",{className:"tfeat__img",src:c(e.cover),alt:""}),r.jsxs("span",{className:"tfeat__b",children:[r.jsx("b",{className:"tfeat__n",children:e.name}),r.jsxs("span",{className:"tfeat__d",children:[o(e.from)," – ",o(e.to)]}),r.jsxs("span",{className:"tfeat__m",children:[e.prize?r.jsx("span",{className:"tfeat__p",children:g(e.prize)}):null,r.jsx(p,{tier:e.tier,size:"sm"})]})]})]},e.id))}):null}t.__docgenInfo={description:`Главные турниры обложками (концепт gs-calendar v3+, обложки dltv.org): Tier 1, не прошедшие, ближайшие 4.
 Компьютер — 4 в ряд, телефон — лентой с прокруткой вбок.`,methods:[],displayName:"Featured",props:{tours:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  id: string; name: string; short: string; logo?: string; cover?: string
  state: TourState; tier: 1 | 2 | 3 | 4; from: string; to: string
  /** Регион · вид (Онлайн / LAN); нет — null */
  where: [string, string] | null
  prize: number
  /** Текущая стадия (идёт) */
  stage: string | null
  /** Стадии с датами — для календаря; в базе есть только у TI 2026 */
  stages: TourStage[]
  /** Участники — id команд базы */
  teams: string[]
  /** Заполненность составов, %: сколько игроков участников известно из 5 на команду; нет участников — null */
  rosters: number | null
  /** Есть страница турнира в движке */
  page: boolean
  /** Не из базы (снимок cyberscore) */
  stub?: boolean
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"short",value:{name:"string",required:!0}},{key:"logo",value:{name:"string",required:!1}},{key:"cover",value:{name:"string",required:!1}},{key:"state",value:{name:"union",raw:"'live' | 'soon' | 'done'",elements:[{name:"literal",value:"'live'"},{name:"literal",value:"'soon'"},{name:"literal",value:"'done'"}],required:!0}},{key:"tier",value:{name:"union",raw:"1 | 2 | 3 | 4",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"}],required:!0}},{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!0}},{key:"where",value:{name:"union",raw:"[string, string] | null",elements:[{name:"tuple",raw:"[string, string]",elements:[{name:"string"},{name:"string"}]},{name:"null"}],required:!0},description:"Регион · вид (Онлайн / LAN); нет — null"},{key:"prize",value:{name:"number",required:!0}},{key:"stage",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0},description:"Текущая стадия (идёт)"},{key:"stages",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ name: string; from: string; to: string }",signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!0}}]}}],raw:"TourStage[]",required:!0},description:"Стадии с датами — для календаря; в базе есть только у TI 2026"},{key:"teams",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!0},description:"Участники — id команд базы"},{key:"rosters",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0},description:"Заполненность составов, %: сколько игроков участников известно из 5 на команду; нет участников — null"},{key:"page",value:{name:"boolean",required:!0},description:"Есть страница турнира в движке"},{key:"stub",value:{name:"boolean",required:!1},description:"Не из базы (снимок cyberscore)"}]}}],raw:"TourRow[]"},description:""},onOpen:{required:!1,tsType:{name:"signature",type:"function",raw:"(t: TourRow) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  id: string; name: string; short: string; logo?: string; cover?: string
  state: TourState; tier: 1 | 2 | 3 | 4; from: string; to: string
  /** Регион · вид (Онлайн / LAN); нет — null */
  where: [string, string] | null
  prize: number
  /** Текущая стадия (идёт) */
  stage: string | null
  /** Стадии с датами — для календаря; в базе есть только у TI 2026 */
  stages: TourStage[]
  /** Участники — id команд базы */
  teams: string[]
  /** Заполненность составов, %: сколько игроков участников известно из 5 на команду; нет участников — null */
  rosters: number | null
  /** Есть страница турнира в движке */
  page: boolean
  /** Не из базы (снимок cyberscore) */
  stub?: boolean
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"short",value:{name:"string",required:!0}},{key:"logo",value:{name:"string",required:!1}},{key:"cover",value:{name:"string",required:!1}},{key:"state",value:{name:"union",raw:"'live' | 'soon' | 'done'",elements:[{name:"literal",value:"'live'"},{name:"literal",value:"'soon'"},{name:"literal",value:"'done'"}],required:!0}},{key:"tier",value:{name:"union",raw:"1 | 2 | 3 | 4",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"}],required:!0}},{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!0}},{key:"where",value:{name:"union",raw:"[string, string] | null",elements:[{name:"tuple",raw:"[string, string]",elements:[{name:"string"},{name:"string"}]},{name:"null"}],required:!0},description:"Регион · вид (Онлайн / LAN); нет — null"},{key:"prize",value:{name:"number",required:!0}},{key:"stage",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0},description:"Текущая стадия (идёт)"},{key:"stages",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ name: string; from: string; to: string }",signature:{properties:[{key:"name",value:{name:"string",required:!0}},{key:"from",value:{name:"string",required:!0}},{key:"to",value:{name:"string",required:!0}}]}}],raw:"TourStage[]",required:!0},description:"Стадии с датами — для календаря; в базе есть только у TI 2026"},{key:"teams",value:{name:"Array",elements:[{name:"string"}],raw:"string[]",required:!0},description:"Участники — id команд базы"},{key:"rosters",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!0},description:"Заполненность составов, %: сколько игроков участников известно из 5 на команду; нет участников — null"},{key:"page",value:{name:"boolean",required:!0},description:"Есть страница турнира в движке"},{key:"stub",value:{name:"boolean",required:!1},description:"Не из базы (снимок cyberscore)"}]}},name:"t"}],return:{name:"void"}}},description:""}}};const d=s=>i=>r.jsx("div",{className:"eng-surface",style:{width:s,padding:16,background:"var(--w-page)"},children:r.jsx(i,{})}),w={tags:["deprecated"],title:"Движок/Турниры/Избранные/Featured v1",component:t,parameters:{layout:"fullscreen"}},n={name:"Компьютер",render:()=>r.jsx(t,{tours:m()}),decorators:[d(1040)]},a={name:"Телефон",render:()=>r.jsx(t,{tours:m()}),decorators:[d(390)],parameters:{viewport:{defaultViewport:"m390"}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Компьютер',
  render: () => <Featured tours={tourRows()} />,
  decorators: [box(1040)]
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Телефон',
  render: () => <Featured tours={tourRows()} />,
  decorators: [box(390)],
  parameters: {
    viewport: {
      defaultViewport: 'm390'
    }
  }
}`,...a.parameters?.docs?.source}}};const h=["Компьютер","Телефон"];export{h as __namedExportsOrder,w as default,n as Компьютер,a as Телефон};
