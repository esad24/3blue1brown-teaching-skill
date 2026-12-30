---
name: 3blue1brown
description: Explains any topic in the 3Blue1Brown teaching and visual style, as a video or as a click-through document. Use for "3blue1brown", "3b1b", or a visual step-by-step explainer, video or learning sheet.
---

# 3Blue1Brown-style explainer

Teach one idea with pictures that build up step by step on a dark canvas. The topic can be anything: software, history, biology, money, language, a process at work. Use math only where the topic itself has a quantity worth seeing.

## Choose the format first

| The person asks for | Make | Then read |
|---|---|---|
| a video, animation, clip, mp4 | Video | `references/video.md` |
| a document, page, HTML, learning sheet, handout, something interactive or to click through | Document | `references/document.md` |
| both, or "turn the video into a document" (or the reverse) | Both from one script: same case, colors and drawings | both files |
| only "explain X in 3b1b style" | Ask one short question: video or document? If nobody can answer, make the document. | the matching file |

Read only the file for the format you are making. Write in the person's language. Send the finished file, and publish it only if they ask.

## Teach like this
1. **Open with a question the reader can feel**, not a definition. "Who decides the next step?" beats "Agents are systems that..."
2. **Start from one concrete case** and follow it all the way through: one email, one cell, one coin. Generalise only after the reader has seen it work.
3. **Let the simple idea fail first.** Show the obvious approach, show where it breaks, then bring in the new idea as the fix. The reader should feel they could have invented it.
4. **Name things late.** Show the picture, then give it its term.
5. **One new thing per step.** One change in the picture and one sentence about that change. If the sentence needs "and also", make two steps.
6. **Keep the same objects on screen.** Let them light up, move or grow instead of starting a new picture. Fade what no longer matters.
7. **Change the point of view once.** After following one case, zoom out to all possible cases on one map (a grid of routes, a line of all values, a crowd). This is often the moment it clicks.
8. **Show numbers after the picture.** If a formula earns its place, color each part like the thing it stands for, and work it through with real values.
9. **Be honest about simplifications.** Label example values and toy models, and say what differs in reality.
10. **End by answering the opening question** in one or two short lines that use the vocabulary the reader now has.

Avoid: lists of facts, "in this section we will", praise for the topic, decoration that carries no meaning, and any figure the text could replace.

## Look
- Near-black background, Latin Modern lettering, thin outlines with a faint fill, soft glow only on the thing that moves or matters now.
- A color means one thing for the whole piece, in pictures and in words. Decide the mapping first. Keep it to 2 or 3 main colors plus grey.
- Codes: `y` yellow (focus, the current thing), `b` blue, `t` teal, `g` green (result, success), `r` red (failure, cost), `o` orange, `d` grey (background parts), `w` white. Never rely on color alone: also use position, thickness or a label.
- Lots of empty space. About 7 objects at most in one picture, unless it is a deliberate pattern such as a grid.
- Draw original shapes. Do not use the 3Blue1Brown logo, name or pi characters in the piece, and do not suggest it was made by that channel.

## Plan, for either format
1. Check facts you are unsure of.
2. Write down: the question, the concrete case, how the simple idea fails, the color mapping, the closing line.
3. Write the explanation as single sentences in order, one per change in the picture. Read only those: they must already teach the idea. In a document they become steps, in a video they become captions.
4. Follow the format's file. Work in the working directory and leave `assets/` unchanged.

## Drawing helpers
Both formats draw with `assets/engine.js`. `<skill>` in the commands is this skill's folder.

| Helper | Draws |
|---|---|
| `T(text,x,y,size,color,align,font)` | text; font `R`, `I` italic, `B` bold |
| `box(x,y,w,h,label,1,color,size,hot)` | rounded box, centered at x,y; `hot` 0 to 1 lights it up |
| `circ(x,y,r,label,1,color,size,hot)` | circle |
| `arrow(points,1,color,width)` / `poly(...)` | path with or without a head |
| `bez(a,b)` / `vb(a,b)` | curved points, horizontal or vertical flow |
| `arc(x,y,r,from,to)` | points on a circle, for loops |
| `dot([x,y],r,color,glow)` / `at(points,p)` | glowing dot / point at fraction p along a path |
| `axes(x,y,w,h,xmax,ymax)` | returns `{X,Y}`; use with `curve(ax,f,from,to,1,color)` |
| `F([[text,color],[text,color,1]],x,y,size)` | formula; a third value of 1 makes a superscript |
| `A(alpha,()=>{...})` | draws the contents faded |

The `1` is progress: 1 is fully drawn, and a video passes an eased value to draw things in. Draw arrows before boxes, and end them at box edges. Compute every number shown from the real function instead of typing it.

The build needs Python with Playwright and Chrome, and ffmpeg for video. If something is missing, say which. A document can still be joined by hand in the order `assets/build.py` uses: then say it was not checked visually. A video cannot, so offer the document instead.
