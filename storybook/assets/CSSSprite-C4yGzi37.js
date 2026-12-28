import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,n as a,s as o}from"./blocks-B5x43_mT.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p,t as m}from"./CSSSprite.stories-CsFs5f2p.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,...r(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(o,{of:f}),`
`,_.jsx(t.h1,{id:`css-sprite`,children:`CSS Sprite`}),`
`,_.jsxs(t.p,{children:[`Import `,_.jsx(t.code,{children:`sprite.css`}),` to get a set of `,_.jsx(t.code,{children:`.ginetex-*`}),` utility classes. Apply a class to any block element sized with `,_.jsx(t.code,{children:`width`}),`/`,_.jsx(t.code,{children:`height`}),` — no JavaScript required.`]}),`
`,_.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-sh`,children:`npm install @ginetex/css
`})}),`
`,_.jsx(t.h2,{id:`setup`,children:`Setup`}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-js`,children:`import '@ginetex/css/sprite.css';
`})}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-css`,children:`@import '@ginetex/css/sprite.css';
`})}),`
`,_.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-html`,children:`<span
  class="ginetex-wash-30"
  style="display:inline-block; width:64px; height:64px"
  role="img"
  aria-label="Wash at or below 30 °C"
></span>
`})}),`
`,_.jsx(t.h3,{id:`css-helper`,children:`CSS helper`}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-ts`,children:`import { getCssClassName } from '@ginetex/css';

const cls = getCssClassName('wash-30'); // → 'ginetex-wash-30'
element.className = cls;
`})}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`class-name-pattern`,children:`Class name pattern`}),`
`,_.jsxs(t.p,{children:[`Classes follow the pattern `,_.jsx(t.code,{children:`ginetex-{code}`}),` — e.g. `,_.jsx(t.code,{children:`ginetex-wash-30`}),`, `,_.jsx(t.code,{children:`ginetex-iron`}),`, `,_.jsx(t.code,{children:`ginetex-do-not-bleach`}),`.`]}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`washing-symbols`,children:`Washing symbols`}),`
`,_.jsx(a,{of:p}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`bleaching-symbols`,children:`Bleaching symbols`}),`
`,_.jsx(a,{of:u}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`drying-symbols`,children:`Drying symbols`}),`
`,_.jsx(a,{of:l}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`ironing-symbols`,children:`Ironing symbols`}),`
`,_.jsx(a,{of:s}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`professional-care-symbols`,children:`Professional care symbols`}),`
`,_.jsx(a,{of:d}),`
`,_.jsx(t.hr,{}),`
`,_.jsx(t.h2,{id:`all-symbols`,children:`All symbols`}),`
`,_.jsx(a,{of:m})]})}function g(e={}){let{wrapper:t}={...r(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),n(),i(),c()})))()}v();export{g as default};