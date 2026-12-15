# برمبت فيديو Google Flow — موقع «محور التمكين الإداري» (Scroll Motion)

> يولّد Google Flow مقطعًا واحدًا مدته 8 ثوانٍ، وهذه المدة كافية لموقع Scroll Motion.
> 8 ثوانٍ × 24 إطارًا = 192 إطارًا يتحكم بها التمرير، ويمكن أن تمتد على صفحة كاملة طويلة.

## الإعدادات
- Veo 3 (Quality)، نسبة 16:9، دقة 1080p، بلا صوت
- البرمبت بالإنجليزية لأن Veo يفهمها بدقة أعلى، والنصوص العربية تُضاف في الموقع

---

## الطريقة (أ) — مقطع واحد مدته 8 ثوانٍ (موصى بها)

```
Cinematic 3D motion design, premium corporate aesthetic, ONE continuous 8-second shot, no cuts.
Palette strictly: deep navy blue (#0B1F3A), warm brushed gold (#C9A45C), soft ivory (#F5F1E8).
Materials: frosted glass, polished dark marble, thin gold metal lines, soft volumetric light, light haze.
Camera: smooth, constant-speed forward dolly with a very gentle rightward orbit, no shake, no speed ramps, no sudden moves.

Timeline:
0–2s: A dark navy void with floating golden dust. In the center, a thin line of gold light draws itself from bottom to top, becoming a tall glowing golden axis above a reflective dark marble floor.
2–4s: Frosted glass panels and gold-edged geometric rings float in and assemble around the axis in perfect symmetrical order, connected by thin gold lines and small glowing nodes like an elegant organizational network.
4–6s: Slender pillars of gold and ivory light rise from the floor around the structure at increasing heights, forming an ascending skyline that represents growth.
6–8s: All elements gently settle into one unified, still, abstract geometric emblem: the golden axis centered within balanced concentric rings, calm warm light, particles almost still.

Composition: subject always centered, generous empty space on left and right for website headlines.
Mood: calm, confident, trustworthy, modern Gulf business elegance, minimal and architectural.
Photoreal, high detail, sharp focus, 24fps.
No text, no letters, no logos, no numbers, no people, no faces.
```

### Negative Prompt
```
text, letters, Arabic or English writing, logos, watermarks, numbers, people, faces, hands, cartoon, neon, purple, red, green, clutter, camera shake, cuts, transitions, flashing, fast motion, morphing artifacts, low resolution
```

### نصيحة لتحسين النتيجة: Frames to Video
1. ولّد صورة البداية في Flow (Imagen / Nano Banana):
```
Dark navy void with floating golden dust particles, reflective dark marble floor, a faint thin vertical gold light line in the center, soft volumetric light, premium minimal 3D render, 16:9, lots of empty space, no text.
```
2. ولّد صورة النهاية:
```
A still abstract geometric emblem on a reflective dark marble floor: a glowing golden vertical axis in the center surrounded by balanced concentric frosted-glass and gold rings and rising pillars of gold light, deep navy background, calm warm light, premium minimal 3D render, 16:9, large empty space around it, no text.
```
3. في Frames to Video ضع الصورتين كإطار أول وأخير، والصق برمبت الطريقة (أ). هكذا تضمن أن البداية تصلح خلفيةً للواجهة والنهاية خلفيةً لقسم التواصل.

---

## الطريقة (ب) — عدة مقاطع كل منها 8 ثوانٍ (لتجربة أطول وأغنى)
- ولّد المقطع الأول، ثم اجعل **آخر إطار منه** هو **الإطار الأول** للمقطع التالي (Frames to Video أو Extend).
- كرر ذلك 3–5 مرات (افتتاحية ← بناء ← مكتب ← نمو ← ختام)، والصق نفس فقرة الأسلوب والألوان في كل برمبت.
- ادمج المقاطع:
```
printf "file 'c1.mp4'\nfile 'c2.mp4'\nfile 'c3.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy full.mp4
```

---

## تجهيز الفيديو للتمرير
- فيديو بكل إطار مفتاحي (التقديم والإرجاع يصيران سلسين):
```
ffmpeg -i flow.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -g 1 -crf 22 -pix_fmt yuv420p -movflags +faststart scroll.mp4
```
- أو سلسلة صور WebP لاستخدامها مع canvas (أفضل أداء):
```
ffmpeg -i flow.mp4 -vf "scale=1600:-2,fps=24" -c:v libwebp -quality 75 frames/f_%04d.webp
```

## تقسيم الموقع على المقطع
| الزمن | المشهد | القسم |
|---|---|---|
| 0–2 ث | ظهور المحور الذهبي | الواجهة: «محور التمكين الإداري» |
| 2–4 ث | تجمّع البنية حول المحور | من نحن / الرؤية والرسالة |
| 4–6 ث | أعمدة النمو | الخدمات + الأرقام والإنجازات |
| 6–8 ث | الشعار الثابت | تواصل معنا |

في الموقع يُوزَّع كل ثانيتين من الفيديو على مسافة تمرير طويلة (مثلًا 100–150vh)، فتصير الصفحة كاملة طويلة رغم أن المقطع 8 ثوانٍ فقط.
