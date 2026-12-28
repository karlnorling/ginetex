import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,i as a,n as o,s}from"./blocks-B5x43_mT.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./SVGSprite.stories-Da7It03G.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(s,{of:p}),`
`,y.jsx(t.h1,{id:`svg-sprite`,children:`SVG Sprite`}),`
`,y.jsxs(t.p,{children:[`A single `,y.jsx(t.code,{children:`sprite.svg`}),` contains all laundry care symbols as `,y.jsx(t.code,{children:`<symbol>`}),` elements. Reference any symbol with `,y.jsx(t.code,{children:`<use href="#id">`}),` — one HTTP request serves every symbol.`]}),`
`,y.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-sh`,children:`npm install @ginetex/sprite
`})}),`
`,y.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,y.jsxs(t.table,{children:[y.jsx(t.thead,{children:y.jsxs(t.tr,{children:[y.jsx(t.th,{children:`Approach`}),y.jsx(t.th,{children:`Best for`})]})}),y.jsxs(t.tbody,{children:[y.jsxs(t.tr,{children:[y.jsx(t.td,{children:y.jsx(t.strong,{children:`SVG sprite`})}),y.jsx(t.td,{children:`Plain HTML, no framework, single network request`})]}),y.jsxs(t.tr,{children:[y.jsx(t.td,{children:`React components`}),y.jsx(t.td,{children:`React/JSX — richer props, TypeScript, tree-shakeable`})]}),y.jsxs(t.tr,{children:[y.jsx(t.td,{children:`CSS sprite`}),y.jsx(t.td,{children:`Class-name driven usage, CMS output, no JavaScript`})]})]})]}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,y.jsx(t.h3,{id:`external-file-reference-recommended`,children:`External file reference (recommended)`}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-html`,children:`<svg width="64" height="64" role="img" aria-label="Wash at or below 30 °C">
  <title>Wash at or below 30 °C</title>
  <use href="/assets/sprites/sprite.svg#wash-30" />
</svg>
`})}),`
`,y.jsx(t.h3,{id:`inline-sprite`,children:`Inline sprite`}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-html`,children:`<div aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">
  <!-- paste contents of sprite.svg here -->
</div>

<svg width="64" height="64" role="img" aria-label="Wash at or below 30 °C">
  <title>Wash at or below 30 °C</title>
  <use href="#wash-30" />
</svg>
`})}),`
`,y.jsx(t.h3,{id:`react-with-bundler-import`,children:`React with bundler import`}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`import spriteUrl from '@ginetex/sprite/sprite.svg';

<svg width={64} height={64} role="img" aria-label="Wash at or below 30 °C">
  <title>Wash at or below 30 °C</title>
  <use href={\`\${spriteUrl}#wash-30\`} />
</svg>
`})}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`symbol-id-pattern`,children:`Symbol ID pattern`}),`
`,y.jsxs(t.p,{children:[`Symbol IDs are the symbol codes: `,y.jsx(t.code,{children:`wash-30`}),`, `,y.jsx(t.code,{children:`do-not-tumble-dry`}),`, `,y.jsx(t.code,{children:`iron-low`}),`, etc. Enumerate all IDs from `,y.jsx(t.code,{children:`sprite-ids.json`}),`:`]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-ts`,children:`import ids from '@ginetex/sprite/sprite-ids.json';
`})}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`washing-symbols`,children:`Washing symbols`}),`
`,y.jsx(o,{of:l}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`bleaching-symbols`,children:`Bleaching symbols`}),`
`,y.jsx(o,{of:f}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`drying-symbols`,children:`Drying symbols`}),`
`,y.jsx(o,{of:m}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`ironing-symbols`,children:`Ironing symbols`}),`
`,y.jsx(o,{of:u}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`professional-care-symbols`,children:`Professional care symbols`}),`
`,y.jsx(o,{of:c}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`all-symbols`,children:`All symbols`}),`
`,y.jsx(o,{of:g}),`
`,y.jsx(t.hr,{}),`
`,y.jsx(t.h2,{id:`single-icon-with-controls`,children:`Single icon with controls`}),`
`,y.jsx(o,{of:h}),`
`,y.jsx(a,{of:h})]})}function v(e={}){let{wrapper:t}={...r(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),n(),i(),d()})))()}b();export{v as default};