:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# ماذا يمكنك أن تبني باستخدام SIMAI Framework؟

يوفّر SIMAI Framework لبنات جاهزة لبناء واجهاتك، من رموز التصميم إلى المكوّنات الذكية. يمكنك تحميلها عبر شبكة توصيل المحتوى (CDN) من دون npm أو خطوة بناء.

[ابدأ في خمس دقائق](/ar/guide/introduction/quick-start/)

[تصفّح المكوّنات](/ar/components/)
:::

## جرّب الواجهات بنفسك

استكشف لوحة الإدارة والمحادثة والمحرّر. يمكنك النقر والكتابة في كلّ منها، ويُحمَّل محتوى كل علامة تبويب عند فتحها.

:::internal_preview {size=tall title="معاينة لوحة الإدارة والمحادثة والمحرّر"}
[فتح العرض التفاعلي](/ar/demos/home/showcase/)
:::

[افتح لوحة الإدارة في صفحة مستقلة](/ar/demos/home/admin/). تستخدم لوحة الإدارة والمحادثة والمحرّر مجموعات مكوّنات بترخيص Pro، وترد تفاصيلها أدناه. أمّا SIMAI Framework فمتاح بموجب ترخيص Apache-2.0.

## ابدأ في ثلاث خطوات

1. حمّل ملف الأنماط والبرنامج النصي من شبكة CDN.
2. أضف أصناف المكوّن أو وسمه إلى صفحة HTML.
3. افتح الصفحة، وسيجلب المحمّل المكوّنات التي يجدها فيها.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js"></script>

<sf-button text="حفظ"></sf-button>
```

[البدء السريع: جرّب صفحة كاملة وتحقّق من الإعداد](/ar/guide/introduction/quick-start/)

## اختر دليلًا لمهمّتك

:::features
- **[إعداد المشروع](/ar/guide/connection/project-setup/)** حمّل الملفات من شبكة CDN أو استضفها بنفسك.
- **[المكوّنات](/ar/components/)** أنشئ الأزرار والحقول والبطاقات باستخدام أصناف CSS.
- **[المكوّنات الذكية](/ar/smart/)** أضف جداول وقوائم ونماذج تفاعلية بعناصر مخصّصة.
- **[تخطيطات الصفحات](/ar/guide/layouts/)** رتّب الأقسام والكتل داخل الصفحة.
:::

:::features
- **[السمات](/ar/guide/colour/themes/)** اختر سمة فاتحة أو داكنة، أو أنشئ سمتك من لون واحد.
- **[التحديثات](/ar/guide/connection/updating/)** ثبّت إصدارًا محدّدًا وراجع سجلّ التغييرات.
- **[مجموعات المكوّنات](/ar/sets/)** تعرّف على المجموعات وطريقة تثبيتها وإصداراتها وتراخيصها.
- **[استخدام أدوات الذكاء الاصطناعي](/ar/guide/standards/ai/)** استعن بفهرس `ai.json` والنسخة النصية لكل صفحة.
:::

## مجموعات المكوّنات

تجمع كل مجموعة مكوّنات ذكية تخدم مهمّة محدّدة فوق SIMAI Framework. تجد قائمة المجموعات وإصداراتها ومحتوياتها في [مجموعات المكوّنات](/ar/sets/).

:::features
- **[لوحة الإدارة — admin](/ar/sets/admin/)** قائمة الإدارة وإطار الصفحة والإشعارات. Pro. [admin.simai.io](https://admin.simai.io/)
- **[عروض البيانات — view](/ar/sets/view/)** جدول وتفاصيل السجلّ ولوحة وبطاقات وتقويم. Pro.
- **[المحادثة — chat](/ar/sets/chat/)** نافذة المحادثة والرسائل وحقل الكتابة وقائمة المحادثات. Pro.
:::

:::features
- **[محرّر الصفحات — editor](/ar/sets/editor/)** حرّر كتل الصفحة في محرّر واحد. Pro.
- **[البريد — mail](/ar/sets/mail/)** قائمة رسائل وكتل وبنية المستند ومساحة تحرير ولوحة خصائص. Pro.
- **[المخططات — chart](/ar/sets/chart/)** رسوم بيانية ومخططات. Pro.
- **[المؤثرات — effects](/ar/sets/effects/)** خلفيات متحركة. متاحة مجانًا. [effects.simai.io](https://effects.simai.io/)
:::

تبقى حزمة `pro` السابقة متاحة حتى 1 مارس 2027 للمشاريع التي ثبّتت إصدارها. راجع [Pro](/ar/pro/).

---

**SIMAI Framework** · الإصدار `ui-87018fb0417e` ·
[GitHub](https://github.com/simai/ui-source) ·
[الإبلاغ عن مشكلة](https://github.com/simai/ui-source/issues) ·
[الإصدارات](/ar/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
