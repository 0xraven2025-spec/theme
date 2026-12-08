# Stick Care — Salla Twilight React

نسخة React مبنية على قالب رائد الرسمي. تستخدم TanStack Start ومحرك Twilight ومكونات سلة الأصلية لعرض منتجات المتجر والسلة والحساب. تتضمن بنر جوال وكمبيوتر وأزرارًا بتنسيق مستوحى من The Patch Brand وأقسامًا عربية تدعم اتجاه اليمين إلى اليسار. يمكن ترتيب أقسام سلة الأصلية في المنطقة بين البنر وبطاقات التسوق حسب الاحتياج.

## ترقية مستودع الثيم

افتح Terminal داخل المجلد المفكوك الذي يحتوي على هذا الملف و`twilight.json`. الأوامر التالية تنشئ نسخة منفصلة من المستودع وتستبدل ملفات نسخة Twig فيها. سجل Git يبقى محفوظًا، والرفع يستخدم أمر push عادي.

```bash
test -f app/components/stick/StickHome.tsx &&
git clone https://github.com/0xraven2025-spec/theme.git ../stick-care-react-upload &&
git -C ../stick-care-react-upload rm -r -- . &&
cp -a . ../stick-care-react-upload/ &&
cd ../stick-care-react-upload &&
git add -A &&
git diff --cached --stat
```

بعد مراجعة الملفات نفّذ:

```bash
git commit -m "Migrate Stick Care theme to Twilight React" &&
git push origin main
```

من سلة الشركاء استورد مستودع `theme` ثم افتح المعاينة. إذا كان المستودع متاحًا للعامة، يمكنك تغيير ظهوره إلى خاص من GitHub والتأكد أن تكامل سلة عنده صلاحية الوصول إليه.

## محتوى الثيم

- إعدادات **ستيك** داخل تخصيص الثيم تغيّر صور البنر والنصوص والروابط.
- لتعديل نص البنر كاملًا من لوحة التحكم، ارفع صورة لا تحتوي على نص مطبوع داخلها.
- اربط بطاقات النوم والطاقة والتركيز والاستشفاء بالأقسام أو المنتجات المناسبة. الروابط الافتراضية تقود إلى أقسام المنتجات في الصفحة الرئيسية.
- إذا كانت إعدادات CSS أو JS القديمة مرتبطة بالمتجر نفسه فقد تظهر في المعاينة أيضًا.
- راجع صفحة الجوال والكمبيوتر وجرّب إضافة منتج إلى السلة قبل التفعيل.

## البناء المحلي

```bash
pnpm install --frozen-lockfile
pnpm check:manifest
pnpm build
pnpm typecheck
pnpm test
```
