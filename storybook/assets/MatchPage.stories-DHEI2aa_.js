import{c as B,v as I,s as Y}from"./storyArgs-Dip-X86f.js";import{r as o,j as e,h as U}from"./iframe-BXhhAlXp.js";import{u as J}from"./useSideSticky-eM_wJfV9.js";import{S as K}from"./SiteHeader-CQF-ZWJk.js";import{H as Q}from"./Header-QTU09Pqt.js";import{M as W}from"./MatchPageHeader-B7rQb6s5.js";import"./TourPageHeader-Cjp3p6Ov.js";import{c as X,M as Z}from"./MatchCover-D1Z2xwLQ.js";import{E as $}from"./EnginePredictions-BfT8fyPZ.js";import"./gold-ClhcvdP3.js";import{S as p}from"./series-D_miilpS.js";import"./Predictions-BDIwcnPw.js";import"./PredictionCard-DqYPuuhm.js";import"./OutcomeButton-mPhBlWJD.js";import"./DeckCounter-Fvuop6wq.js";import"./SummaryRow-BrgGgpfy.js";import{t as n}from"./index-U2dOGBQV.js";import{M as ee}from"./Map-1qdZcvbs.js";import{M as ae}from"./MapGraph-D5YYeH5e.js";import{M as re}from"./MapTeams-CMmKulUU.js";import{M as se}from"./MapDraft-BbURtQKY.js";import{R as te,u as oe,a as ce}from"./Razbor-B8wmdQeo.js";import{E as ne}from"./EventLog-xvmVNJFv.js";import{S as me}from"./SeriesStats-DF6t9Xul.js";import{M as ie}from"./MatchMedia-DtllrCw5.js";import{b as pe}from"./stats-DAk3ZMDV.js";import{M as de}from"./Mvp-CjrPjURk.js";import{G as le}from"./MapGraph-BT8aylk0.js";import{P as ge}from"./Popover-2RzdWtqY.js";import{B as C}from"./Button-BvWPUSwF.js";import{a as ue}from"./Icon-4Z-8llRr.js";/* empty css                */import{a as he}from"./EntityTag-nW7JiRAZ.js";import{c as ve}from"./Cell-DC5bfA-Y.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-Bw1icOqo.js";import"./db-C0JPCiI4.js";import"./Flag-Cn20jGTq.js";import"./Switch-BRxL2GH5.js";import"./SearchField-JPS2sqAk.js";import"./data-DFBxftd5.js";import"./mark-white-DDnwkuNo.js";import"./TeamLogo-CbNqvCLX.js";import"./GameIcon-Hkgn9Bb_.js";import"./data-B80WjVOs.js";import"./format-CX8-8sml.js";import"./Segment-Xkt23jIF.js";import"./Skeleton-DXev338o.js";import"./WidgetStatus-CnrcJCNg.js";import"./EmptyState-DN4HtjNq.js";import"./tour-CBOz1tfJ.js";import"./state-20TGdwqv.js";import"./StreamsButton-DKzUGwic.js";import"./Breadcrumbs-D9yFKA5y.js";import"./TierTag-4D9NZUMJ.js";import"./data-taQ99t2p.js";/* empty css              */import"./EventIcon-CrVP2cqv.js";import"./refs-jDo2IhOK.js";import"./data-C_CWstTJ.js";/* empty css             */import"./clock-C4wG8UUt.js";import"./MapTeams-C2r4Qjga.js";import"./HeroIcon-Bd8Dphwn.js";import"./Position-BBy3LY5t.js";import"./Kda-B9cUEfBT.js";import"./LaneTag-DqfGt1vX.js";import"./lanes-DYuKr0MP.js";import"./teams-cRmNGCWt.js";import"./MapDraft-DgsC0FUr.js";import"./draft-CVBMClcR.js";import"./marks-BIyqsRQA.js";import"./DraftHero-4uIIrMyg.js";import"./RoleIcon-rykCZ2_4.js";import"./PosIcon-DBneJCvr.js";import"./SidePanel-DP1BivgX.js";import"./Form-CQQH56Xz.js";import"./PlayerPhoto-DIdUXD6O.js";import"./StatCompare-xXbIPyCL.js";import"./SeriesPreview-tP2x8Oh6.js";import"./WidgetDock-b7cAMuZ3.js";import"./data-CBllpZ5g.js";import"./Widget-DMXyzU9V.js";import"./index-C1q2D4t8.js";import"./Tooltip-DMqAtR_o.js";/* empty css             */const fe={fights:!0,objects:!0,forecast:!0,fill:!0},xe=()=>{};function H({state:a,viewer:M="in",case:s="none",data:z="ok",entityHref:F}){const[t,L]=o.useState(p[a].cur),[k,q]=o.useState(fe),[N,A]=o.useState(!1),[m,D]=o.useState(!1);o.useEffect(()=>L(p[a].cur),[a]);const P=a==="live12"||a==="live",G=J(),T=e.jsx(e.Fragment,{children:t!==0&&e.jsxs(e.Fragment,{children:[e.jsx(C,{variant:"ghost",size:"s",iconOnly:!0,className:"match-page-set__button match-page-log"+(m?" is-on":""),title:m?n("pages:match.hideEvents"):n("pages:match.showEvents"),"aria-label":n("pages:match.events"),"aria-pressed":m,onClick:()=>D(r=>!r),children:e.jsx(ue,{name:"list"})}),e.jsxs(ge,{label:n("pages:match.graphSettings"),align:"end",className:"match-page-set",trigger:e.jsx(C,{variant:"ghost",size:"s",className:"match-page-set__button",title:n("pages:match.graphSettings"),"aria-label":n("pages:match.graphSettings"),icon:"settings"}),children:[e.jsx("b",{className:"match-page-set__t",children:n("pages:match.onGraph")}),le.map(r=>e.jsxs("label",{className:"match-page-set__row",children:[e.jsx("input",{type:"checkbox",checked:k[r.key],onChange:c=>q(V=>({...V,[r.key]:c.target.checked}))}),e.jsx("span",{children:r.label})]},r.key)),e.jsxs("label",{className:"match-page-set__row",children:[e.jsx("input",{type:"checkbox",checked:N,onChange:r=>A(r.target.checked)}),e.jsx("span",{children:n("pages:match.stepLine")})]})]})]})}),w=o.useRef(null),[i,O]=o.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);o.useEffect(()=>{const r=matchMedia("(max-width: 799px)"),c=()=>O(r.matches);return r.addEventListener("change",c),()=>r.removeEventListener("change",c)},[]);const[R,E]=o.useState(null);return o.useLayoutEffect(()=>{if(!i||t===0){E(null);return}const r=w.current?.querySelector(".map__stage .map-graph");if(!r){E(null);return}const c=document.createElement("div");return c.className="match-page-fab",r.appendChild(c),E(c),()=>c.remove()},[i,t,a,s]),e.jsx(he,{value:F??xe,children:e.jsx(ve,{children:e.jsx(te,{state:a,map:t===p[a].cur?null:t,children:e.jsxs("div",{ref:w,className:"mpage mpage--engine eng-surface match-page match-page mpage--engine2 match-page match-page match-page match-page match-page match-page match-page match-page match-page match-page match-page"+(P&&z==="lost"?" match-page--lost":""),children:[e.jsx(K,{active:"matches",viewer:M}),e.jsx("section",{className:"mpage__body",children:e.jsxs("div",{className:"mpage__cols",children:[e.jsxs("div",{className:"match-page__col",children:[X(s)&&!i?e.jsx(Z,{state:a,case:s,small:t!==0},a+s):e.jsx(W,{state:a,case:s}),e.jsxs("div",{className:"mpage__main",children:[e.jsx(Q,{state:a,case:s,value:t,onChange:L,settings:i?void 0:T,statLabel:n("pages:match.series")}),R&&U.createPortal(T,R),t===0?e.jsx(me,{state:a}):e.jsx(ee,{state:a,case:s,layers:k,Graph:ae,Teams:re,Draft:r=>e.jsx(se,{...r,case:s}),graphProps:{step:N},Side:m?r=>e.jsx(ne,{...r}):void 0,map:t===p[a].cur?void 0:t})]})]}),e.jsx("aside",{className:"mpage__side",ref:G,children:e.jsxs(Se,{children:[(P||!pe(a))&&e.jsx($,{state:a}),a==="post"&&e.jsx(de,{state:a,viewer:M,icon:!0}),e.jsx(ie,{state:a})]})})]})})]})})})})}function Se({children:a}){const s=!!oe()?.stack.length;return e.jsxs(e.Fragment,{children:[s&&e.jsx(ce,{}),e.jsx("div",{className:"match-page-keep",style:s?{display:"none"}:{display:"contents"},children:a})]})}H.__docgenInfo={description:`Матч движка v34 (30.11, лаба match-adv v34; созвон 30.11, задачи 171-4 … 180-13): вкладка карты — график движка v1 (шкала времени каждые 5′, время карты — плашкой на шкале)
 и блок команд движка v1 (фраги по центру, перевес с краю, светофор позиций, линии, «U», возрождение, рейтинги до карты); клик по команде или игроку —
 сайдбар «Разбор» на месте правой колонки (SidePanel, тот же, что у дня на «Турнирах»); у вкладок серии и кнопок графика — отступ 12 со всех сторон. Остальное — как v33.
 Было v33 (27.11, лаба page-banner v33, дирижёр 27.11): шапка — MatchCover v1 (обложка: при заходе крупная, при прокрутке прилипает и сжимается; на вкладках карт — сразу маленькая, крупная — только «О серии»).
 Особый случай (перенесён, отменён, нет данных) и телефон (≤ 799; в лабе не сделан) — прежняя шапка MatchPageHeader. Остальное — как v32.
 Было v32 — как v31, виджеты, главная колонка, прогнозы и шапка — один фон #0F0F0F без рамок (engine/common/Surface; лаба widget-black v16, дирижёр 20.11).`,methods:[],displayName:"MatchPage",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},entityHref:{required:!1,tsType:{name:"EntityHref"},description:"Куда ведут теги (v30, лаба entity-tags v15)"},viewer:{required:!1,tsType:{name:"Viewer"},description:"",defaultValue:{value:"'in'",computed:!1}},case:{required:!1,tsType:{name:"MatchCase"},description:"",defaultValue:{value:"'none'",computed:!1}},data:{required:!1,tsType:{name:"DataStatus"},description:"демо: live-данные вовремя / задерживаются / пропали",defaultValue:{value:"'ok'",computed:!1}}}};const Za={title:"Движок/Страницы/Матч v36",component:H,parameters:{layout:"fullscreen"},argTypes:{state:Y(void 0,"select"),viewer:I,case:B}},d={args:{state:"live"}},l={name:"Первые 12′",args:{state:"live12"}},g={name:"До матча",args:{state:"pre0"}},u={args:{state:"post"}},h={name:"Live · задержка данных",args:{state:"live",data:"lag"}},v={name:"Live · данные пропали",args:{state:"live",data:"lost"}},f={args:{state:"draft"}},x={name:"Задержка старта",args:{state:"pre0",case:"startDelay"}},S={name:"Ждём старта",args:{state:"pre0",case:"waiting"}},j={args:{state:"pre0",case:"delayed"}},y={args:{state:"pre0",case:"cancel"}},b={name:"Замена на матч",args:{state:"pre0",case:"subMatch"}},_={name:"Замена на турнир",args:{state:"pre0",case:"subTour"}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Live · задержка данных',
  args: {
    state: 'live',
    data: 'lag'
  }
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Live · данные пропали',
  args: {
    state: 'live',
    data: 'lost'
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Задержка старта',
  args: {
    state: 'pre0',
    case: 'startDelay'
  }
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Ждём старта',
  args: {
    state: 'pre0',
    case: 'waiting'
  }
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'pre0',
    case: 'delayed'
  }
}`,...j.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'pre0',
    case: 'cancel'
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Замена на матч',
  args: {
    state: 'pre0',
    case: 'subMatch'
  }
}`,...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Замена на турнир',
  args: {
    state: 'pre0',
    case: 'subTour'
  }
}`,..._.parameters?.docs?.source}}};const $a=["Live","Первые12","ДоМатча","После","Задержка","Пропали","Драфт","ЗадержкаСтарта","ЖдёмСтарта","Перенос","Отмена","ЗаменаНаМатч","ЗаменаНаТурнир"];export{d as Live,$a as __namedExportsOrder,Za as default,g as ДоМатча,f as Драфт,S as ЖдёмСтарта,h as Задержка,x as ЗадержкаСтарта,b as ЗаменаНаМатч,_ as ЗаменаНаТурнир,y as Отмена,l as Первые12,j as Перенос,u as После,v as Пропали};
