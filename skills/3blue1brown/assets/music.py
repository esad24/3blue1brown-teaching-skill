"""music.py SECONDS out.wav  -> soft generated background music"""
import sys, wave, numpy as np
sr=44100; D=float(sys.argv[1]); n=int(D*sr); L=np.zeros(n);R=np.zeros(n); rng=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12)
def add(t,x,pan,g):
    i=int(t*sr); x=x[:max(0,n-i)]; L[i:i+len(x)]+=x*g*np.cos(pan*np.pi/2); R[i:i+len(x)]+=x*g*np.sin(pan*np.pi/2)
def pad(m,d):
    t=np.arange(int(d*sr))/sr; e=np.clip(t/2.5,0,1)*np.clip((d-t)/2.5,0,1); e=np.sin(e*np.pi/2)**2
    return e*sum(np.sin(2*np.pi*f(m)*k*(1+c)*t+p)*a for k,a in((1,1),(2,.25),(3,.08)) for c,p in((-.0012,0),(.0013,1.7)))
def pl(m):
    t=np.arange(int(3*sr))/sr; return np.clip(t/.006,0,1)*sum(np.sin(2*np.pi*f(m)*k*t)*a*np.exp(-t*(1.6+k*.9)) for k,a in((1,1),(2,.35),(3,.12),(4,.05)))
ch=[(45,[57,60,64,67]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,69])]
bar=6.2; k=0;t=0
while t<D-3:
    b,c=ch[k%4]; d=min(bar+2.5,D-t)
    add(t,pad(b,d),.5,.10)
    for j,m in enumerate(c): add(t,pad(m,d),.25+.17*j,.035)
    if k and t<D-12:
        seq=[c[i%4]+12 for i in (0,2,1,3,2,1)]
        for j,m in enumerate(seq):
            if rng.random()<.8: add(t+j*bar/6+rng.normal(0,.008),pl(m),rng.uniform(.25,.75),.05*rng.uniform(.6,1))
    t+=bar;k+=1
for dl,g in((.31,.3),(.47,.2),(.73,.12)):
    q=int(dl*sr); L[q:]+=g*R[:-q].copy(); R[q:]+=g*L[:-q].copy()
x=np.stack([L,R],1); tt=np.arange(n)/sr; x*=(np.clip(tt/1.5,0,1)*np.clip((D-tt)/3,0,1))[:,None]; x*=.45/abs(x).max()
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
