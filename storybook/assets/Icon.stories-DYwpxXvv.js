import{j as r}from"./iframe-COH-EYE7.js";import{I as o,a as n}from"./Icon-C2bdq0Ek.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Ядро/Иконки/Icon v1",component:n,args:{name:"chevron-right"},argTypes:{name:{control:"select",options:o}}},t={},a={tags:["без-сверки"],render:()=>r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 112px)",gap:8,color:"var(--c-text)"},children:o.map(e=>r.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:8,padding:12,borderRadius:8,background:"var(--c-surface-2)"},children:[r.jsx(n,{name:e}),r.jsx("small",{style:{font:"var(--type-caption-2)",color:"var(--c-text-2)"},children:e})]},e))})},s={tags:["без-сверки"],name:"Размер 16",render:()=>r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:12,width:520,color:"var(--c-text-2)"},children:o.map(e=>r.jsx(n,{name:e,size:16},e))})},l=["Одна","Все","Размер16"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ tags: ['без-сверки'],   // каталог иконок — справочник, не продукт: в сверку снимков не идёт (дирижёр 17.12)

  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 112px)', gap: 8, color: 'var(--c-text)' }}>
      {ICON_NAMES.map((n) => (
        <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 8, padding: 12, borderRadius: 8, background: 'var(--c-surface-2)' }}>
          <Icon name={n} />
          <small style={{ font: 'var(--type-caption-2)', color: 'var(--c-text-2)' }}>{n}</small>
        </div>
      ))}
    </div>
  ),
}`,...a.parameters?.docs?.source},description:{story:"Весь реестр: размер — как в компоненте-источнике",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ tags: ['без-сверки'], name: 'Размер 16',
  render: () => <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, width: 520, color: 'var(--c-text-2)' }}>{ICON_NAMES.map((n) => <Icon key={n} name={n} size={16} />)}</div> }`,...s.parameters?.docs?.source},description:{story:"Один размер для всех — 16 px",...s.parameters?.docs?.description}}};export{l as __namedExportsOrder,i as default,a as Все,t as Одна,s as Размер16};
