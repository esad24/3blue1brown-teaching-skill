// Drawing helpers + click-through runtime. Do not edit per topic: write figures.js instead. API: see SKILL.md.
let g;const FIG={},SCENES=[];
const C={bg:'#0c0c0f',w:'#f2f2ee',b:'#58C4DD',y:'#F7D44A',g:'#83C167',t:'#5CD0B3',r:'#FC6255',d:'#8b8b93',k:'#3b3b44',o:'#FF9F5A'};
const cl=x=>x<0?0:x>1?1:x, sm=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)}, S=(t,a,d=1)=>sm((t-a)/d);
const win=(t,a,b,f=.5)=>Math.min(S(t,a,f),1-S(t,b-f,f)), lerp=(a,b,p)=>a+(b-a)*p, L2=(p,q,u)=>[lerp(p[0],q[0],u),lerp(p[1],q[1],u)];
const A=(a,f)=>{if(a<=0.001)return;g.save();g.globalAlpha*=a;f();g.restore()};
function T(s,x,y,z=44,col=C.w,al='center',f='R'){g.font=z+'px '+f;g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=col;g.fillText(s,x,y+z*.32)}
// Manim-like "Write": trace each glyph's outline, then fill it
function W(s,x,y,z,p,col=C.w,al='center',f='R'){ if(p<=0)return; if(p>=1)return T(s,x,y,z,col,al,f);
 g.save();g.font=z+'px '+f;g.textAlign='left';g.textBaseline='alphabetic';const w=g.measureText(s).width;let x0=al=='center'?x-w/2:al=='right'?x-w:x;
 const n=s.length,lag=.55;g.strokeStyle=g.fillStyle=col;g.lineWidth=Math.max(1.4,z/40);const ga=g.globalAlpha;
 for(let i=0;i<n;i++){const q=cl((p-lag*i/n)/(1-lag));if(q<=0)continue;const cx=x0+g.measureText(s.slice(0,i)).width,yy=y+z*.32;
  g.globalAlpha=ga*(1-cl((q-.75)/.25));g.setLineDash([z*4*cl(q/.7),z*9]);g.strokeText(s[i],cx,yy);
  g.globalAlpha=ga*sm((q-.45)/.55);g.fillText(s[i],cx,yy)} g.restore()}
function rich(s,x,y,z,al='center'){const seg=[];s.replace(/\{(\w)\|([^}]*)\}|([^{]+)/g,(m,k,a,b)=>seg.push(k?[a,C[k]]:[b,C.w]));g.font=z+'px R';
 let w=seg.map(q=>g.measureText(q[0]).width),tot=w.reduce((a,b)=>a+b,0),x0=al=='center'?x-tot/2:x;seg.forEach((q,i)=>{T(q[0],x0,y,z,q[1],'left');x0+=w[i]})}
const cap=(t,a,b,s)=>A(win(t,a,b,.45),()=>rich(s,960,985,50));
function poly(pts,p,col,lw=4){if(p<=0)return;let L=[],tot=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(l);tot+=l}
 let r=tot*p;g.beginPath();g.moveTo(...pts[0]);let e=pts[0],an=0;for(let i=0;i<L.length&&r>0;i++){const u=Math.min(1,r/L[i]);e=L2(pts[i],pts[i+1],u);an=Math.atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0]);g.lineTo(...e);r-=L[i]}
 g.strokeStyle=col;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke();return[e,an]}
