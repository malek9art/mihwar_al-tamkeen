# فيديو الافتتاحية بالشعار الحقيقي (كحلي + فيروزي)

نفس حركة الكاميرا الحالية (المكتب ← الشعار ← شاشة الكمبيوتر)، مع استبدال الشعار الذهبي بالشعار الحقيقي بألوانه.
بما أن الشعار كحلي، يُغيَّر لوح الجدار خلفه إلى لون فاتح حتى يظهر بوضوح.

الملفات المساعدة في `prompts/frames/`:
- `current-start-frame.png` — الإطار الأول من الفيديو الحالي
- `logo-transparent.png` — الشعار بخلفية شفافة

## 1) صورة البداية (Nano Banana) — ارفع الصورتين معًا
```
Edit the first uploaded image (the office). Keep everything exactly the same: camera angle, framing, lighting, walnut wood slat walls, windows, marble desk, chair, plant and the computer monitor on the right side of the desk.
Change only the center wall panel behind the desk: make it a smooth matte warm-white (#F4F8FA) panel with a soft even wash light from above.
Replace the gold logo on that panel with the second uploaded image (the logo) exactly as it is: same shape, same letters, same navy blue (#04477A, #032A51) and teal (#02B5AD, #2CD6CA) colors, same proportions. Mount it as slightly raised 3D acrylic letters with a subtle soft shadow on the panel, perfectly centered and level, about the same size as the previous logo.
Do not change, redraw or recolor the letters of the logo. No other text. Photoreal architectural photography.
```

## 2) صورة النهاية (Nano Banana) — ارفع صورة البداية الجديدة
```
Using the uploaded image as the exact reference, keep the same office, desk and the same monitor in the same position on the right side of the desk.
Show an extreme close-up, straight-on view of THAT monitor only: its glowing screen fills the entire 16:9 frame edge to edge, perfectly aligned, showing a smooth plain deep navy (#021A36) gradient with a very soft teal (#02B5AD) glow in the center.
Do not add a new monitor, do not move it, no text, no interface, no reflections.
```

## 3) الفيديو (Frames to Video: البداية والنهاية)
```
One single continuous camera move, no cuts, no dissolves, no morphing. The office, the logo, the desk and the monitor stay exactly the same objects throughout; nothing appears, disappears or changes position.
0–2s: Wide shot of the executive office; a soft light sweep passes gently across the navy and teal logo on the white wall panel.
2–6s: The camera dollies forward smoothly and gradually curves to the right, travelling over the marble desk directly toward the existing computer monitor on the right side of the desk. The logo slides naturally out of frame at the top-left as the camera gets closer.
6–8s: The camera pushes straight into the same monitor until its glowing deep navy screen fills the entire frame edge to edge, perfectly centered and level.
Constant smooth speed, physically real camera path, steady, no shake, no rotation, no speed ramps.
Keep the logo shape, letters and colors unchanged. No people, no new text, no interface on the screen, no flicker.
```

Negative:
```
cross-dissolve, morphing, fading objects, transparent objects, duplicate monitor, new monitor, objects changing position, cuts, jump, distorted logo, changing letters, recolored logo, gold logo, people, UI, flicker, camera shake
```

## المراجعة قبل الاعتماد
- الشعار: نفس الحروف والألوان من أول إطار لآخر إطار.
- الكاميرا تصل إلى نفس الشاشة التي على يمين المكتب، بدون مزج أو شاشة جديدة.
- الإطار الأخير شاشة كحلية تملأ الكادر.
