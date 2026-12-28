import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n}from"./iframe-U8s3ZJ_A.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{i,r as a,t as o,u as s}from"./src-BchaYcxP.js";var c,l;function u(){return(u=e((()=>{i(),c=Object.fromEntries(s.map(e=>[e.id,function(e){return`ginetex-`+(e.replace(/\\/g,`/`).split(`/`).pop()??``).replace(/\.svg$/i,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`)}(e.assets.svg)])),l=e=>c[e]})))()}var d=t({AllSymbols:()=>x,Bleaching:()=>_,Drying:()=>v,Ironing:()=>y,ProfessionalCare:()=>b,Washing:()=>g,__namedExportsOrder:()=>S,default:()=>h}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),u(),f=r(),p=({size:e})=>{let t=o().map(e=>{let t=l(e.id);return t?`.${t} { background-image: url('/ginetex/storybook/assets/${e.assets.svg}'); background-size: contain; background-repeat: no-repeat; background-position: center; }`:``}).filter(Boolean).join(`
`),n=`.ginetex-icon { display: inline-block; width: ${e}px; height: ${e}px; }`;return f.jsx(`style`,{children:`${t}
${n}`})},m=({size:e=96,category:t})=>{let n=t?a(t):o();return n.length===0?f.jsxs(`p`,{style:{color:`#888`,fontFamily:`sans-serif`},children:[`No symbols loaded. Run `,f.jsx(`code`,{children:`yarn update`}),` to populate symbol data.`]}):f.jsxs(f.Fragment,{children:[f.jsx(p,{size:e}),f.jsx(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(120px, 1fr))`,gap:`1.5rem`,padding:`1rem`},children:n.map(e=>{let t=l(e.id)??``;return f.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`0.4rem`},children:[f.jsx(`span`,{className:`ginetex-icon ${t}`,role:`img`,"aria-label":e.name,title:e.name}),f.jsx(`span`,{style:{fontSize:`0.7rem`,textAlign:`center`,color:`#555`},children:e.code}),f.jsx(`span`,{style:{fontSize:`0.65rem`,textAlign:`center`,color:`#888`},children:e.name})]},e.id)})})]})},h={title:`Care Symbols/CSS Sprite`,component:m,parameters:{layout:`padded`},argTypes:{size:{control:{type:`number`,min:32,max:256,step:8}}}},g={name:`Washing (wash tub)`,render:({size:e})=>f.jsx(m,{size:e,category:`washing`}),args:{size:96}},_={name:`Bleaching (triangle)`,render:({size:e})=>f.jsx(m,{size:e,category:`bleaching`}),args:{size:96}},v={name:`Drying (square)`,render:({size:e})=>f.jsx(m,{size:e,category:`drying`}),args:{size:96}},y={name:`Ironing (iron)`,render:({size:e})=>f.jsx(m,{size:e,category:`ironing`}),args:{size:96}},b={name:`Professional care (circle)`,render:({size:e})=>f.jsx(m,{size:e,category:`professional-care`}),args:{size:96}},x={name:`All Symbols`,render:({size:e})=>f.jsx(m,{size:e}),args:{size:96}},S=[`Washing`,`Bleaching`,`Drying`,`Ironing`,`ProfessionalCare`,`AllSymbols`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Washing (wash tub)',
  render: ({
    size
  }) => <CSSGrid size={size} category="washing" />,
  args: {
    size: 96
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Bleaching (triangle)',
  render: ({
    size
  }) => <CSSGrid size={size} category="bleaching" />,
  args: {
    size: 96
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Drying (square)',
  render: ({
    size
  }) => <CSSGrid size={size} category="drying" />,
  args: {
    size: 96
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Ironing (iron)',
  render: ({
    size
  }) => <CSSGrid size={size} category="ironing" />,
  args: {
    size: 96
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Professional care (circle)',
  render: ({
    size
  }) => <CSSGrid size={size} category="professional-care" />,
  args: {
    size: 96
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'All Symbols',
  render: ({
    size
  }) => <CSSGrid size={size} />,
  args: {
    size: 96
  }
}`,...x.parameters?.docs?.source}}}})))()}export{y as a,C as c,v as i,_ as n,b as o,d as r,g as s,x as t};