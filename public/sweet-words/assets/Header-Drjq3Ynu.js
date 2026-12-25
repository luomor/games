import{j as i,b as n}from"./index-JM-WAm48.js";import{S as a}from"./StyledWordBox-DoqrARmu.js";import r from"./StartButton-BFK91hQY.js";import{f as s,b as l,g as m}from"./animates-tvdBdaby.js";import{I as d}from"./logo-DixJ28u2.js";import"./heart-CAqKcttF.js";const p=n.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .logo {
    width: 6rem;
    margin-bottom: 3rem;
    animation-fill-mode: both;

    animation: ${s} 2s ease-in infinite alternate;
  }
  .title {
    display: flex;
    font-size: 4rem;
    font-weight: 800;
    text-shadow: 0 2px 12px rgba(103, 80, 201, 0.18);
  }
`,f=n(a)`
  position: relative;
  margin: 0 0.4rem;
  padding: 0.3rem;
  border: 1px solid #6750c9;
  color: #29243f;
  animation: ${l} 1s ease forwards;
  animation-fill-mode: both;
  .pinyin {
    color: #6750c9;
    font-size: 1.5rem;
    position: absolute;
    left: 50%;
    top: -2rem;
    transform: translateX(-50%);
    .w {
      font-family: monospace;
      text-transform: capitalize;
      animation: ${m} 1s;
      animation-fill-mode: both;
    }
  }
`,c=[{word:"甜",pinyin:"tǔ"},{word:"言",pinyin:"wèi"},{word:"蜜",pinyin:"qíng"},{word:"语",pinyin:"huà"}];function b({handleStart:e}){return i.jsxs(p,{children:[i.jsx("img",{className:"logo",src:d,alt:"logo"}),i.jsx("div",{className:"title",children:c.map((o,t)=>i.jsxs(f,{style:{animationDelay:`${.3*t}s`},children:[o.word,i.jsx("em",{className:"pinyin",children:i.jsx("i",{className:"w",style:{animationDelay:`${1.2+.3*t}s`},children:o.pinyin})})]},o.word))}),i.jsx(r,{onClick:e,children:"开始"})]})}export{b as default};
