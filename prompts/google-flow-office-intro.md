# فكرة الفيديو: مكتب ← الشعار ← الدخول إلى شاشة الكمبيوتر

المكتب العصري يظهر أولًا وعلى جداره شعار «محور التمكين الإداري»، ثم تتقدم الكاميرا إلى شاشة الكمبيوتر حتى تملأ الشاشة الإطار كاملًا، ومن داخل الشاشة يبدأ الموقع الحقيقي (HTML).

قاعدتان أساسيتان:
- Veo لا يكتب العربية بشكل صحيح، لذلك يُوضع الشعار الحقيقي في صورة البداية (Nano Banana)، لا في برمبت الفيديو.
- الشاشة في نهاية الفيديو تكون فارغة بلون كحلي، ومحتوى الموقع الحقيقي يظهر فوقها بالكود. لا نطلب من Veo رسم واجهة الموقع لأنه سيكتب نصوصًا مشوّهة.

الإعدادات: Veo 3 Quality · 16:9 · 1080p · 8 ثوانٍ · Frames to Video

## 1) صورة البداية (Nano Banana) مع رفع ملف الشعار
```
Use the uploaded logo exactly as it is, without changing its shape, letters or colors.
A modern, premium executive office interior, wide eye-level shot, 16:9.
Back wall: dark walnut wood slat panels with a smooth matte navy (#0B1F3A) center panel; the uploaded logo is mounted on this panel as brushed gold 3D metal letters with a soft warm backlight glow, perfectly centered and level.
In front of the wall: a sleek dark marble executive desk with thin gold edges; on the desk a single large modern thin-bezel monitor facing the camera, its screen glowing softly with a plain deep navy color, a minimal keyboard, a small plant and a leather notebook.
A black leather executive chair, warm walnut floor, floor-to-ceiling window on the right with soft late-afternoon daylight, warm gold accent lighting, clean and uncluttered.
Photoreal architectural photography, high detail, soft shadows, calm and trustworthy mood. No people, no other text.
```

## 2) صورة النهاية
```
Extreme close-up straight-on view of the same modern thin-bezel monitor: the glowing screen fills the entire 16:9 frame edge to edge, perfectly flat and aligned with the frame, showing only a smooth plain deep navy (#0B1F3A) gradient with a very soft warm gold glow in the center. No interface, no text, no icons, no reflections.
```

## 3) برمبت الفيديو (Frames to Video: البداية والنهاية)
```
One continuous cinematic 8-second shot, no cuts, photoreal premium architectural style, same office, lighting and colors as the start frame (deep navy, warm brushed gold, walnut wood, dark marble).
0–2s: Establishing wide shot of the modern executive office. The gold logo on the back wall glows softly with a gentle light sweep across its metal surface. Dust motes float in the warm window light.
2–5s: The camera glides forward smoothly on a steady dolly, slightly descending, toward the desk, keeping the logo visible above the monitor.
5–8s: The camera continues forward into the monitor screen; the screen grows until its glowing navy surface fills the entire frame edge to edge, perfectly straight and centered, ending on a calm plain navy screen.
Camera motion: constant speed, perfectly smooth, no shake, no rotation, no speed ramps.
Do not change, redraw or animate the letters of the logo. No people, no new text, no interface on the screen, no flicker.
```

Negative: `people, hands, new text, distorted logo, changing letters, UI, icons, flicker, camera shake, cuts, fisheye, warped furniture, cluttered desk, low resolution`

## الموقع
| نسبة التمرير | الفيديو | ما يحدث في الموقع |
|---|---|---|
| 0–10% | المكتب والشعار | الواجهة الأولى بدون نص (الشعار في الفيديو يكفي) + تلميح «مرر للأسفل» |
| 10–60% | تقدم الكاميرا للشاشة | عبارة قصيرة تظهر وتختفي |
| 60–70% | الشاشة تملأ الإطار | انتقال إلى الموقع |
| 70–100% | الشاشة الكحلية ثابتة | أقسام الموقع (من نحن، الخدمات، الإنجازات، تواصل) تظهر داخل الشاشة |

---

## تصحيح النسخة الأولى (قفزة الشاشة)
المشكلة: في الثانية 3–4 تقريبًا تتلاشى الشاشة الأصلية التي على يمين المكتب، وتظهر شاشة جديدة في المنتصف أمام اسم المكتب. سبب ذلك أن صورة النهاية لم تطابق صورة البداية، فعالج Veo الفرق بمزج (Morph).

الحل: صورة النهاية تُصنع من صورة البداية نفسها، أو يُولَّد الفيديو بصورة البداية فقط.

### صورة النهاية الجديدة (Nano Banana) — ارفع صورة البداية معها
```
Using the uploaded image as the exact reference, keep the same office, the same desk and the same monitor in the same position on the right side of the desk.
Show an extreme close-up, straight-on view of THAT monitor only: its glowing screen fills the entire 16:9 frame edge to edge, perfectly aligned, showing a smooth plain deep navy (#0B1F3A) gradient with a soft warm gold glow in the center.
Do not add a new monitor, do not move it, no text, no interface, no reflections.
```

### برمبت الفيديو المعدّل
```
One single continuous camera move, no cuts, no dissolves, no morphing. The office, the logo, the desk and the monitor stay exactly the same objects throughout; nothing appears, disappears or changes position.
0–2s: Wide shot of the executive office; the gold logo on the navy wall glows softly with a gentle light sweep.
2–6s: The camera dollies forward smoothly and gradually curves to the right, travelling over the marble desk directly toward the existing computer monitor on the right side of the desk. The logo slides naturally out of frame at the top-left as the camera gets closer.
6–8s: The camera pushes straight into the same monitor until its glowing navy screen fills the entire frame edge to edge, perfectly centered and level.
Constant smooth speed, physically real camera path, steady, no shake, no rotation, no speed ramps.
Keep the logo letters unchanged. No people, no new text, no interface on the screen, no flicker.
```
Negative: `cross-dissolve, morphing, fading objects, transparent objects, duplicate monitor, new monitor, objects changing position, cuts, jump, distorted logo, changing letters, people, UI, flicker, camera shake`
