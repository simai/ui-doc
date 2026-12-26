---
title: "واجهة JavaScript البرمجية"
description: "فهرس window.SF: الدوال والكائنات العامة في كل طبقة من الإطار، وروابط مراجعها."
---

# واجهة JavaScript البرمجية

يضع الإطار دواله وكائناته في `window.SF`. يجمع الفهرس الأسماء العامة حسب الجزء الذي يتيحها في الصفحة. يقود كل رابط إلى المرجع المقابل في قسم [الدوال](/ar/guide/functions/) أو إلى الصفحة التي توضّحه. تُوثَّق واجهة المكوّن البرمجية، مثل `SF.Input` و`SF.Tabs`، في صفحة المكوّن نفسه.

يحتفظ الاسم العام بدلالته. وتخضع إعادة تسميته أو إزالته لسجل التغييرات مثل السمات (انظر [دورة حياة التغييرات](/ar/guide/connection/change-lifecycle/)). أما الأسماء الداخلية لبيئة التشغيل فتقع في `SF.__internal` وقد تتغير في أي إصدار؛ فلا تستدعها من الصفحة. وتعمل الأسماء السابقة الموجودة مباشرة على `SF`، مثل `SF.send` و`SF.litHtml`، حتى التاريخ المعلن في السجل، ويُسجّل استخدامها في `SF.deprecations`.

تعرض حزم المكوّنات (pro وview وchat وmail وeditor وeffects وchart) دوالها عبر `SF.package('<الحزمة>')`. توثّق كل حزمة دوالها في مرجعها (انظر [واجهة الحزمة البرمجية](/ar/guide/functions/loading/package/)).

## الأسماء حسب طبقة الإطار

يستند هذا القسم إلى عقد الإصدار `ui-87018fb0417e` (`core/contracts/public-js-api.json`) ويُحدَّث معه.

### النواة

تتاح هذه الأسماء فور تنفيذ `core.js` دون انتظار.

