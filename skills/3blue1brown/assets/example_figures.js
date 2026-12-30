// k = step index from 0, m = true on phones. size returns [x,y,width,height] of the drawing area.
FIG.hit={size:m=>m?[0,0,900,1000]:[0,0,1500,300],
 draw(k,m){
  const P=m?[[450,80],[450,500],[450,920]]:[[180,150],[750,150],[1320,150]],w=m?380:340,h=130;
  const between=(a,b)=>m?[[P[a][0],P[a][1]+h/2+6],[P[b][0],P[b][1]-h/2-14]]:[[P[a][0]+w/2+6,150],[P[b][0]-w/2-14,150]];
  arrow(between(0,1),1,k>0?(k==4?C.t:C.y):C.d,k>0?8:4);
  arrow(between(1,2),1,k==2||k==3?C.r:C.d,k==2||k==3?8:4);
  box(...P[0],w,h,'App',1,C.d,48);
  box(...P[1],w,h,k>2?'Cache: copy':'Cache: empty',1,C.t,48,k==1||k>2?.6:0);
  box(...P[2],w,h,'Database',1,C.r,48,k==2?.6:0)},
 steps:['An app needs data from a {r|database} that is far away. A {t|cache} sits in between, still empty.','The app asks. The cache has nothing yet: a miss.','So the request goes all the way to the {r|database}.','On the way back, the cache {t|keeps a copy}.','The same request again. The {t|cache} answers, and the database never hears about it.']};
FIG.gain={size:()=>[0,0,1100,640],
 draw(k){const ax=axes(150,70,860,470,100,100),f=v=>2*v/100+100*(1-v/100);
  T('average wait (ms)',175,45,36,C.d,'left','I');T('requests served by the cache (%)',1010,610,36,C.d,'right','I');
  T('100',130,ax.Y(100),34,C.w,'right');T('0',130,ax.Y(0),34,C.w,'right');
  if(k>0)curve(ax,f,0,100,1,C.t);
  if(k>1){dot([ax.X(90),ax.Y(f(90))],13,C.y);T(f(90).toFixed(1)+' ms',ax.X(90)+6,ax.Y(f(90))-58,46,C.y,'left')}},
 steps:['With no cache hits, every request waits 100 ms.','Each request the {t|cache} answers pulls the average down.','At 90% hits: 0.9 × 2 + 0.1 × 100 = {y|11.8 ms}.']};
