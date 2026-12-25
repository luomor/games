import{r as c,j as e,b as s,W as f}from"./index-JM-WAm48.js";import{S as m}from"./StyledWordBox-DoqrARmu.js";import{c as p,d as u}from"./animates-tvdBdaby.js";const h=s.section`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  .words {
    background-color: rgba(41, 36, 63, 0.94);
    color: #f7f5fb;
    .word,
    span {
      color: #f7f5fb;
    }
    width: 20rem;
    min-height: 50vh;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    clip-path: polygon(0 0, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%);
  }
  &.visible .words {
    animation: ${p} 0.5s ease-in-out;
  }
`,g=s(m)`
  height: 100%;
  padding: 0.3rem;
  animation: ${u} 0.4s ease-in-out infinite;
  border-color: rgba(222, 222, 222, 0.2);
  &:before,
  &:after {
    opacity: 0.5;
  }
`,x=/[\u4e00-\u9fa5]/g,n=[...new Set(f.join("").match(x).join("").split(""))].join("").substring(0,100);let a=0;function y({visible:r=!1,handleDone:i}){const l=t=>{let o=Math.floor(Math.random()*n.length),d=n[o];t.target.innerHTML=d};return c.useEffect(()=>(a=setTimeout(()=>{i()},1500),()=>{clearTimeout(a)}),[i]),e.jsx(h,{className:r?"visible":"hidden",children:e.jsx("div",{className:"words",children:n.split("").map((t,o)=>e.jsx(g,{onAnimationIteration:r?l:null,style:{animationDuration:`${2*Math.random()+.2}s`},children:t},`${t}-${o}`))})})}export{y as default};