|الاسم|الوظيفة|المرجع|
|:---|:---|:---|
| `SF.aliases` |الأسماء السابقة للأحداث والإعدادات وسمات العنصر.|[الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/)|
| `SF.Assembly` |بيئة تشغيل الأبنية.|[الأبنية](/ar/guide/smart-components/assemblies/)|
| `SF.breakpoints` |نقاط توقف العرض التي يستخدمها البرنامج النصي.|[نقاط التوقف](/ar/guide/functions/screen/breakpoints/)|
| `SF.codeCopy` |نسخ الشيفرة المضمّنة في النص بالنقر عليها.|[نسخ الشيفرة المضمّنة](/ar/guide/functions/actions/code-copy/)|
| `SF.Composition` |دوال مساعدة للتركيب ولمحرر الكتل.|[واجهة برمجة التركيب](/ar/guide/layouts/reference/api/)|
| `SF.copyFeedback` |يعرض تأكيد النسخ لزر مخصّص بعلامة صح، ويعلن «تم النسخ» لقارئ الشاشة، ويعرض تلميحًا عند تعذّر النسخ.|[نسخ النص](/ar/guide/functions/actions/copy-text/)|
| `SF.copyText` |ينسخ النص إلى الحافظة.|[نسخ النص](/ar/guide/functions/actions/copy-text/)|
| `SF.deprecations` |الأسماء السابقة التي ما زالت مقبولة وبدائلها.|[دورة حياة التغييرات](/ar/guide/connection/change-lifecycle/)|
| `SF.device` |يحدّد التخطيط بحسب المساحة المتاحة للمكوّن (هاتف أو حاسوب) ونوع المؤشّر في الصفحة، ويصفّي العناصر حسب وسم الجهاز.|[الجهاز والتخطيط والمؤشّر](/ar/guide/functions/screen/device/)|
| `SF.displaySettings` |حجم النص ونظام الألوان والتباعد والحركة كما اختارها المستخدم للموقع.|[إعدادات العرض](/ar/guide/functions/person/display-settings/)|
| `SF.EarlyPort` |منافذ البيانات المصرّح بها في الترميز؛ يُرسل الطلب الأول قبل تحميل شيفرة المكوّن.|[البيانات من الخادم](/ar/guide/smart-components/data/)|
| `SF.Effects` |الاسم السابق لمحرّك تأثيرات الخلفية. الاسم الجديد هو `SF.package('effects')`.|[تأثيرات الخلفية](/ar/guide/layouts/building/background-effects/)|
| `SF.format` |تنسيق التواريخ والأيام والأعداد وأحجام الملفات بلغة الصفحة.|[التواريخ والأعداد والأحجام](/ar/guide/functions/text/format/)|
| `SF.FragmentRefresh` |يحدّث كتلة واحدة عند استخدام روابطها ونماذجها دون إعادة تحميل الصفحة كلها.|[تحديث كتلة](/ar/guide/layouts/building/block-refresh/)|
| `SF.icons` |قائمة الأيقونات المتاحة للمستخدم.|[اختيار الأيقونات](/ar/guide/functions/person/icons/)|
| `SF.language` |لغة الصفحة والنصوص المسجّلة للمكوّنات.|[لغة الصفحة](/ar/guide/functions/text/language/)|
| `SF.loadRuntime` |يحمّل البيئة المشتركة للمكوّنات الذكية؛ يستدعيه المحمّل.|[التحميل والبيئة المشتركة](/ar/guide/smart-components/runtime/)|
| `SF.locales` | قائمة لغات SIMAI واختيار لغة النظام منها. | [لغة الصفحة](/ar/guide/functions/text/language/) |
| `SF.longPress` |التعامل مع الضغط المطوّل باللمس في القوائم والبطاقات واللوحات.|[الضغط المطوّل](/ar/guide/functions/screen/long-press/)|
| `SF.Mask` |يضبط قناع الإدخال للحقل وينسّق القيمة وفقًا له.|[قناع الإدخال](/ar/guide/functions/text/mask/)|
| `SF.menu` |يفتح قائمة إجراءات واحدة للصفحة بجانب زر أو عند نقطة معيّنة ويعيد العنصر المختار.|[قائمة السياق](/ar/smart/navigation/context-menu/#قائمة-واحدة-للصفحة)|
| `SF.newTabLink` |رمز الرابط الذي يفتح في تبويب جديد ونصّه، وإعادة تطبيقهما.|[الروابط](/ar/components/navigation/link/#علامة-تبويب-جديدة)|
| `SF.notifications` |إعدادات منطقة الإشعارات والرسائل المعروضة فيها.|[الإشعارات](/ar/guide/functions/actions/notify/)|
| `SF.notify` |يعرض رسالة في منطقة إشعارات الصفحة.|[الإشعارات](/ar/guide/functions/actions/notify/)|
| `SF.package` |يعيد واجهة برمجة حزمة المكوّنات بما فيها الدوال التي سجّلتها.|[واجهة برمجة الحزمة](/ar/guide/functions/loading/package/)|
| `SF.pageLanguage` |اللغة الفعلية لعقدة معيّنة في الصفحة.|[نص المكوّن](/ar/guide/functions/text/page-text/)|
| `SF.pageText` |نص المكوّن بلغة العقدة.|[نص المكوّن](/ar/guide/functions/text/page-text/)|
| `SF.Position` |يبقي اللوحة المنبثقة بمحاذاة عنصر الارتساء.|[الارتساء بعنصر](/ar/guide/functions/screen/position/)|
| `SF.Preferences` |يحفظ ترتيب العناصر وعرضها وفرزها وفق ما اختاره المستخدم.|[إعدادات العرض](/ar/guide/functions/person/preferences/)|
| `SF.readingPosition` |يحفظ موضع القراءة داخل عمود قابل للتمرير.|[موضع القراءة](/ar/guide/functions/screen/reading-position/)|
| `SF.ready` |ينتظر بدء المحمّل، باستخدام وعد أو دالة استدعاء.|[جاهزية المحمّل](/ar/guide/functions/loading/ready/)|
| `SF.RegionNavigation` |ينتقل بين الصفحات باستبدال منطقة المحتوى.|[التنقل بين مناطق الصفحة](/ar/guide/layouts/building/region-navigation/)|
| `SF.RuleLoader` |قواعد التحميل وتسجيل حزم المكوّنات.|[حزم المكوّنات](/ar/guide/connection/loader/#حزم-المكوّنات)|
| `SF.runtimeModule` |وحدة من البيئة المشتركة لمكوّن ذكي مبني مسبقًا.|[التحميل والبيئة المشتركة](/ar/guide/smart-components/runtime/)|
| `SF.safeHref` |يحدّد ما إذا كان يمكن الإبقاء على عنوان الرابط.|[ترميز HTML من مصدر خارجي](/ar/guide/functions/text/sanitize-html/)|
| `SF.sanitizeHtml` |ينقّي ترميز HTML القادم من مصدر خارجي قبل إدراجه في الصفحة.|[ترميز HTML من مصدر خارجي](/ar/guide/functions/text/sanitize-html/)|
| `SF.shortcuts` | اختصارات لوحة المفاتيح في الصفحة: التسجيل والتعارضات وتسجيل المفاتيح. | [تلميح: اختصار لوحة المفاتيح](/ar/smart/feedback/tooltip/) |
| `SF.tags` |الوسوم السابقة للمكوّنات الذكية التي تغيّرت أسماؤها.|[الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/)|
| `SF.workspace` |يدير مساحة العمل بما فيها القائمة والمحتوى الرئيسي واللوحة.|[مساحة العمل](/ar/guide/layouts/building/workspace/)|

### المحمّل

تتاح جميعها عند بدء المحمّل، بعد الحدث `sf-loader-init` أو `await SF.ready`.

|الاسم|الوظيفة|المرجع|
|:---|:---|:---|
| `SF.create` |ينشئ عنصر مكوّن بالاسم.|[إنشاء عنصر](/ar/guide/functions/loading/create/)|
| `SF.createAsync` |ينشئ عنصرًا وينتظر تسجيل وسمه.|[إنشاء عنصر](/ar/guide/functions/loading/create/)|
| `SF.Loader` |يحمّل المكوّنات عند الطلب ويراقب الأجزاء المضافة إلى الصفحة.|[التحميل عند الطلب](/ar/guide/functions/loading/loader/)|
| `SF.loadSmartBase` |يحمّل الأساس المشترك للمكوّنات الذكية.|[تحميل أساس المكوّنات الذكية](/ar/guide/functions/loading/smart-base/)|
| `SF.smartBaseReady` |وعد يتيح انتظار جاهزية الأساس المشترك للمكوّنات الذكية أيًا كانت آلية تحميله.|[تحميل أساس المكوّنات الذكية](/ar/guide/functions/loading/smart-base/)|
| `SF.whenDefine` |الاسم السابق لـ `SF.whenDefined`.|[انتظار العنصر](/ar/guide/functions/loading/when-defined/)|
| `SF.whenDefined` |ينتظر تسجيل العنصر الذكي.|[انتظار العنصر](/ar/guide/functions/loading/when-defined/)|
| `SF.whenFieldRenderers` |يحمّل مجموعة من أدوات عرض الحقول.|[الحقول حسب نوع الخاصية](/ar/guide/smart-components/field-renderers/)|

### الأساس المشترك للمكوّنات الذكية

تتاح مع أول عنصر ذكي في الصفحة أو بعد `await SF.loadSmartBase()`.

|الاسم|الوظيفة|المرجع|
|:---|:---|:---|
| `SF.html` |وسم القالب المستخدم في عرض العناصر الذكية.|[بناء مكوّن ذكي مخصّص](/ar/guide/functions/loading/smart/)|
| `SF.nothing` |موضع فارغ في القالب.|[بناء مكوّن ذكي مخصّص](/ar/guide/functions/loading/smart/)|
| `SF.render` |يعرض القالب داخل عقدة.|[بناء مكوّن ذكي مخصّص](/ar/guide/functions/loading/smart/)|
| `SF.SfBaseElement` |الفئة الأساسية للعنصر الذكي.|[بناء مكوّن ذكي مخصّص](/ar/guide/functions/loading/smart/)|
| `SF.smart` |الفئة الأساسية والدوال المساعدة لبناء مكوّن ذكي مخصّص.|[بناء مكوّن ذكي مخصّص](/ar/guide/functions/loading/smart/)|

### برامج المكوّنات النصية

يتاح كائن المكوّن عندما يحمّله المحمّل بعد اكتشافه في ترميز الصفحة. تشرح صفحة المكوّن دواله.

|الاسم|المرجع|
|:---|:---|
| `SF.AdminMenu` |[أساس قائمة الإدارة](/ar/components/internal/admin-menu/#javascript)|
| `SF.AnchoredBadge` |[الشارات](/ar/components/feedback/badges/#شارة-مثبّتة-بعنصر)|
| `SF.ButtonGroup` |[مجموعة الأزرار](/ar/components/actions/button-group/#javascript)|
| `SF.Carousel` |[العرض الدوّار](/ar/components/overlays-media/carousel/)|
| `SF.Checkbox` |[مربّع الاختيار](/ar/components/forms/checkbox/#javascript)|
| `SF.Clipboard` |[النسخ](/ar/components/actions/clipboard/#javascript)|
| `SF.CompositionOverlay` |[طبقة تحرير الصفحة](/ar/smart/editor/composition-overlay/#الدوالّ)|
| `SF.CountryCode` |[رمز البلد](/ar/components/forms/country-code/#javascript)|
| `SF.DownloadFile` |[تنزيل ملف](/ar/components/actions/download-file/#javascript)|
| `SF.fieldRenderers` |[الحقول حسب نوع الخاصية](/ar/guide/smart-components/field-renderers/)|
| `SF.FileUpload` |[رفع الملفات](/ar/components/forms/file-upload/#javascript)|
| `SF.Flag` |[العَلَم](/ar/components/content/flag/#javascript)|
| `SF.Gallery` |[معرض الصور](/ar/smart/content/gallery/#عارض-مستقلّ-عن-عنصر-المعرض)|
| `SF.Highlight` |[تلوين الشيفرة](/ar/components/content/highlight/#javascript)|
| `SF.InlineEditor` |[التحرير داخل الصفحة](/ar/smart/editor/inline-editor/#الدوالّ)|
| `SF.Input` |[الحقول النصية](/ar/components/forms/inputs/#javascript)|
| `SF.ProgressBar` |[شريط التقدّم](/ar/components/feedback/progress-bar/#javascript)|
| `SF.ProgressScale` |[مقياس التقدّم](/ar/components/feedback/progress-scale/#javascript)|
| `SF.Radio` |[أزرار الاختيار](/ar/components/forms/radio/#javascript)|
| `SF.RangeSlider` |[شريط تمرير النطاق](/ar/components/forms/range-slider/#javascript)|
| `SF.Resizer` |[تغيير الحجم](/ar/smart/overlays/resizer/#الدوالّ)|
| `SF.Scrollbar` |[شريط التمرير](/ar/components/tools/scrollbar/#javascript)|
| `SF.Slider` |[عارض الشرائح](/ar/components/overlays-media/slider/#javascript)|
| `SF.Sortable` |[السحب والإفلات](/ar/smart/editor/sortable/#الدوالّ)|
| `SF.Spinner` |[مؤشّر الانتظار الدوّار](/ar/components/feedback/spinner/#javascript)|
| `SF.Switch` |[مفتاح التبديل](/ar/components/forms/switch/#javascript)|
| `SF.Tab` |[التبويبات وأسماؤها السابقة](/ar/components/navigation/tabs/#الأسماء-السابقة)|
| `SF.Tabs` |[علامات التبويب](/ar/components/navigation/tabs/#javascript)|
| `SF.Textarea` |[حقل النصّ متعدّد الأسطر](/ar/components/forms/textarea/#javascript)|
| `SF.ThemePalette` |[الألوان والتحكم في المظهر برمجيًا](/ar/smart/forms/color/#تعيين-السمة-برمجيًا)|
| `SF.Toast` |[الإشعارات العابرة](/ar/components/feedback/toast/#javascript)|
| `SF.Tree` |[العرض الشجري](/ar/components/navigation/tree/#javascript)|
| `SF.Verification` |[رمز التحقّق](/ar/components/forms/verification/#javascript)|

## انظر أيضًا

- [الدوال](/ar/guide/functions/) — مرجع الدوال حسب المهمة مع أمثلة.
- [كيف يعمل المحمّل؟](/ar/guide/connection/loader/) — ما يحدث عند فتح الصفحة وترتيب إتاحة الأسماء.
- [دورة حياة التغييرات](/ar/guide/connection/change-lifecycle/) — كيفية إعادة تسمية الأسماء العامة وإزالتها.
