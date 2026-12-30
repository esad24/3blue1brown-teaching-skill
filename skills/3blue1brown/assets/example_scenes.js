// Video: each scene is {d: seconds, f(t)} on a 1920x1080 canvas. S(t,start,duration) eases 0 to 1.
SCENES.push({d:6,f(t){A(1-S(t,5.4,.6),()=>{
 box(480,460,300,130,'App',S(t,.3,.9),C.d,48);box(960,460,300,130,'Cache',S(t,.8,.9),C.t,48);box(1440,460,300,130,'Database',S(t,1.3,.9),C.r,48);
 const L=[[636,460],[796,460]];arrow(L,S(t,1.8,.6));if(t>3&&t<4)dot(at(L,S(t,3,1)),13,C.y);
 cap(t,.6,5.4,'The {t|cache} sits between the app and the {r|database}.')})}});
