# برمبت فيديو Google Flow — موقع «محور التمكين الإداري» (Scroll Motion)

## الفكرة
فيديو واحد متصل بلا قطع، الكاميرا تتحرك فيه للأمام بسرعة ثابتة، ويتحكم التمرير (Scroll) في تقديمه وإرجاعه.
الرمز البصري: «محور» ذهبي مضيء تُبنى حوله المنظومة الإدارية خطوة بخطوة.
كل مشهد = قسم في الموقع، والنصوص تُضاف في الموقع لا داخل الفيديو.

- الألوان: كحلي عميق `#0B1F3A`، ذهبي `#C9A45C`، عاجي `#F5F1E8`
- الإعدادات: Veo 3 (Quality)، نسبة 16:9، دقة 1080p، بلا صوت، 5 مقاطع × 8 ثوانٍ تقريبًا
- طريقة الربط: Extend، أو أخذ آخر إطار من كل مقطع وجعله Start Frame للمقطع التالي

---

## البرمبت الرئيسي (Style Anchor) — يُلصق في بداية كل مشهد

```
Cinematic 3D motion design, premium corporate aesthetic, one continuous shot with no cuts.
Color palette strictly limited to deep navy blue (#0B1F3A), warm brushed gold (#C9A45C) and soft ivory (#F5F1E8).
Materials: frosted glass, polished dark marble, thin gold metal lines, soft volumetric light, subtle atmospheric haze.
Lighting: soft warm key light from the upper right, gentle rim light in gold, deep but clean shadows.
Camera: slow, smooth, constant-speed forward dolly on a single path, no shake, no zoom pulses, no sudden turns, no speed ramps.
Composition: centered subject, generous negative space on the left and right for website headlines.
Mood: calm, confident, trustworthy, modern Saudi/Gulf business elegance, minimal and architectural.
Rendering: photoreal Octane/Unreal style, high detail, sharp focus, 24fps, motion-blur minimal.
No text, no letters, no logos, no numbers, no people's faces, no UI screens with words.
```

---

## المشهد 1 — الافتتاحية (Hero)
```
[STYLE ANCHOR]
Opening scene. A vast dark navy void with faint floating dust particles catching light.
In the exact center, a single thin vertical line of glowing gold light slowly draws itself from bottom to top, becoming a luminous golden axis pillar.
Soft light ripples outward from the axis across a reflective dark marble floor.
The camera starts far away and glides slowly and steadily toward the axis.
Ending frame: the golden axis stands tall in the center, glowing, with calm empty space around it.
```

## المشهد 2 — من نحن (البناء والتنظيم)
```
[STYLE ANCHOR]
Continuing the same continuous shot from the previous frame: the glowing golden axis in a dark navy space.
Thin frosted glass panels and gold-edged geometric plates float in from the darkness and assemble around the axis in perfect order, forming clean concentric rings and layered levels like an elegant architectural structure.
Thin gold lines connect small glowing nodes, forming a balanced organizational network around the axis.
The camera continues its slow steady forward dolly and begins a very gentle orbit to the right.
Ending frame: an orderly, symmetrical structure of glass and gold surrounding the central axis.
```

## المشهد 3 — الخدمات (الدخول إلى المكتب)
```
[STYLE ANCHOR]
Continuing the same continuous shot: the camera passes smoothly through a gap between the glass panels of the structure.
It reveals a refined minimalist modern office interior: dark marble, warm walnut wood, frosted glass partitions, gold details, a long meeting table, neatly arranged documents and a closed laptop, large windows with soft warm daylight.
Four distinct calm zones glide past in sequence: a consulting meeting space, an organized archive of folders, a strategy wall with abstract gold diagrams, and a training room.
No people, no readable text. The camera keeps moving forward at the same steady speed.
Ending frame: a wide elegant corridor of glass and light leading forward.
```

## المشهد 4 — الإنجازات (النمو)
```
[STYLE ANCHOR]
Continuing the same continuous shot: the corridor opens into a dark navy space.
Slender vertical pillars of gold and ivory light rise smoothly from a reflective floor, one after another, at increasing heights, forming an abstract ascending skyline that represents growth and measurable results.
Fine gold particles drift upward. Thin luminous lines connect the tops of the pillars into a rising curve.
The camera moves forward and slowly tilts upward following the rising pillars.
Ending frame: a tall harmonious arrangement of glowing pillars against deep navy, centered.
```

## المشهد 5 — الختام (تواصل معنا)
```
[STYLE ANCHOR]
Continuing the same continuous shot: the camera slowly pulls back and rises higher.
All elements — the pillars, glass rings, gold lines and the central axis — gently converge and settle into one unified, abstract geometric emblem: a golden vertical axis at the center surrounded by balanced concentric rings and radiating lines, resting on a reflective dark marble surface.
Light becomes calm and warm, particles slow down until almost still.
Ending frame: perfectly still, centered emblem with large empty navy space around it, ideal as a final background for a contact section.
```

---

## Negative Prompt (إن توفّر الحقل، أو أضفه في نهاية كل برمبت)
```
Avoid: text, letters, Arabic or English writing, logos, watermarks, numbers, human faces, people, hands, cartoon style, neon cyberpunk colors, purple, red, green, clutter, camera shake, fast cuts, scene transitions, flashing lights, fisheye distortion, morphing artifacts, low resolution.
```

---

## نصائح للحصول على نتيجة صالحة للتمرير
1. **مقطع واحد متصل**: استخدم Scene Builder في Flow واربط المقاطع بالترتيب، ثم صدّر فيديو واحدًا.
2. **سرعة الكاميرا ثابتة**: أي تسارع مفاجئ يجعل التمرير غير متناسق. إن ظهر تسارع، أعد التوليد.
3. **ثبّت الإطارات المفتاحية**: ولّد صورة للإطار الأول والأخير لكل مشهد (Imagen / Nano Banana) بنفس الـ Style Anchor، ثم استخدم Frames to Video.
4. **اجعل البداية والنهاية هادئتين**: الإطار الأول يكون خلفية الـ Hero، والأخير خلفية قسم التواصل.
5. **حضّر الفيديو للويب** (لكي يكون التقديم والإرجاع سلسًا):
   - فيديو بكل إطار مفتاحي:
     `ffmpeg -i flow.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -g 1 -crf 22 -pix_fmt yuv420p -movflags +faststart scroll.mp4`
   - أو سلسلة صور WebP لاستخدامها مع canvas (أفضل أداء):
     `ffmpeg -i flow.mp4 -vf "scale=1600:-2,fps=24" -c:v libwebp -quality 75 frames/f_%04d.webp`
   - وفّر نسخة 9:16 أو نسخة أخف (720p) للجوال.

## تقسيم الموقع حسب الفيديو
| نسبة التمرير | المشهد | القسم |
|---|---|---|
| 0–20% | المحور الذهبي | الواجهة: «محور التمكين الإداري» + زر تواصل |
| 20–40% | البناء والتنظيم | من نحن / الرؤية والرسالة |
| 40–60% | المكتب | الخدمات (استشارات، تنظيم إداري، موارد بشرية، تدريب) |
| 60–80% | أعمدة النمو | الأرقام والإنجازات |
| 80–100% | الشعار المجرد | تواصل معنا |
