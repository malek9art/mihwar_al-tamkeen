# محور التمكين — موقع مكتب الخدمات العامة

موقع تعريفي عربي (RTL) بأسلوب **Scroll Motion**: عند التمرير تتحرك الكاميرا داخل مكتب «محور التمكين»، تمر على الشعار، ثم تدخل شاشة الكمبيوتر ويظهر الموقع من داخلها.

## التشغيل محليًا
الموقع ملفات ثابتة (HTML/CSS/JS) بدون أي أدوات بناء:
```bash
python3 -m http.server 8000
```
ثم افتح `http://localhost:8000`.

## لوحة التحكم
الرابط: `/admin` (مثل `https://mihwar-al-tamkeen.vercel.app/admin`).

منها تُعدَّل كل نصوص الموقع، والخدمات (إضافة، حذف، ترتيب، أيقونة)، والخطوات، والمميزات، والأسئلة الشائعة، ومعلومات التواصل. المحتوى يُحفظ في قاعدة بيانات Supabase ويظهر في الموقع فور الحفظ.

### الإعداد لأول مرة
1. أنشئ مشروعًا في Supabase، وشغّل الملف `supabase/schema.sql` في SQL Editor.
2. من Authentication → Users أنشئ حساب المشرف (بريد وكلمة مرور)، ثم شغّل:
   ```sql
   insert into public.mihwar_admins (user_id) select id from auth.users where email = 'بريد المشرف';
   ```
3. ضع رابط المشروع والمفتاح العام (publishable / anon) في `assets/js/config.js`.
4. ادخل `/admin` واضغط «حفظ التغييرات» مرة واحدة لاعتماد المحتوى.

قبل ربط قاعدة البيانات يعرض الموقع المحتوى الافتراضي من `assets/js/content.js`.

## الخط والشعار
- الخط: **ثمانية (Thmanyah Sans)** بأوزانه 300 / 400 / 500 / 700 / 900، معرّف في `assets/css/fonts.css`. ترخيص ثمانية لا يسمح باستضافة ملفات الخط دون إذن منهم؛ بعد الحصول على الترخيص ضع ملفات woff2 في `assets/fonts/` وفعّل سطور `url()` في الملف. إلى ذلك الحين يُستخدم خط IBM Plex Sans Arabic بديلًا.
- الشعار بألوانه الأصلية في `assets/img/` (`logo-full.webp` و`logo-emblem.webp`)، ويُعرض على خلفيات فاتحة لأن ألوانه الكحلية لا تظهر على الخلفية الداكنة.

## الفيديو
- `assets/frames/` يحتوي 192 إطارًا (WebP، 1600×900) مستخرجة من فيديو Google Flow مدته 8 ثوانٍ. يرسمها الموقع على `canvas` حسب موضع التمرير.
- لاستبدال الفيديو:
```bash
ffmpeg -i video.mp4 -vf scale=1600:-2 -c:v libwebp -quality 60 assets/frames/f_%03d.webp
```
  إذا تغير عدد الإطارات فعدّل `FRAME_COUNT` في `main.js`.
- برمبتات توليد الفيديو موجودة في `prompts/`.

## النشر
يعمل على أي استضافة ملفات ثابتة: GitHub Pages أو Vercel أو Netlify أو Cloudflare Pages.
