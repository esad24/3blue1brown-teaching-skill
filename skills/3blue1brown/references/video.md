# Video

An mp4 at 1920x1080, 30 frames a second, 1 to 3 minutes. There is no voiceover unless a speech tool exists, so captions carry the explanation. Tell the person that, and offer a spoken script.

1. Plan 5 to 8 scenes: hook with the question, the concrete case, the simple idea failing, the new idea, the zoomed-out view, numbers if they matter, closing line.
2. Read `assets/example_scenes.js`, then write `scenes.js`.
3. Check two or three busy moments of every scene: `python3 <skill>/assets/build.py still scenes.js 0:4.5 1:7` (scene:second, scenes count from 0). Look at the frames and fix them before rendering.
4. Optional soft music: `python3 <skill>/assets/music.py SECONDS music.wav`, with the total of all scene lengths. Say that it is generated.
5. Render once: `python3 <skill>/assets/build.py video scenes.js Topic.mp4 music.wav`. Run long videos in the background.
6. Look at a contact sheet of the result, then send the mp4.

## Scenes
```js
SCENES.push({d:12, f(t){ A(1-S(t,11.4,.6),()=>{ /* draw everything for second t */ }) }});
```
- `f` must paint the whole frame for any `t`. Nothing carries over from the frame before.
- `S(t,start,duration)` eases from 0 to 1. Pass it as the progress value to draw things in, or use it with `lerp(a,b,p)` to move them.
- `W(text,x,y,size,p,color)` writes text stroke by stroke. Use it for titles and formulas.
- `cap(t,from,to,'text with a {y|word}')` is the caption at y=985. Keep pictures above y=900.
- Give a caption 3.5 seconds or more, and longer if it has over 10 words. Show one at a time.
- Let the picture move first and the caption settle with it. Then hold still for a second or two before the next change.
- Fade each scene out in its last 0.6 seconds.
