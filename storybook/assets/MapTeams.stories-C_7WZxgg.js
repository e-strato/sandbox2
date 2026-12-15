import{j as a,r as j}from"./iframe-DysenJnR.js";import{c as y,s as E}from"./storyArgs-Dip-X86f.js";import{M as L}from"./MapTeams-oGlIzh0q.js";import{M as b}from"./gold-BPITGqMh.js";import"./preload-helper-PPVm8Dsz.js";import"./HeroIcon-COfyF2Sh.js";import"./db-Dse3CVJf.js";import"./Position-CeKpKHeB.js";import"./Icon-CTNc4azi.js";import"./Kda-BM0pI6Sj.js";import"./EntityTag-CCTDHiF1.js";import"./Avatar-BCjDTFbJ.js";import"./format-COz5OLWE.js";import"./lanes-DYuKr0MP.js";import"./refs-9y9HE21F.js";import"./source-C3ftIie2.js";import"./teams-pz7L35zr.js";import"./index-Beu74ywm.js";import"./marks-BIyqsRQA.js";import"./clock-DFDbRkas.js";import"./Flash-c0FQuwvY.js";import"./Razbor-Cg2boZKe.js";import"./TeamLogo-DksvxhSm.js";import"./SidePanel-f58hYe8h.js";const h=e=>a.jsx("div",{style:{width:1016,padding:"var(--space-24) 0 0",margin:"var(--space-24)",background:"var(--c-page)"},children:a.jsx(e,{})}),Z={title:"Движок/Матч/Карта/Команды/MapTeams v4",component:L,decorators:[h],parameters:{layout:"fullscreen"},argTypes:{state:E(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:y}},m={name:"До матча",args:{state:"pre0"}},c={args:{state:"draft"}},p={name:"Пики готовы",args:{state:"pre"}},i={name:"Первые 12′",args:{state:"live12"}},d={args:{state:"live"}},u={args:{state:"post"}};function w(e){const r=b[e.state].t,[o,f]=j.useState(e.moment??null);return a.jsxs("div",{children:[a.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:r,value:o??r,onChange:s=>f(+s.target.value>=r?null:+s.target.value),style:{width:"100%",marginBottom:"var(--space-24)"}}),a.jsx(L,{...e,moment:o})]})}const l={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:e=>a.jsx(w,{...e})};function T(e){const[r,o]=j.useState(1500);return j.useEffect(()=>{const f=setInterval(()=>o(s=>s>=1920?1500:s+2),100);return()=>clearInterval(f)},[]),a.jsx(L,{...e,moment:r})}const g={name:"Вспышки — время идёт",args:{state:"live",now:2010},render:e=>a.jsx(T,{...e})},v={name:"Момент наведения · после",args:{state:"post",moment:1500},render:e=>a.jsx(w,{...e})},t={name:"Live · Map 1",args:{state:"live",map:1}},M={name:"Live · Map 2",args:{state:"live",map:2}},S={name:"После · Map 1",args:{state:"post",map:1}},n={name:"Нет данных",args:{state:"live",case:"nodata"}},x={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Вспышки — время идёт',
  args: {
    state: 'live',
    now: 2010
  },
  render: a => <Ход {...a} />
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...v.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...t.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...t.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...M.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...S.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...n.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...n.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...x.parameters?.docs?.source}}};const $=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","Вспышки","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{d as Live,t as LiveMap1,M as LiveMap2,$ as __namedExportsOrder,Z as default,g as Вспышки,m as ДоМатча,c as Драфт,l as Момент,v as МоментПосле,n as НетДанных,x as НетДанных12,i as Первые12,p as ПикиГотовы,u as После,S as ПослеMap1};
