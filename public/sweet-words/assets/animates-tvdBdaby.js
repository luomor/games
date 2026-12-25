import{a}from"./index-JM-WAm48.js";const o=a`
from{
  opacity:0;
}
to{
opacity:0.7;
}
`,r=a`
from{
  transform:rotate(-10deg) translateX(-110px);
  opacity:0;
}
to{
opacity:1;
  transform:rotate(0) translateX(0);
}
`,s=a`
0%{
  transform: translateY(10px);
  opacity:0.2;
}
80%,100%{
opacity:1;
  transform: translateY(0);
}
`,n=a`
0%{
  transform: translateY(20px);
  opacity:0.2;
}
40%,60%{
  opacity:1;
  transform: translate3d(0,0,0);
}
70%{
  opacity:.8;
  transform: translate3d(5px,-20px,0);
}
80%{
  opacity:0.6;
  transform: translate3d(0,-30px,0);
}
90%{
  opacity:0.4;
  transform: translate3d(-5px,-40px,0);
}
100%{
  opacity:0.2;
  transform: translate3d(0,-50px,0);
}
`,i=a`
 0% {
    opacity: 0;
    transform: scale(0);
  }

  50% {
    opacity: 0.8;
    transform: scale(1.4);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`,c=a`
  from,
  20%,
  40%,
  60%,
  80%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  20% {
    transform: scale3d(1.1, 1.1, 1.1);
  }

  40% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  60% {
    opacity: 1;
    transform: scale3d(1.03, 1.03, 1.03);
  }

  80% {
    transform: scale3d(0.97, 0.97, 0.97);
  }

  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }

`,e=a`
 from {
    opacity: .2;
    transform: scale3d(0.4, 0.4, 0.4);
  }
  50% {
    opacity: 1;
  }
`,m=a`
  0% { opacity:0;transform: scale(0.2) rotate(0); }
  50% { opacity:0.6;transform: scale(2) rotate(30deg); }
  100% { opacity:1;transform: scale(0.5) rotate(-30deg); }
`,f=a`
 from {
    transform: translate3d(0, -100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }

`,p=a`
 from{
  transform:translateX(100%)
}
to{
  transform:translateX(0)
}
`,l=a`
 from{
   opacity:0;
  transform:translateY(20px)
}
to{
   opacity:1;
  transform:translateY(0)
}
`;export{f as A,o as a,r as b,e as c,m as d,l as e,s as f,i as g,c as h,n as i,p as j};
