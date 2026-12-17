import{j as r}from"./iframe-BX3W1Ymh.js";import{D as j,i as p}from"./db-Dse3CVJf.js";import{a as m}from"./Icon-B0Zp2oE9.js";import"./preload-helper-PPVm8Dsz.js";const T=()=>j();function G(s,i){const a=i==null?"":String(i);if(s==="team"){const e=j().team(i??"");return{name:e?.name??a,pic:p(e?.logo),short:(e?.tag??a).slice(0,3)}}if(s==="player"){const e=j().player(i??"");return{name:e?.nick??a,pic:p(e?.photo),short:(e?.nick??a).slice(0,1).toUpperCase()}}if(s==="hero"){const e=T().hero?.(i??"")??null,n=e?.img.match(/^(.*heroes\/)(\w+)\.png$/);return{name:e?.name??a,pic:e?p(n?n[1]+"icon/"+n[2]+".png":e.img):void 0,short:(e?.name??a).slice(0,1).toUpperCase()}}if(s==="tour"){const e=T().tour?.(a)??null,n=e?.name??a;return{name:n,pic:p(e?.logo),short:(e?.short??n.split(/\s+/).map(o=>o[0]).join("")).slice(0,3).toUpperCase()}}return{name:a,short:a.slice(0,1).toUpperCase()}}const N={team:r.jsx(m,{name:"ph-team",size:10}),tour:r.jsx(m,{name:"trophy",size:10}),player:r.jsx(m,{name:"ph-player",size:10}),hero:r.jsx(m,{name:"shield",size:10}),user:r.jsx(m,{name:"ph-player",size:10})};function t({kind:s="user",id:i,src:a,letter:e,size:n,radius:o,fallback:b,alt:S,hover:q,muted:A,className:I}){const z=G(s,i),k=a??z.pic,C=b??(s==="team"||s==="tour"||s==="user"?"text":"icon"),w=["avatar",`avatar--${s}`,!k&&"avatar--empty",q&&"avatar--hover",A&&"avatar--muted",I].filter(Boolean).join(" "),D=n!=null||o!=null?{"--av-s":n!=null?n+"px":void 0,"--av-r":o!=null?o+"px":void 0}:void 0;return r.jsx("span",{className:w,style:D,children:k?r.jsx("img",{src:k,alt:S??z.name}):C==="text"?e??z.short:N[s]})}t.__docgenInfo={description:"",methods:[],displayName:"Avatar",props:{kind:{required:!1,tsType:{name:"union",raw:"'team' | 'tour' | 'player' | 'hero' | 'user'",elements:[{name:"literal",value:"'team'"},{name:"literal",value:"'tour'"},{name:"literal",value:"'player'"},{name:"literal",value:"'hero'"},{name:"literal",value:"'user'"}]},description:"Чья картинка: team, tour — лого целиком (contain); player — фото по верху; hero — иконка мини-карты; user — круг",defaultValue:{value:"'user'",computed:!1}},id:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"id, имя или тег — как в базе (для user не нужен)"},src:{required:!1,tsType:{name:"string"},description:"Своя картинка вместо картинки из базы"},letter:{required:!1,tsType:{name:"string"},description:"Буква или подпись без картинки (user — буква, team — тег)"},size:{required:!1,tsType:{name:"number"},description:"Сторона квадрата, px; нет — размер задаёт место, где стоит атом"},radius:{required:!1,tsType:{name:"number"},description:"Скругление, px; нет — по виду: user круг, player 8, остальные без скругления"},fallback:{required:!1,tsType:{name:"union",raw:"'text' | 'icon'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'icon'"}]},description:"Без картинки: text — буквы (тег команды, первые буквы турнира), icon — значок вида"},alt:{required:!1,tsType:{name:"string"},description:'Подпись картинки; имя рядом текстом — передай ""'},hover:{required:!1,tsType:{name:"boolean"},description:"Подсветка рамкой при наведении — для кликабельного аватара (сверка ДС 07.12)"},muted:{required:!1,tsType:{name:"boolean"},description:"Серый и бледный — неактивная сторона (сверка ДС 07.12)"},className:{required:!1,tsType:{name:"string"},description:""}}};const _={title:"Ядро/Атомы/Аватар/Avatar v2",component:t,argTypes:{kind:{control:"inline-radio",options:["team","tour","player","hero","user"],description:"Чья картинка — задаёт форму, подложку и заглушку"},size:{control:"number",description:"Сторона квадрата, px"},fallback:{control:"inline-radio",options:["text","icon"],description:"Без картинки: буквы или значок"}}},c={args:{kind:"team",id:"Team Spirit",size:32}},d={args:{kind:"tour",id:"ti-2026",size:32}},l={args:{kind:"player",id:"saksa",size:40}},u={args:{kind:"hero",id:"snapfire",size:32}},g={render:()=>r.jsx(t,{src:p("gs-match/img/heroes/snapfire.png")})},y={name:"Пользователь · буква",args:{letter:"G"}},v={name:"Нет в базе · команда (буквы)",args:{kind:"team",id:"XYZ",size:24}},f={name:"Нет в базе · турнир (буквы)",args:{kind:"tour",id:"Mad Dogs League",size:24}},h={name:"Нет в базе · игрок (значок)",args:{kind:"player",id:"nobody",size:24}},x={name:"Все виды рядом",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--space-12)",alignItems:"center"},children:[r.jsx(t,{kind:"team",id:"Team Spirit",size:32}),r.jsx(t,{kind:"tour",id:"ti-2026",size:32}),r.jsx(t,{kind:"player",id:"saksa",size:32}),r.jsx(t,{kind:"hero",id:"snapfire",size:32}),r.jsx(t,{letter:"G"}),r.jsx(t,{kind:"team",id:"XYZ",size:32}),r.jsx(t,{kind:"player",id:"nobody",size:32})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'team',
    id: 'Team Spirit',
    size: 32
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'tour',
    id: 'ti-2026',
    size: 32
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'player',
    id: 'saksa',
    size: 40
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'hero',
    id: 'snapfire',
    size: 32
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar src={img('gs-match/img/heroes/snapfire.png')} />
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Пользователь · буква',
  args: {
    letter: 'G'
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · команда (буквы)',
  args: {
    kind: 'team',
    id: 'XYZ',
    size: 24
  }
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · турнир (буквы)',
  args: {
    kind: 'tour',
    id: 'Mad Dogs League',
    size: 24
  }
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · игрок (значок)',
  args: {
    kind: 'player',
    id: 'nobody',
    size: 24
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Все виды рядом',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--space-12)',
    alignItems: 'center'
  }}>
      <Avatar kind="team" id="Team Spirit" size={32} /><Avatar kind="tour" id="ti-2026" size={32} /><Avatar kind="player" id="saksa" size={32} />
      <Avatar kind="hero" id="snapfire" size={32} /><Avatar letter="G" /><Avatar kind="team" id="XYZ" size={32} /><Avatar kind="player" id="nobody" size={32} />
    </div>
}`,...x.parameters?.docs?.source}}};const B=["Команда","Турнир","Игрок","Герой","Пользователь","ПользовательБуква","НетКоманды","НетТурнира","НетИгрока","Все"];export{B as __namedExportsOrder,_ as default,x as Все,u as Герой,l as Игрок,c as Команда,h as НетИгрока,v as НетКоманды,f as НетТурнира,g as Пользователь,y as ПользовательБуква,d as Турнир};
