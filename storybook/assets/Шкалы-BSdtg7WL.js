import{u as a,j as s,M as i}from"./iframe-Dey_4NWV.js";import{S as d,R as r,M as o}from"./Swatches-BHyKuSlF.js";import"./preload-helper-PPVm8Dsz.js";function c(n){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...a(),...n.components};return s.jsxs(s.Fragment,{children:[s.jsx(i,{title:"Ядро/Шкалы"}),`
`,s.jsx(e.h1,{id:"шкалы",children:"Шкалы"}),`
`,s.jsx(e.p,{children:"Имя токена = значение в px. Нечётные 1, 3, 5, 7 — оптические подгонки лабы, остаются числом."}),`
`,s.jsx(e.h2,{id:"отступы--padding-margin-gap",children:"Отступы — padding, margin, gap"}),`
`,s.jsx(d,{names:["--space-2","--space-4","--space-6","--space-8","--space-10","--space-12","--space-14","--space-16","--space-20","--space-24","--space-28","--space-32","--space-40","--space-64"]}),`
`,s.jsx(e.h2,{id:"раскладка-страницы",children:"Раскладка страницы"}),`
`,s.jsxs(e.p,{children:["Смысловые токены поверх шкалы — ",s.jsx(e.strong,{children:"все отступы страницы только ими"}),", новые страницы — сразу на них (дирижёр 27.11, 165-6; было 16 — с 27.11 12):"]}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.code,{children:"--layout-widget-gap"})," — между блоками друг под другом и между соседними блоками в ряд (плитки, карточки);"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.code,{children:"--layout-col-gap"})," — между главной и правой колонкой;"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.code,{children:"--layout-crumbs-gap"})," — от хлебных крошек до первого блока (свой, 4);"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.code,{children:"--layout-aside-top"})," — верх правой колонки: крошки 14 + 4, вровень с первым блоком основной колонки — одно правило для всех страниц."]}),`
`]}),`
`,s.jsxs(e.p,{children:[`Своих 16, 20, 24 между блоками и полей у заголовков между блоками нет. Проверка — лаба «Отступы между блоками»: красным всё, что не по токену.
Скругление блоков страницы — `,s.jsx(e.code,{children:"--layout-radius"})," (12, с 27.11): виджеты, обложка, плитки, шапка — одно (было 10 / 12 / 14)."]}),`
`,s.jsx(d,{names:["--layout-widget-gap","--layout-col-gap","--layout-crumbs-gap","--layout-aside-top"]}),`
`,s.jsx(e.h2,{id:"скругления",children:"Скругления"}),`
`,s.jsx(r,{names:["--radius-2","--radius-4","--radius-6","--radius-8","--radius-10","--radius-12","--radius-14","--radius-full"]}),`
`,s.jsx(e.h2,{id:"движение",children:"Движение"}),`
`,s.jsx(e.p,{children:"Длительности и кривые. При системной настройке «уменьшить движение» анимации выключаются (tokens.css)."}),`
`,s.jsx(o,{names:["--dur-120","--dur-150","--dur-200","--dur-250","--dur-300","--dur-350","--dur-400","--dur-500","--ease-soft","--ease-emph","--ease-spring","--ease-back"]}),`
`,s.jsx(e.h2,{id:"тени-и-слои",children:"Тени и слои"}),`
`,s.jsxs(e.p,{children:[s.jsx(e.code,{children:"--shadow-ring"})," — обводка без смены размера · ",s.jsx(e.code,{children:"--shadow-pop"}),` — всплывашка.
Слои, снизу вверх: `,s.jsx(e.code,{children:"--z-sticky"})," 100 — прилипшие фильтры · ",s.jsx(e.code,{children:"--z-page-header"})," 200 · ",s.jsx(e.code,{children:"--z-site-header"})," 300 · ",s.jsx(e.code,{children:"--z-float"})," 400 — «Отзыв», остров фильтров · ",s.jsx(e.code,{children:"--z-backdrop"})," 490 — затемнение · ",s.jsx(e.code,{children:"--z-modal"})," 500 — окна и листы · ",s.jsx(e.code,{children:"--z-popover"})," 600 — меню · ",s.jsx(e.code,{children:"--z-tooltip"})," 700. Внутри компонента — числом до 20."]})]})}function p(n={}){const{wrapper:e}={...a(),...n.components};return e?s.jsx(e,{...n,children:s.jsx(c,{...n})}):c(n)}export{p as default};
