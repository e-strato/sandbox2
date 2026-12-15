import{j as u}from"./iframe-DysenJnR.js";import{c as f,s as M}from"./storyArgs-Dip-X86f.js";import{s as S}from"./WidgetStatus-C4kMwXDf.js";import{M as L}from"./Map-BT6f2rKO.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Beu74ywm.js";import"./Button-JBJ7lLU9.js";import"./Icon-CTNc4azi.js";import"./EmptyState-BR21GLwO.js";import"./Skeleton-_Es4jiVJ.js";import"./gold-BPITGqMh.js";import"./source-C3ftIie2.js";import"./series-Y1gNMatf.js";import"./db-Dse3CVJf.js";import"./clock-DFDbRkas.js";import"./MapGraph-CipUGmA6.js";import"./lanes-DYuKr0MP.js";import"./refs-9y9HE21F.js";import"./format-COz5OLWE.js";import"./MapTeams-De0Q7v_e.js";import"./TeamLogo-DksvxhSm.js";import"./Avatar-BCjDTFbJ.js";import"./HeroIcon-COfyF2Sh.js";import"./Position-CeKpKHeB.js";import"./Kda-BM0pI6Sj.js";import"./LaneTag-C_ZeXfYb.js";import"./teams-pz7L35zr.js";import"./MapDraft-AyG9BHMA.js";import"./draft-Dk-IUM4k.js";/* empty css            */const X={title:"Сайт/Матч/Карта/Map v1",component:L,parameters:{layout:"fullscreen",docs:{description:{component:"Вкладка карты целиком — как главная колонка страницы матча в окне 1440 × 900: 1040 × 766 (под шапкой)"}}},decorators:[v=>u.jsx("div",{style:{width:1040},children:u.jsx(v,{})})],args:{height:766},argTypes:{state:M(["draft","pre","live12","live","post"]),map:{control:"number",description:"Номер карты серии (1…N, как вкладка шапки). Не задан — карта состояния; другая — сыгранная: полный ряд, без live"},case:f,height:{control:"number",description:"Высота вкладки, px. Не задана — до низа окна (−16), как в лабе"},glide:{control:"boolean",description:"Live: время идёт (×6, как в лабе). false — стоит (для сверки и снимков)"},defaultMoment:{control:"number",description:"Для историй: момент наведения при открытии"},...S}},t={args:{state:"draft"}},o={name:"Пики готовы",args:{state:"pre"}},n={name:"Первые 12′",args:{state:"live12"}},p={args:{state:"live"}},i={args:{state:"post"}},e={name:"Наведение на момент",args:{state:"live",glide:!1,defaultMoment:1029}},r={name:"Live · Map 1",args:{state:"live",map:1}},c={name:"Live · Map 2",args:{state:"live",map:2}},m={name:"После · Map 1",args:{state:"post",map:1}},a={name:"Нет данных",args:{state:"live",case:"nodata",glide:!1}},d={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata",glide:!1}},s={name:"Нет данных и трансляции",args:{state:"live",case:"offline"}},l={args:{state:"live",status:"loading"}},g={args:{state:"live",status:"error"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const Y=["Драфт","ПикиГотовы","Первые12","Live","После","НаведениеНаМомент","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12","НетТрансляции","Загрузка","Ошибка"];export{p as Live,r as LiveMap1,c as LiveMap2,Y as __namedExportsOrder,X as default,t as Драфт,l as Загрузка,e as НаведениеНаМомент,a as НетДанных,d as НетДанных12,s as НетТрансляции,g as Ошибка,n as Первые12,o as ПикиГотовы,i as После,m as ПослеMap1};
