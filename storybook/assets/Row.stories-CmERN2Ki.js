import{j as e}from"./iframe-DnMi1Vj5.js";import{C as r}from"./Cell-C_gesoRJ.js";import{S as m,a as o,M as s}from"./Spec-asGbRZi5.js";import{a as i,b as n}from"./Row-vATsIg4Z.js";import"./preload-helper-PPVm8Dsz.js";import"./Form-CviZA9g3.js";import"./index-CHJzGuNc.js";import"./EntityTag-B5ob0UEB.js";import"./Avatar-Dw9JMyj5.js";import"./db-Dse3CVJf.js";import"./Icon-DPY6D9e0.js";import"./Flag-DFXBGSuq.js";import"./HeroIcon-DSShuj2c.js";import"./Position-C0m_mEri.js";import"./PlayerPhoto-Bkum7z0v.js";import"./PosIcon-DxDg_PpV.js";import"./TeamLogo-DKbVx-Ax.js";import"./Tooltip-09Y1s0fN.js";import"./index-CrucK6o2.js";import"./index-E8pSqFt1.js";import"./format-COz5OLWE.js";/* empty css             *//* empty css              */const l=e.jsxs(e.Fragment,{children:[e.jsx(r,{spec:{main:{t:"place",n:5}}}),e.jsx(r,{spec:{start:{t:"logo",team:"team-spirit"},main:{t:"text",text:"Yatoro",sub:"Team Spirit"}}}),e.jsx(r,{spec:{main:{t:"pct",value:61}}}),e.jsx(r,{spec:{main:{t:"num",value:"6,1",main:!0}}})]}),p=[{name:"Обычная",code:"—",rule:"Фон виджета; чётные строки — полосой 2,5 %."},{name:"Наведение",code:":hover",rule:"Вся строка 8 %; с крестом — ещё колонка.",hover:!0},{name:"Выбранная",code:"state: 'selected'",rule:"Моё: мой игрок, моя команда — фиолетовым фоном.",st:"selected"},{name:"Приглушённая",code:"state: 'muted'",rule:"Выбыл, не играл — 50 %.",st:"muted"}],O={title:"Ядро/Таблица/Строка/Row v2",parameters:{layout:"fullscreen"},decorators:[t=>e.jsx("div",{style:{padding:20,width:1016},children:e.jsx(t,{})})]},a={name:"Состояния",render:()=>e.jsxs(m,{cols:2,children:[p.map(t=>e.jsx(o,{name:t.name,code:t.code,rule:t.rule,children:e.jsx(s,{width:360,children:e.jsx(i,{state:t.st,forceState:t.hover?"hover":void 0,children:l})})},t.name)),e.jsx(o,{name:"Раскрытая (телефон)",code:"state: 'open' + RowDetails",rule:"Если колонки не влезают и вкладок мало — нажал на строку, снизу остальное сеткой «подпись — значение».",wide:!0,children:e.jsxs(s,{width:360,children:[e.jsx(i,{state:"open",expandable:!0,children:l}),e.jsx(n,{span:4,items:[{k:"a",label:"Карт",value:18},{k:"b",label:"В–П",value:"11–7"},{k:"c",label:"GPM",value:850}]})]})})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Состояния',
  render: () => <SpecGrid cols={2}>
      {S.map(s => <SpecCard key={s.name} name={s.name} code={s.code} rule={s.rule}><Mini width={360}><Row state={s.st} forceState={s.hover ? 'hover' : undefined}>{cells}</Row></Mini></SpecCard>)}
      <SpecCard name="Раскрытая (телефон)" code="state: 'open' + RowDetails" rule="Если колонки не влезают и вкладок мало — нажал на строку, снизу остальное сеткой «подпись — значение»." wide>
        <Mini width={360}><Row state="open" expandable>{cells}</Row><RowDetails span={4} items={[{
          k: 'a',
          label: 'Карт',
          value: 18
        }, {
          k: 'b',
          label: 'В–П',
          value: '11–7'
        }, {
          k: 'c',
          label: 'GPM',
          value: 850
        }]} /></Mini>
      </SpecCard>
    </SpecGrid>
}`,...a.parameters?.docs?.source}}};const T=["Состояния"];export{T as __namedExportsOrder,O as default,a as Состояния};
