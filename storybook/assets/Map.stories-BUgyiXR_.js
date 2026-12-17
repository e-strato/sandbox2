import{j as u}from"./iframe-BX3W1Ymh.js";import{c as f,s as M}from"./storyArgs-Dip-X86f.js";import{s as S}from"./WidgetStatus-BGTeA8_5.js";import{M as L}from"./Map-C7tKH0oF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CHGIE7bb.js";import"./Button-DZIhAVyO.js";import"./Icon-B0Zp2oE9.js";import"./EmptyState-vF4mCw2S.js";import"./Skeleton-CsRDXq_3.js";import"./gold-DrdEabhN.js";import"./source-C3ftIie2.js";import"./series-CyvmZyYW.js";import"./db-Dse3CVJf.js";import"./clock-DlvXExRC.js";import"./MapGraph-DSP4uHhC.js";import"./lanes-DYuKr0MP.js";import"./refs-9y9HE21F.js";import"./format-COz5OLWE.js";import"./EntityTag-Dkxw51u7.js";import"./Avatar-7MVWDeaq.js";import"./MapTeams-CiWXO0Ut.js";import"./HeroIcon-B1UU-bNi.js";import"./Position-vVanCGRg.js";import"./Kda-B4J8ftNI.js";import"./teams-aLOsNsP7.js";import"./MapTeams-CMgTcpZh.js";import"./MapDraft-BSxi0k5w.js";import"./TeamLogo-OQS7GyTk.js";import"./draft-Srd1f4Vm.js";/* empty css            */const Y={title:"Сайт/Матч/Карта/Map v1",component:L,parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты целиком — как главная колонка страницы матча в окне 1440 × 900: 1040 × 766 (под шапкой)"}}},decorators:[v=>u.jsx("div",{style:{width:1040},children:u.jsx(v,{})})],args:{height:766},argTypes:{state:M(["draft","pre","live12","live","post"]),map:{control:"number",description:"Номер карты серии (1…N, как вкладка шапки). Не задан — карта состояния; другая — сыгранная: полный ряд, без live"},case:f,height:{control:"number",description:"Высота вкладки, px. Не задана — до низа окна (−16), как в лабе"},glide:{control:"boolean",description:"Live: время идёт (×6, как в лабе). false — стоит (для сверки и снимков)"},defaultMoment:{control:"number",description:"Для историй: момент наведения при открытии"},...S}},t={args:{state:"draft"}},o={name:"Пики готовы",args:{state:"pre"}},n={tags:["живая"],name:"Первые 12′",args:{state:"live12"}},p={tags:["живая"],args:{state:"live"}},i={args:{state:"post"}},e={name:"Наведение на момент",args:{state:"live",glide:!1,defaultMoment:1029}},r={name:"Live · Map 1",args:{state:"live",map:1}},c={name:"Live · Map 2",args:{state:"live",map:2}},m={name:"После · Map 1",args:{state:"post",map:1}},a={name:"Нет данных",args:{state:"live",case:"nodata",glide:!1}},d={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata",glide:!1}},s={name:"Нет данных и трансляции",args:{state:"live",case:"offline"}},l={args:{state:"live",status:"loading"}},g={args:{state:"live",status:"error"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  tags: ['живая'],
  args: {
    state: 'live'
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...i.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Наведение на момент',
  args: {
    state: 'live',
    glide: false,
    defaultMoment: 1029
  }
}`,...e.parameters?.docs?.source},description:{story:"Наведение на график 17:09 — нижний блок показывает этот момент",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...r.parameters?.docs?.source},description:{story:"Клик по «Map 1» в шапке во время live — график сыгранной карты 1: полный ряд, без live",...r.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata',
    glide: false
  }
}`,...a.parameters?.docs?.source},description:{story:"Особый случай «Нет данных»: плашка сверху, вместо графика — «Нет данных о золоте — карта идёт»; высота по содержимому",...a.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata',
    glide: false
  }
}`,...d.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных и трансляции',
  args: {
    state: 'live',
    case: 'offline'
  }
}`,...s.parameters?.docs?.source},description:{story:"Особый случай «Нет данных и трансляции»: только счёт по картам",...s.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    status: 'loading'
  }
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    status: 'error'
  }
}`,...g.parameters?.docs?.source}}};const Z=["Драфт","ПикиГотовы","Первые12","Live","После","НаведениеНаМомент","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12","НетТрансляции","Загрузка","Ошибка"];export{p as Live,r as LiveMap1,c as LiveMap2,Z as __namedExportsOrder,Y as default,t as Драфт,l as Загрузка,e as НаведениеНаМомент,a as НетДанных,d as НетДанных12,s as НетТрансляции,g as Ошибка,n as Первые12,o as ПикиГотовы,i as После,m as ПослеMap1};
