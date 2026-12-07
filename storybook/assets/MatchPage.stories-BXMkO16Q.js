import{c as B,v as I,s as Y}from"./storyArgs-Dip-X86f.js";import{r as o,j as e,h as U}from"./iframe-QKJCmgoX.js";import{u as J}from"./useSideSticky-DgY70k1p.js";import{S as K}from"./SiteHeader-DclI0op5.js";import{H as Q}from"./Header-C-Yf8JoN.js";import{M as W}from"./MatchPageHeader-CaP0K7WF.js";import"./TourPageHeader-BMZkQCbA.js";import{c as X,M as Z}from"./MatchCover-DvdsQLky.js";import{E as $}from"./EnginePredictions-DBlqq4Z1.js";import"./gold-DgFad3K0.js";import{S as p}from"./series-DgtK2VOb.js";import"./Predictions-Bjo2M9U2.js";import"./PredictionCard-Csld2oBV.js";import"./OutcomeButton-bQQ6PvWK.js";import"./DeckCounter-DH47qStB.js";import"./SummaryRow-DbrNGU9J.js";import{t as n}from"./index-Bzw9eapr.js";import{M as ee}from"./Map-DeiVL_kp.js";import{M as ae}from"./MapGraph-CyqmNkKP.js";import{M as re}from"./MapTeams-BCjbGSOn.js";import{M as se}from"./MapDraft-Ddh8OgB4.js";import{R as te,u as oe,a as ce}from"./Razbor-CqitXgeW.js";import{E as ne}from"./EventLog-C7wmriL_.js";import{S as me}from"./SeriesStats-aBhKABE_.js";import{M as ie}from"./MatchMedia-Ddhac5Jb.js";import{b as pe}from"./stats-C5Wtntp5.js";import{M as de}from"./Mvp-DSoEXPHO.js";import{G as le}from"./MapGraph-COgCQ5tf.js";import{P as ge}from"./Popover-DHRgDbbe.js";import{B as C}from"./Button-DhilI3Yu.js";import{a as ue}from"./Icon-ps1gFHf-.js";/* empty css                */import{a as he}from"./EntityTag-DJDeLEcM.js";import{c as ve}from"./Cell-BKPPWHUT.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-MtXzHTCh.js";import"./db-C0JPCiI4.js";import"./Flag-C0_zTcpw.js";import"./Switch-D4gFzLo1.js";import"./SearchField-IYvTLRCR.js";import"./data-BBGomvQF.js";import"./mark-white-DDnwkuNo.js";import"./TeamLogo-BOzkyd_4.js";import"./GameIcon-CfNI88CM.js";import"./data-DjsObWy1.js";import"./format-CX8-8sml.js";import"./Segment-Di29CQ3H.js";import"./Skeleton-OIUrUb1G.js";import"./WidgetStatus-BB3gPlKQ.js";import"./EmptyState-BTqXH-4c.js";import"./tour-DKtIE9bE.js";import"./state-CEC3NBVu.js";import"./StreamsButton-BVUNqx9x.js";import"./Breadcrumbs-C2S0vRH_.js";import"./TierTag-CzvPXuNc.js";import"./data-uI4BPQaC.js";/* empty css              */import"./EventIcon-2nu4VxG7.js";import"./refs-jDo2IhOK.js";import"./data-BSMok_su.js";/* empty css             */import"./clock-DT51FwNx.js";import"./MapTeams-C1US1SsT.js";import"./HeroIcon-D6G0_Hmq.js";import"./Position-CiFX7FMk.js";import"./Kda-BkYWS98F.js";import"./LaneTag-COqLsxdW.js";import"./lanes-DYuKr0MP.js";import"./teams-G1L-NJU2.js";import"./MapDraft-CX8GJuE2.js";import"./draft-3n0CFRLM.js";import"./DraftHero-CVu4X0E-.js";import"./RoleIcon-DtpzCBK_.js";import"./PosIcon-DpLbAzq5.js";import"./SidePanel-B2lEgD4L.js";import"./Form-d1ds7aJW.js";import"./PlayerPhoto-DuJjTIVh.js";import"./StatCompare-CP51lwop.js";import"./SeriesPreview-D1kNBTjk.js";import"./WidgetDock-BdmMvk2f.js";import"./data-Bmh2zW2X.js";import"./Widget-BeEJWd0C.js";import"./index-DijUYK5G.js";import"./Tooltip-Bydx_god.js";/* empty css             */const fe={fights:!0,objects:!0,forecast:!0,fill:!0},xe=()=>{};function H({state:a,viewer:M="in",case:s="none",data:z="ok",entityHref:F}){const[t,L]=o.useState(p[a].cur),[k,q]=o.useState(fe),[N,A]=o.useState(!1),[m,D]=o.useState(!1);o.useEffect(()=>L(p[a].cur),[a]);const P=a==="live12"||a==="live",G=J(),T=e.jsx(e.Fragment,{children:t!==0&&e.jsxs(e.Fragment,{children:[e.jsx(C,{variant:"ghost",size:"s",iconOnly:!0,className:"match-page-set__button match-page-log"+(m?" is-on":""),title:m?n("pages:match.hideEvents"):n("pages:match.showEvents"),"aria-label":n("pages:match.events"),"aria-pressed":m,onClick:()=>D(r=>!r),children:e.jsx(ue,{name:"list"})}),e.jsxs(ge,{label:n("pages:match.graphSettings"),align:"end",className:"match-page-set",trigger:e.jsx(C,{variant:"ghost",size:"s",className:"match-page-set__button",title:n("pages:match.graphSettings"),"aria-label":n("pages:match.graphSettings"),icon:"settings"}),children:[e.jsx("b",{className:"match-page-set__t",children:n("pages:match.onGraph")}),le.map(r=>e.jsxs("label",{className:"match-page-set__row",children:[e.jsx("input",{type:"checkbox",checked:k[r.key],onChange:c=>q(V=>({...V,[r.key]:c.target.checked}))}),e.jsx("span",{children:r.label})]},r.key)),e.jsxs("label",{className:"match-page-set__row",children:[e.jsx("input",{type:"checkbox",checked:N,onChange:r=>A(r.target.checked)}),e.jsx("span",{children:n("pages:match.stepLine")})]})]})]})}),w=o.useRef(null),[i,O]=o.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);o.useEffect(()=>{const r=matchMedia("(max-width: 799px)"),c=()=>O(r.matches);return r.addEventListener("change",c),()=>r.removeEventListener("change",c)},[]);const[R,E]=o.useState(null);return o.useLayoutEffect(()=>{if(!i||t===0){E(null);return}const r=w.current?.querySelector(".map__stage .map-graph");if(!r){E(null);return}const c=document.createElement("div");return c.className="match-page-fab",r.appendChild(c),E(c),()=>c.remove()},[i,t,a,s]),e.jsx(he,{value:F??xe,children:e.jsx(ve,{children:e.jsx(te,{state:a,map:t===p[a].cur?null:t,children:e.jsxs("div",{ref:w,className:"mpage mpage--engine eng-surface match-page match-page mpage--engine2 match-page match-page match-page match-page match-page match-page match-page match-page match-page match-page match-page"+(P&&z==="lost"?" match-page--lost":""),children:[e.jsx(K,{active:"matches",viewer:M}),e.jsx("section",{className:"mpage__body",children:e.jsxs("div",{className:"mpage__cols",children:[e.jsxs("div",{className:"match-page__col",children:[X(s)&&!i?e.jsx(Z,{state:a,case:s,small:t!==0},a+s):e.jsx(W,{state:a,case:s}),e.jsxs("div",{className:"mpage__main",children:[e.jsx(Q,{state:a,case:s,value:t,onChange:L,settings:i?void 0:T,statLabel:n("pages:match.series")}),R&&U.createPortal(T,R),t===0?e.jsx(me,{state:a}):e.jsx(ee,{state:a,case:s,layers:k,Graph:ae,Teams:re,Draft:r=>e.jsx(se,{...r,case:s}),graphProps:{step:N},Side:m?r=>e.jsx(ne,{...r}):void 0,map:t===p[a].cur?void 0:t})]})]}),e.jsx("aside",{className:"mpage__side",ref:G,children:e.jsxs(Se,{children:[(P||!pe(a))&&e.jsx($,{state:a}),a==="post"&&e.jsx(de,{state:a,viewer:M,icon:!0}),e.jsx(ie,{state:a})]})})]})})]})})})})}function Se({children:a}){const s=!!oe()?.stack.length;return e.jsxs(e.Fragment,{children:[s&&e.jsx(ce,{}),e.jsx("div",{className:"match-page-keep",style:s?{display:"none"}:{display:"contents"},children:a})]})}H.__docgenInfo={description:`Матч движка v34 (30.11, лаба match-adv v34; созвон 30.11, задачи 171-4 … 180-13): вкладка карты — график движка v1 (шкала времени каждые 5′, время карты — плашкой на шкале)
 и блок команд движка v1 (фраги по центру, перевес с краю, светофор позиций, линии, «U», возрождение, рейтинги до карты); клик по команде или игроку —
 сайдбар «Разбор» на месте правой колонки (SidePanel, тот же, что у дня на «Турнирах»); у вкладок серии и кнопок графика — отступ 12 со всех сторон. Остальное — как v33.
 Было v33 (27.11, лаба page-banner v33, дирижёр 27.11): шапка — MatchCover v1 (обложка: при заходе крупная, при прокрутке прилипает и сжимается; на вкладках карт — сразу маленькая, крупная — только «О серии»).
 Особый случай (перенесён, отменён, нет данных) и телефон (≤ 799; в лабе не сделан) — прежняя шапка MatchPageHeader. Остальное — как v32.
 Было v32 — как v31, виджеты, главная колонка, прогнозы и шапка — один фон #0F0F0F без рамок (engine/common/Surface; лаба widget-black v16, дирижёр 20.11).`,methods:[],displayName:"MatchPage",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},entityHref:{required:!1,tsType:{name:"EntityHref"},description:"Куда ведут теги (v30, лаба entity-tags v15)"},viewer:{required:!1,tsType:{name:"Viewer"},description:"",defaultValue:{value:"'in'",computed:!1}},case:{required:!1,tsType:{name:"MatchCase"},description:"",defaultValue:{value:"'none'",computed:!1}},data:{required:!1,tsType:{name:"DataStatus"},description:"демо: live-данные вовремя / задерживаются / пропали",defaultValue:{value:"'ok'",computed:!1}}}};const Xa={title:"Движок/Страницы/Матч v36",component:H,parameters:{layout:"fullscreen"},argTypes:{state:Y(void 0,"select"),viewer:I,case:B}},d={args:{state:"live"}},l={name:"Первые 12′",args:{state:"live12"}},g={name:"До матча",args:{state:"pre0"}},u={args:{state:"post"}},h={name:"Live · задержка данных",args:{state:"live",data:"lag"}},v={name:"Live · данные пропали",args:{state:"live",data:"lost"}},f={args:{state:"draft"}},x={name:"Задержка старта",args:{state:"pre0",case:"startDelay"}},S={name:"Ждём старта",args:{state:"pre0",case:"waiting"}},j={args:{state:"pre0",case:"delayed"}},y={args:{state:"pre0",case:"cancel"}},b={name:"Замена на матч",args:{state:"pre0",case:"subMatch"}},_={name:"Замена на турнир",args:{state:"pre0",case:"subTour"}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};const Za=["Live","Первые12","ДоМатча","После","Задержка","Пропали","Драфт","ЗадержкаСтарта","ЖдёмСтарта","Перенос","Отмена","ЗаменаНаМатч","ЗаменаНаТурнир"];export{d as Live,Za as __namedExportsOrder,Xa as default,g as ДоМатча,f as Драфт,S as ЖдёмСтарта,h as Задержка,x as ЗадержкаСтарта,b as ЗаменаНаМатч,_ as ЗаменаНаТурнир,y as Отмена,l as Первые12,j as Перенос,u as После,v as Пропали};
