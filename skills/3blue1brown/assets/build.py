#!/usr/bin/env python3
"""page:  build.py page  body.html figures.js out.html "Title" [lang]   -> one offline HTML file + contact sheets of every step
   video: build.py video scenes.js out.mp4 [music.wav]                  -> 1080p30 mp4
   still: build.py still scenes.js 0:4.5 1:7 ...                        -> frames of scene:second, to check before a video render"""
import sys,os,base64,subprocess,shutil,tempfile
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); rd=lambda p:open(p,encoding='utf-8').read(); A=lambda n:os.path.join(H,n)
FONT=''.join(f"@font-face{{font-family:{k};src:url(data:font/woff;base64,{base64.b64encode(open(A('fonts/'+n+'.woff'),'rb').read()).decode()})}}" for k,n in(('R','regular'),('I','italic'),('B','bold')))
def chrome(p):
    exe=next((x for x in map(shutil.which,('google-chrome','chromium','chromium-browser')) if x),None)
    return p.chromium.launch(**({'executable_path':exe} if exe else {}))
def watch(q,E): q.on('pageerror',lambda e:E.append(str(e))); q.on('console',lambda m:m.type=='error' and E.append(m.text))
SHEET="""()=>{const o=document.createElement('div');const wide=innerWidth>640;o.style.cssText='display:grid;gap:14px;background:#333;grid-template-columns:repeat('+(wide?3:5)+',1fr)';const bad=[];
document.querySelectorAll('figure[data-f]').forEach(f=>{const n=FIG[f.dataset.f].steps.length;for(let i=0;i<n;i++){const d=document.createElement('div'),im=new Image(),p=document.createElement('p'),t=f.querySelector('.tx');im.src=f.querySelector('canvas').toDataURL();im.style.width='100%';
p.innerHTML=f.dataset.f+' '+(i+1)+': '+t.innerHTML;p.style.cssText='font-size:17px;margin:4px';d.append(im,p);o.append(d);if(n>1&&t.scrollHeight>parseFloat(getComputedStyle(t).minHeight)+3)bad.push(f.dataset.f+' step '+(i+1));f.querySelector('.nx').click()}});
window._o=o;return{overflow:document.documentElement.scrollWidth-innerWidth,textTooLong:bad}}"""
def page(body,figs,out,title,lang='en'):
    html=f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{FONT}{rd(A("page.css"))}</style></head><body>{rd(body)}<script>{rd(A("engine.js"))}\n{rd(figs)}\n{rd(A("stepper.js"))}</script></body></html>'
    open(out,'w',encoding='utf-8').write(html); base=os.path.splitext(out)[0]
    with sync_playwright() as p:
        b=chrome(p)
        for n,w in(('desktop',1100),('phone',390)):
            E=[]; q=b.new_page(viewport={'width':w,'height':900}); watch(q,E); q.goto('file://'+os.path.abspath(out)); q.wait_for_timeout(500)
            q.screenshot(path=f'{base}_{n}.png',full_page=True); r=q.evaluate(SHEET)
            q.evaluate("document.body.innerHTML='';document.body.style.cssText='max-width:none;padding:0;margin:0';document.body.append(_o)")
            q.set_viewport_size({'width':1500 if w>640 else 1800,'height':900}); q.wait_for_timeout(400); q.screenshot(path=f'{base}_{n}_steps.png',full_page=True); print(n,r,'errors:',E)
def film(p,scenes):
    q=chrome(p).new_page(); E=[]; watch(q,E)
    q.set_content(f'<style>{FONT}</style><canvas id=cv width=1920 height=1080></canvas><script>{rd(A("engine.js"))}\n{rd(scenes)}\nwindow.shot=(i,t)=>{{setT(cv,0,0,1);SCENES[i].f(t);return cv.toDataURL("image/jpeg",.92).slice(23)}}</script>')
    q.evaluate("Promise.all(['R','I','B'].map(f=>document.fonts.load('40px '+f,'a')))")
    if E: sys.exit('page error: '+'; '.join(E))
    return q
def still(scenes,*at):
    with sync_playwright() as p:
        q=film(p,scenes)
        for a in at: i,t=a.split(':'); n=f'still_{i}_{t}.jpg'; open(n,'wb').write(base64.b64decode(q.evaluate(f'shot({i},{t})'))); print(n)
def video(scenes,out,music=None):
    tmp=tempfile.mkdtemp(); parts=[]
    with sync_playwright() as p:
        q=film(p,scenes)
        for i,d in enumerate(q.evaluate('SCENES.map(s=>s.d)')):
            f=f'{tmp}/{i}.mp4'; parts.append(f)
            x=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','veryfast','-color_range','tv',f],stdin=subprocess.PIPE)
            for n in range(round(d*30)): x.stdin.write(base64.b64decode(q.evaluate(f'shot({i},{n/30})')))
            x.stdin.close()
            if x.wait(): sys.exit(f'ffmpeg failed on scene {i}')
            print('scene',i,'done',flush=True)
    open(tmp+'/l','w').write(''.join(f"file '{f}'\n" for f in parts))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',tmp+'/l']+(['-i',music,'-map','0:v','-map','1:a','-c:a','aac','-b:a','192k','-shortest'] if music else [])+['-c:v','copy','-movflags','+faststart',out],check=True)
    shutil.rmtree(tmp); print(out)
if __name__=='__main__':
    if len(sys.argv)<3 or sys.argv[1] not in('page','video','still'): sys.exit(__doc__)
    globals()[sys.argv[1]](*sys.argv[2:])
