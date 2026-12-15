import{j as e}from"./iframe-ug78kZMs.js";import{s as i}from"./WidgetStatus-Bv9LAQ8Q.js";import{T as a}from"./Top-BIB3mWrS.js";import{t as n,r as m}from"./view-B20vRFlL.js";import{n as p}from"./news-CyOXRR_w.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxwgExPT.js";import"./Button-fzEa0qAy.js";import"./Icon-CnczHc2c.js";import"./EmptyState-Dik_lvIE.js";import"./Skeleton-D3aapdSd.js";import"./TierTag-D_WGzmhh.js";import"./NewsRow-C6Oij9ky.js";import"./Title-C7Iy0FPK.js";import"./db-Dse3CVJf.js";const O={title:"Сайт/Новости/Главное/Top v1",component:a,decorators:[r=>e.jsx("div",{style:{width:1016},children:e.jsx(r,{})})],args:{list:[],main:[],meds:[]},argTypes:{list:{description:"Первая колонка — 5 мелких новостей"},main:{description:"Слайдер — 5 главных с фото, смена каждые 6 с (наведение — стоп)"},meds:{description:"Справа — 2 средние с фото"},fresh:{description:"Через 4 с сверху приходит новая новость «Новое» (один раз), нижняя уходит"},onFreshShown:{description:"Новая новость показалась"},...i}},s={render:()=>{const r=n({});return e.jsx(a,{list:r.list,main:r.main,meds:r.meds,fresh:m(p().FRESH)})}},t={args:{status:"loading"}},o={args:{status:"error"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const t = topBlock({});
    return <Top list={t.list} main={t.main} meds={t.meds} fresh={rowOf(newsData().FRESH)} />;
  }
}`,...s.parameters?.docs?.source},description:{story:"Живое: слайдер листается, через 4 с сверху приходит «Новое»",...s.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...o.parameters?.docs?.source}}};const R=["Обычное","Загрузка","Ошибка"];export{R as __namedExportsOrder,O as default,t as Загрузка,s as Обычное,o as Ошибка};