function head(e,an,s,col){g.fillStyle=col;g.beginPath();g.moveTo(e[0]+Math.cos(an)*s*.3,e[1]+Math.sin(an)*s*.3);for(const d of[2.6,-2.6])g.lineTo(e[0]+Math.cos(an+d)*s,e[1]+Math.sin(an+d)*s);g.fill()}
function arrow(pts,p,col=C.d,lw=4){const r=poly(pts,p,col,lw);if(r)head(r[0],r[1],20*Math.min(1,p*3),col)}
function at(pts,p){let L=[],tot=0;for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(l);tot+=l}let r=tot*cl(p);for(let i=0;i<L.length;i++){if(r<=L[i])return L2(pts[i],pts[i+1],r/L[i]);r-=L[i]}return pts[pts.length-1]}
function dot(p,r,col,glow=1){if(glow){const q=g.createRadialGradient(...p,0,...p,r*3.6);q.addColorStop(0,col+'88');q.addColorStop(1,col+'00');g.fillStyle=q;g.beginPath();g.arc(...p,r*3.6,0,7);g.fill()}g.fillStyle=col;g.beginPath();g.arc(...p,r,0,7);g.fill()}
function box(x,y,w,h,s,p,col,z=40,hot=0){if(p<=0)return;const per=2*(w+h);g.save();g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,14);g.fillStyle=C.bg;g.globalAlpha*=cl(p*2);g.fill();g.globalAlpha*=.16+.4*hot;g.fillStyle=col;if(p>.5)g.fill();g.restore();
 g.save();g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,14);g.setLineDash([per*p,per*2]);g.strokeStyle=col;g.lineWidth=4;g.stroke();g.restore();W(s,x,y,z,cl(p*1.3-.3))}
function circ(x,y,r,s,p,col,z=48,hot=0){if(p<=0)return;g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.globalAlpha*=cl(p*2);g.fill();g.globalAlpha*=(.16+.4*hot)*p;g.fillStyle=col;g.fill();g.restore();
 g.beginPath();g.arc(x,y,r,-1.57,-1.57+6.2832*p);g.strokeStyle=col;g.lineWidth=4.5;g.stroke();if(s)W(s,x,y,z,cl(p*1.3-.3))}
const arc=(x,y,r,a,b,n=40)=>Array.from({length:n+1},(_,i)=>{const q=a+(b-a)*i/n;return[x+r*Math.cos(q),y+r*Math.sin(q)]});
const bez=(a,b,n=30)=>Array.from({length:n+1},(_,i)=>{const u=i/n,m=(a[0]+b[0])/2,v=1-u;return[v*v*v*a[0]+3*v*v*u*m+3*v*u*u*m+u*u*u*b[0],v*v*v*a[1]+3*v*v*u*a[1]+3*v*u*u*b[1]+u*u*u*b[1]]});

function F(parts,x,y,z){const m=parts.map(p=>{g.font=(p[2]?z*.6:z)+'px R';return g.measureText(p[0]).width+(p[2]?z*.12:0)});let q=x-m.reduce((a,b)=>a+b,0)/2;parts.forEach((p,i)=>{T(p[0],q+(p[2]?z*.05:0),p[2]?y-z*.38:y,p[2]?z*.6:z,p[1],'left');q+=m[i]})}

const setT=(cv,x,y,s)=>{g=cv.getContext('2d',{alpha:false});g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.setLineDash([]);g.fillStyle=C.bg;g.fillRect(0,0,cv.width,cv.height);g.setTransform(s,0,0,s,-x*s,-y*s)};
const vb=(a,b)=>Array.from({length:31},(_,i)=>{const u=i/30,v=1-u,m=(a[1]+b[1])/2;return[v*v*v*a[0]+3*v*v*u*a[0]+3*v*u*u*b[0]+u*u*u*b[0],v*v*v*a[1]+3*v*v*u*m+3*v*u*u*m+u*u*u*b[1]]});
// plain axes: X(v), Y(v) map values to pixels inside the box x,y,w,h
function axes(x,y,w,h,xm,ym){arrow([[x,y+h],[x+w+30,y+h]],1,C.w,3);arrow([[x,y+h],[x,y-30]],1,C.w,3);return{X:v=>x+v/xm*w,Y:v=>y+h-v/ym*h}}
function curve(ax,f,a,b,p,col){poly(Array.from({length:121},(_,i)=>{const v=a+(b-a)*i/120;return[ax.X(v),ax.Y(f(v))]}),p,col,6)}
