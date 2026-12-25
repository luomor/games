import{j as r,b as e}from"./index-JM-WAm48.js";import{h as n,i as s}from"./animates-tvdBdaby.js";import{I as m}from"./heart-CAqKcttF.js";const b=e.button`
  background-color: #6750c9;
  color: #f7f5fb;
  cursor: pointer;
  outline: none;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(103, 80, 201, 0.28);
  padding: 0.5rem 1rem;
  margin-top: 1.5rem;
  font-size: 2rem;
  animation: ${n} 1s;
  animation-delay: 2.8s;
  animation-fill-mode: both;
  position: relative;
  font-weight: 800;
  transition: background-color 0.2s, box-shadow 0.2s;
  &:hover {
    background-color: #5841b5;
    box-shadow: 0 10px 24px rgba(103, 80, 201, 0.34);
  }
  .heart {
    animation-fill-mode: both;
    position: absolute;
    width: 0.8rem;
    animation: ${s} 3s ease infinite;
    top: 0.2rem;
    right: 0.2rem;
  }
`;function u({children:t,...a}){return r.jsxs(b,{...a,children:[t,[1,2,3,4,5,6].map((i,o)=>r.jsx("img",{style:{animationDelay:`${o*.3}s`},src:m,alt:"heart",className:"heart"},`${i}-${o}`))]})}export{u as default};
