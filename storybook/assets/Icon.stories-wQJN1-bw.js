import{j as a}from"./iframe-Dey_4NWV.js";import{I as l,a as d}from"./Icon-B7Do3Zei.js";import{P as p}from"./roles-cpocNRfB.js";import"./preload-helper-PPVm8Dsz.js";const h={title:"Ядро/Иконки/Icon v1",component:d,args:{name:"chevron-right"},parameters:{docs:{description:{component:"Нужна новая иконка — сначала ищем в [Google Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols&icon.style=Rounded): стиль Rounded, залитая, вес 400. Имя — как у Google, через дефис; «-bold» — жирнее, для плитки в шапке виджета. Свою рисуем, только если подходящей там нет; знаки брендов — отдельно. Что откуда — история «Все»."}}},argTypes:{name:{control:"select",options:l}}},r={},o=["ev-length","q-pre","lock-nokey","signal-low","role-unknown"],n=["dota-carry","dota-mid","dota-offlane","dota-support","dota-hard-support","dota-roshan","dota-ancient","dota-map","dota-gold"],c=["cs-awp","cs-rifler","cs-captain"],i=["telegram","twitch","youtube","discord","x-logo"],m=[{title:"Google Material",names:l.filter(e=>!o.includes(e)&&!n.includes(e)&&!c.includes(e)&&!i.includes(e))},{title:"Dota 2",names:n},{title:"CS2",names:c},{title:"Наши",names:o},{title:"Бренды",names:i}],s={tags:["без-сверки"],render:()=>a.jsx("div",{style:{display:"grid",gap:"var(--space-32)",color:"var(--c-text)"},children:m.map(e=>a.jsxs("section",{style:{display:"grid",gap:"var(--space-12)"},children:[a.jsxs("h2",{style:{margin:0,font:"var(--type-headline)"},children:[e.title," ",a.jsx("span",{style:{color:"var(--c-text-2)"},children:e.names.length})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 112px)",gap:"var(--space-8)"},children:e.names.map(t=>a.jsxs("div",{style:{display:"grid",justifyItems:"center",gap:"var(--space-8)",padding:"var(--space-12)",borderRadius:"var(--radius-8)",background:"var(--c-surface-2)"},children:[a.jsx(d,{name:t,colored:Object.values(p).includes(t)}),a.jsx("small",{style:{font:"var(--type-caption-2)",color:"var(--c-text-2)"},children:t})]},t))})]},e.title))})},x=["Одна","Все"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ tags: ['без-сверки'],   // каталог иконок — справочник, не продукт: в сверку снимков не идёт (дирижёр 17.12)
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-32)', color: 'var(--c-text)' }}>
      {GROUPS.map((g) => (
        <section key={g.title} style={{ display: 'grid', gap: 'var(--space-12)' }}>
          <h2 style={{ margin: 0, font: 'var(--type-headline)' }}>{g.title} <span style={{ color: 'var(--c-text-2)' }}>{g.names.length}</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 112px)', gap: 'var(--space-8)' }}>
            {g.names.map((n) => (
              <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-8)', padding: 'var(--space-12)', borderRadius: 'var(--radius-8)', background: 'var(--c-surface-2)' }}>
                <Icon name={n} colored={Object.values(POS_ICON).includes(n)} />
                <small style={{ font: 'var(--type-caption-2)', color: 'var(--c-text-2)' }}>{n}</small>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}`,...s.parameters?.docs?.source},description:{story:"Весь реестр по источнику: Google Material · Dota 2 · Наши · Бренды. Размер — как в компоненте-источнике",...s.parameters?.docs?.description}}};export{x as __namedExportsOrder,h as default,s as Все,r as Одна};
