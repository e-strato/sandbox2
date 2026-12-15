import{j as e,r as k}from"./iframe-DysenJnR.js";import{M as r,a,b as M}from"./MenuList-Cf5IxhSK.js";import{F as x}from"./Flag-CBamvPd7.js";import{i as j}from"./db-Dse3CVJf.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-CTNc4azi.js";import"./Switch-D-Wk0oXL.js";const E={title:"Ядро/Атомы/Список меню/MenuList v2",component:r,tags:["no-figma"],decorators:[n=>e.jsx("div",{style:{width:216,padding:"var(--space-8)",borderRadius:"var(--radius-12)",background:"var(--c-surface)"},children:e.jsx(n,{})})],argTypes:{label:{description:"Подпись"},start:{description:"Слева: флаг, значок"},value:{description:"Справа серым — значение"},end:{control:"inline-radio",options:[void 0,"chevron","down","check","switch"],description:"Справа: › / ⌄ / галочка / переключатель"},checked:{description:"switch — включён, check — выбран"},tone:{control:"inline-radio",options:[void 0,"danger"],description:"danger — красный"},disabled:{description:"Недоступна; строка — подпись справа («скоро»)"},badge:{description:"Число справа"},state:{control:"inline-radio",options:[void 0,"hover","focus"],description:"Состояние без мыши — для историй"}},parameters:{docs:{description:{component:`Список меню v2 (лаба account-menu v17 → v18, 15.12): группы — черта во всю ширину между ними, отступы от плашки строки 8; строка — ссылка ›, значение ›, переключатель, выбор ✓, действие, недоступна, число.
 Ширина — как у меню аватара шапки сайта: 216`}}}},s=n=>e.jsx(x,{src:j(`_db/img/flags/${n}.png`)}),c={args:{label:"Профиль",end:"chevron"}},t={args:{label:"Язык",value:e.jsxs(e.Fragment,{children:[s("ru"),"Русский"]}),end:"chevron"}},d={render:()=>{const[n,o]=k.useState(!0);return e.jsxs(a,{title:"Отображение",children:[e.jsx(r,{label:"Строка матчей",end:"switch",checked:n,onChange:o}),e.jsx(r,{label:"Скрывать счёт",end:"switch",checked:!n,onChange:v=>o(!v)})]})}},l={name:"Выбор ✓ и недоступная",render:()=>e.jsxs(a,{children:[e.jsx(r,{label:"Русский",start:s("ru"),end:"check",checked:!0}),e.jsx(r,{label:"English",start:s("gb"),end:"check"}),e.jsx(r,{label:"Polski",start:s("pl"),disabled:"скоро"})]})},i={args:{label:"Язык",end:"chevron",state:"hover"}},u={name:"Фокус с клавиатуры",args:{label:"Язык",end:"chevron",state:"focus"}},p={args:{label:"Polski",disabled:"скоро"}},m={name:"Группы через черту",render:()=>{const[n,o]=k.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsxs(a,{children:[e.jsx(r,{label:"Строка матчей",end:"switch",checked:n,onChange:o}),e.jsx(r,{label:"Скрывать счёт",end:"switch",checked:!n,onChange:v=>o(!v)})]}),e.jsx(a,{children:e.jsx(r,{label:"Язык",value:e.jsxs(e.Fragment,{children:[s("ru"),"Русский"]}),end:"chevron"})}),e.jsx(a,{children:e.jsx(r,{label:"Выйти",tone:"danger"})})]})}},h={args:{label:"Выйти",tone:"danger"}},g={args:{label:"Профиль",badge:2,end:"chevron"}},b={name:"Экран внутри меню",render:()=>e.jsx(M,{title:"Язык",onBack:()=>{},children:e.jsxs(a,{children:[e.jsx(r,{label:"Русский",start:s("ru"),end:"check",checked:!0}),e.jsx(r,{label:"English",start:s("gb"),end:"check"}),e.jsx(r,{label:"Español",start:s("es"),end:"check"})]})})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Профиль',
    end: 'chevron'
  }
}`,...c.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Язык',
    value: <>{FL('ru')}Русский</>,
    end: 'chevron'
  }
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [on, set] = useState(true);
    return <MenuGroup title="Отображение"><MenuRow label="Строка матчей" end="switch" checked={on} onChange={set} /><MenuRow label="Скрывать счёт" end="switch" checked={!on} onChange={v => set(!v)} /></MenuGroup>;
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Выбор ✓ и недоступная',
  render: () => <MenuGroup><MenuRow label="Русский" start={FL('ru')} end="check" checked /><MenuRow label="English" start={FL('gb')} end="check" /><MenuRow label="Polski" start={FL('pl')} disabled="скоро" /></MenuGroup>
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Язык',
    end: 'chevron',
    state: 'hover'
  }
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Фокус с клавиатуры',
  args: {
    label: 'Язык',
    end: 'chevron',
    state: 'focus'
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Polski',
    disabled: 'скоро'
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Группы через черту',
  render: () => {
    const [on, set] = useState(true);
    return <><MenuGroup><MenuRow label="Строка матчей" end="switch" checked={on} onChange={set} /><MenuRow label="Скрывать счёт" end="switch" checked={!on} onChange={v => set(!v)} /></MenuGroup><MenuGroup><MenuRow label="Язык" value={<>{FL('ru')}Русский</>} end="chevron" /></MenuGroup><MenuGroup><MenuRow label="Выйти" tone="danger" /></MenuGroup></>;
  }
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Выйти',
    tone: 'danger'
  }
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Профиль',
    badge: 2,
    end: 'chevron'
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Экран внутри меню',
  render: () => <MenuScreen title="Язык" onBack={() => {}}><MenuGroup><MenuRow label="Русский" start={FL('ru')} end="check" checked /><MenuRow label="English" start={FL('gb')} end="check" /><MenuRow label="Español" start={FL('es')} end="check" /></MenuGroup></MenuScreen>
}`,...b.parameters?.docs?.source}}};const C=["Ссылка","Значение","Переключатель","Выбор","Наведение","Фокус","Недоступна","Группы","Действие","Число","Экран"];export{C as __namedExportsOrder,E as default,l as Выбор,m as Группы,h as Действие,t as Значение,i as Наведение,p as Недоступна,d as Переключатель,c as Ссылка,u as Фокус,g as Число,b as Экран};
