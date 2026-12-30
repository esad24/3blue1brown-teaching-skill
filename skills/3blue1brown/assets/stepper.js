const html=s=>s.replace(/\{(\w)\|([^}]*)\}/g,'<span class="$1">$2</span>').replace(/\^(\d+)/g,'<sup>$1</sup>');
let active=null;const LB=typeof LABELS!='undefined'?LABELS:['Back','Next','Start over'];
function paint(F){const cv=F.cv,m=innerWidth<=640,[x,y,w,h]=F.def.size(m),cw=cv.parentNode.clientWidth,s=Math.min(2.5,cw*Math.max(2,devicePixelRatio||1)/w);
 cv.width=Math.round(w*s);cv.height=Math.round(h*s);cv.style.aspectRatio=w+'/'+h;setT(cv,x,y,s);F.def.draw(F.k,m)}
function show(F){paint(F);const n=F.def.steps.length,l=F.k==n-1;F.tx.innerHTML=html(F.def.steps[F.k]);F.no.textContent=F.k+1+' / '+n;F.bk.disabled=F.k==0;F.nx.textContent=l?LB[2]:LB[1];F.bar.style.width=(F.k+1)/n*100+'%'}
const go=(F,d)=>{const n=F.def.steps.length;if(n<2)return;F.k=d>0?(F.k+1)%n:Math.max(0,F.k-1);active=F;show(F)};
const all=[...document.querySelectorAll('figure[data-f]')].map(el=>{const def=FIG[el.dataset.f];
 el.innerHTML='<canvas role="img" aria-label="'+el.dataset.alt+'"></canvas><div class="bar"><i></i></div><p class="tx" aria-live="polite"></p><div class="ct"><button>'+LB[0]+'</button><span></span><button class="nx">'+LB[1]+'</button></div>';
 const q=s=>el.querySelector(s),F={el,def,k:0,cv:q('canvas'),tx:q('.tx'),bar:q('.bar i'),bk:q('button'),nx:q('.nx'),no:q('.ct span')};
 if(def.steps.length<2)el.classList.add('one');F.bk.onclick=()=>go(F,-1);F.nx.onclick=()=>go(F,1);F.cv.onclick=()=>go(F,1);return F});
Promise.all(['R','I'].map(f=>document.fonts.load('40px '+f,'a'))).then(()=>all.forEach(show));
let lw=0;addEventListener('resize',()=>{if(innerWidth!=lw){lw=innerWidth;all.forEach(paint)}});
addEventListener('keydown',e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(!d||e.metaKey||e.altKey||e.ctrlKey)return;
 const mid=innerHeight/2,vis=f=>{const r=f.el.getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-60};
 const F=active&&vis(active)?active:all.filter(vis).sort((a,b)=>{const c=f=>{const r=f.el.getBoundingClientRect();return Math.abs((r.top+r.bottom)/2-mid)};return c(a)-c(b)})[0];if(F){go(F,d);e.preventDefault()}});
