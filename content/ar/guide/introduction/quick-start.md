---
title: "البدء السريع"
description: "أنشئ صفحتك الأولى من دون تثبيت حزم أو إعداد أداة تجميع أو كتابة شيفرة للخادم."
---

# البدء السريع

لا تحتاج الصفحة الأولى إلى تثبيت حزم أو أداة بناء أو جزء خادمي. يكفي متصفّح
ومحرّر وأي خادم HTTP محلي: تأخذ الصفحة ملفات الإطار من CDN.
يجب أن تكون الصفحة بترميز UTF-8: لا يدعم SIMAI Framework سواه، والترميزات
الأخرى (مثل windows-1251) غير مدعومة.

## أنشئ صفحة باستخدام Core

يوضّح هذا المثال المصغّر كيفية استخدام أنماط Core ورموز التصميم والأدوات ومكوّن مبني على أصناف CSS.

أنشئ مجلدًا فارغًا واحفظ فيه `index.html`. يُحمَّل الإطار من CDN من حزمة npm
`@simai-studio/ui`. المثال مثبّت على الإصدار `ui-87018fb0417e`: في العناوين
الثلاثة نسخة الحزمة `5.20261213.2224` الموافقة لهذا الإصدار. لاختيار إصدار
آخر غيّر النسخة في العناوين الثلاثة (انظر [الإصدارات: كيف تثبّت إصدارًا](/ar/guide/connection/versions/)):

```html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>صفحتي الأولى باستخدام SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">أصبح SIMAI Framework جاهزًا</h1>
      <p class="sf-body-medium color-on-surface">
        تعمل الأنماط ورموز التصميم والأدوات.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">زر مبني على أصناف CSS</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

شغّل خادمًا محليًا من داخل المجلد:

```bash
python3 -m http.server 8080
```

افتح `http://localhost:8080`. سترى بطاقة لها حشوة داخلية وخلفية وزوايا مستديرة وزر، وتستخدم خطوط الإطار.

توضّح الأصناف المستخدمة [طبقات الإطار](/ar/guide/introduction/levels/#طبقات-الإطار). تشمل الأدوات `p-4` و`radius-2` و`bg-surface-container`، وتوفّر Core صنفي الخط `sf-h-2` و`sf-body-medium`. يحتاج الزر إلى أربعة أصناف: الصنف الأساسي `sf-button`، والمظهر مثل `sf-button--default`، و**المخطط اللوني** مثل `sf-button--primary`، والحجم مثل `sf-button--size-1`. من [مظاهر الأزرار الأخرى](/ar/components/actions/buttons/#المظهر) `tonal` و`outline` و`ghost`. ضع نص الزر داخل `<span class="sf-button-text-container">`. إذا أغفلت صنف المخطط اللوني فلن تظهر ألوانه. يضمّ ملف الأنماط خطوط Core، ويكتشف المحمّل أصناف الأدوات والمكوّنات ويحمّل وحداتها تلقائيًا.

السطر `window.sfPath` اختياري. تستنتج Core تلقائيًا موقع المجلد `distr/` من عنوان برنامجها النصي، فتستخدم نسخة الحزمة نفسها. حدّدنا المسار صراحةً هنا لتوضيح مصدر الوحدات. راجع [الإعدادات العامة](/ar/guide/connection/project-setup/#الإعدادات-العامة).

تحمّل الصفحة الملفين المقروءين `core.css` و`core.js`، ويجلب المحمّل النسخ المصغّرة لوحدات الأدوات والمكوّنات. تحتوي حزمة npm على الوحدات المصغّرة فقط حتى في وضع التصحيح (`?sf-debug`). استخدم نسخة محلية من التوزيعة لقراءة الوحدات. راجع [الملفات المصغّرة](/ar/guide/connection/loader/#الملفات-المصغّرة). يمنع السطر `<link rel="icon" href="data:,">` طلب أيقونة موقع غير موجودة وظهور خطأ `404` في وحدة التحكم.

يضبط المثال `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` كي تظهر البطاقة فورًا من دون مؤشّر تحميل قبل الحدث `sf-loader-ready`. في مشروعك، احذف هذا الإعداد للاحتفاظ بالمؤشّر الافتراضي الذي يظهر إذا استغرق التحميل أكثر من ٣٠٠ مللي ثانية. راجع [ماذا يحدث عند فتح الصفحة؟](/ar/guide/connection/loader/#ماذا-يحدث-عند-فتح-الصفحة).

## تحقّق من الإعداد

افتح أدوات المطوّر في المتصفّح:

- في تبويب الشبكة، تأكّد من عدم وجود استجابات `404` وأن ملفات الإطار كلّها تأتي من `cdn.jsdelivr.net/npm/@simai-studio/ui@<version>`.
- في وحدة التحكم، تحقّق من أخطاء التحميل ومن أي تحذير يفيد باستخدام فرع `main` من دون تثبيت إصدار.
- أدخل `window.SF?.Loader`. ينبغي أن تظهر لك خصائص كائن المحمّل.

## عند الزيارة الأولى عبر شبكة CDN

في الزيارة الأولى ينزّل المتصفّح ملفات صغيرة عديدة من الشبكة، وقد تستغرق المكوّنات الذكية بضع ثوانٍ لتظهر. في الزيارات التالية يستخدم المتصفّح نسخ الملفات المخزّنة محليًا، فيكاد التأخير يختفي. في بيئة الإنتاج يمكنك [استضافة ملفات الإطار بنفسك](/ar/guide/connection/project-setup/#شبكة-cdn-أو-الاستضافة-الذاتية).

## أضف مكوّنات ذكية

تأتي المكوّنات الذكية في المجلد `distr/smart/`. يعثر عليها المحمّل باستخدام `window.sfPath`. لإضافة زر ذكي إلى [صفحة Core](#أنشئ-صفحة-باستخدام-core)، أدرج الوسم التالي:

```html
<sf-button text="حفظ" scheme="primary" size="1"></sf-button>
```

عندما يجد المحمّل `<sf-button>` يحمّل الزر الذكي والمكوّن الذي يضبط مظهره بالأصناف و[الأساس المشترك للمكوّنات الذكية](/ar/guide/connection/loader/#الأساس-المشترك-للمكوّنات-الذكية). يُحمَّل الأساس مرة واحدة لكل صفحة. للاستضافة الذاتية راجع [ترتيب التحميل](/ar/guide/connection/project-setup/#ترتيب-التحميل)، ولخيارات التوزيع راجع [شبكة CDN أو الاستضافة الذاتية](/ar/guide/connection/project-setup/#شبكة-cdn-أو-الاستضافة-الذاتية)، ولإضافة حزمة راجع [حزم المكوّنات](/ar/guide/connection/loader/#حزم-المكوّنات). لتثبيت إصدار أو تغييره راجع [تثبيت إصدار محدّد](/ar/guide/connection/versions/) و[تحديث مشروع](/ar/guide/connection/updating/#تحديث-المشروع).

## جرّبه من دون مشروع

افتح مثالًا في [SIMAI Playground](https://play.simai.io/) وغيّر أصنافه وشاهد النتيجة في المتصفّح. هذه الخطوة اختيارية، فالصفحة السابقة تكفي للبدء باستخدام الإطار في مشروعك.
