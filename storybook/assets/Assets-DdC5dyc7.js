import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,s as a}from"./blocks-B5x43_mT.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Care Symbols/Assets & API`}),`
`,c.jsx(t.h1,{id:`assets--programmatic-api`,children:`Assets & Programmatic API`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@ginetex/core`}),` package exposes typed data for all laundry care symbols alongside helper functions for filtering and lookup. The `,c.jsx(t.code,{children:`@ginetex/assets`}),` package provides pre-built image files at multiple resolutions.`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`npm install @ginetex/core @ginetex/assets
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`programmatic-api`,children:`Programmatic API`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import {
  getAllSymbols,
  getSymbol,
  getSymbolsByCategory,
} from '@ginetex/core';
`})}),`
`,c.jsx(t.h3,{id:`getallsymbols`,children:c.jsx(t.code,{children:`getAllSymbols()`})}),`
`,c.jsx(t.p,{children:`Returns all care symbols.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const all = getAllSymbols();
// → CareSymbol[]
`})}),`
`,c.jsx(t.h3,{id:`getsymbolid`,children:c.jsx(t.code,{children:`getSymbol(id)`})}),`
`,c.jsx(t.p,{children:`Look up a single symbol by its slug ID.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const wash30 = getSymbol('wash-30');
// → CareSymbol | undefined

const noTumbleDry = getSymbol('do-not-tumble-dry');
`})}),`
`,c.jsx(t.h3,{id:`getsymbolsbycategorycategory`,children:c.jsx(t.code,{children:`getSymbolsByCategory(category)`})}),`
`,c.jsx(t.p,{children:`Filter symbols by care treatment.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const washing          = getSymbolsByCategory('washing');           // wash tub
const bleaching        = getSymbolsByCategory('bleaching');         // triangle
const drying           = getSymbolsByCategory('drying');            // square
const ironing          = getSymbolsByCategory('ironing');           // iron
const professionalCare = getSymbolsByCategory('professional-care'); // circle
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsxs(t.h2,{id:`caresymbol-type`,children:[c.jsx(t.code,{children:`CareSymbol`}),` type`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`interface CareSymbol {
  id: string;          // e.g. 'wash-30'
  code: string;        // e.g. 'wash-30' (same as id)
  name: string;        // e.g. 'Wash at or below 30 °C'
  category: CareSymbolCategory;
  description: string; // accessible description
  svg: string;         // inline SVG markup
  assets: CareSymbolAssets;
}

interface CareSymbolAssets {
  svg: string;                    // relative path to original SVG
  png: Record<number, string>;    // size → relative path (240, 512, 768, 1024, 2048)
  jpg: Record<number, string>;    // same sizes
  webp: Record<number, string>;   // same sizes
}

type CareSymbolCategory = 'washing' | 'bleaching' | 'drying' | 'ironing' | 'professional-care';
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`categories`,children:`Categories`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Category`}),c.jsx(t.th,{children:`Symbols`}),c.jsx(t.th,{children:`Base shape`}),c.jsx(t.th,{children:`Covers`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`washing`})}),c.jsx(t.td,{children:`9`}),c.jsx(t.td,{children:`Wash tub`}),c.jsx(t.td,{children:`Maximum temperature, mild / very mild process, hand wash`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`bleaching`})}),c.jsx(t.td,{children:`5`}),c.jsx(t.td,{children:`Triangle`}),c.jsx(t.td,{children:`Any bleach, oxygen / non-chlorine only, do not bleach`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`drying`})}),c.jsx(t.td,{children:`12`}),c.jsx(t.td,{children:`Square`}),c.jsx(t.td,{children:`Tumble drying (dots = heat) and natural drying (line, flat, drip, shade)`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`ironing`})}),c.jsx(t.td,{children:`5`}),c.jsx(t.td,{children:`Iron`}),c.jsx(t.td,{children:`Maximum soleplate temperature (dots = heat)`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`professional-care`})}),c.jsx(t.td,{children:`12`}),c.jsx(t.td,{children:`Circle`}),c.jsx(t.td,{children:`Professional dry cleaning (P, F solvents) and wet cleaning (W)`})]})]})]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`asset-files`,children:`Asset files`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@ginetex/assets`}),` package ships pre-converted raster images at five resolutions in PNG, JPG, and WebP formats alongside the original SVGs.`]}),`
`,c.jsx(t.h3,{id:`directory-layout`,children:`Directory layout`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`assets/
  washing/
    wash-30/
      wash-30.svg
      wash-30_240x240.png
      wash-30_512x512.png
      wash-30_768x768.png
      wash-30_1024x1024.png
      wash-30_2048x2048.png
      wash-30_240x240.jpg
      wash-30_240x240.webp
      …
  bleaching/
    do-not-bleach/
      do-not-bleach.svg
      …
  drying/
  ironing/
  professional-care/
`})}),`
`,c.jsx(t.h3,{id:`resolve-asset-paths-via-the-api`,children:`Resolve asset paths via the API`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { getSymbol } from '@ginetex/core';

const symbol = getSymbol('wash-30');
if (symbol) {
  console.log(symbol.assets.svg);       // 'washing/wash-30/wash-30.svg'
  console.log(symbol.assets.png[512]);  // 'washing/wash-30/wash-30_512x512.png'
  console.log(symbol.assets.webp[240]); // 'washing/wash-30/wash-30_240x240.webp'
}
`})})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),i()})))()}l();export{s as default};