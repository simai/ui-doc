---
title: "الدوال"
description: "استخدم وظائف SIMAI Framework في البرامج النصية للصفحة لتحميل المكوّنات وقيم التنسيق والتعامل مع الإجراءات وإدارة منفذ العرض وتذكر التفضيلات."
---

# الدوال

يمكن أن ينتظر البرنامج النصي للصفحة Loader، أو إنشاء عنصر، أو تنسيق تاريخ بلغة الصفحة، أو نسخ نص، أو إظهار إشعار، أو الاحتفاظ بمكان القارئ في خلاصة. تحتوي كل وظيفة على صفحة لغرضها، واستدعاء الاتفاقية، والتوافر، ومثال تفاعلي. للحصول على القائمة الكاملة لأعضاء `window.SF` حسب الطبقة، راجع [واجهة JavaScript البرمجية](/ar/guide/connection/js-api/).

## التحميل والجاهزية

انتظر Loader، قم بتحميل مكوّن أو إنشاء عنصر أو كتابة مكوّن ذكي.

- [جاهزية Loader](/ar/guide/functions/loading/ready/) — `SF.ready`
- [التحميل عند الطلب](/ar/guide/functions/loading/loader/) — `SF.Loader`
- [انتظار تعريف عنصر](/ar/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [إنشاء عنصر](/ar/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [تحميل أساس المكوّنات الذكية](/ar/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [تعريف مكوّن ذكي](/ar/guide/functions/loading/smart/) — `SF.smart`
- [الواجهة البرمجية لمجموعة المكوّنات](/ar/guide/functions/loading/package/) — `SF.package`

## النصّ واللغة والقيم

عرض قيمة في لغة الصفحة، أو البحث عن سلسلة مكوّن، أو إدراج HTML خارجي، أو تطبيق قناع إدخال.

- [التواريخ والأعداد والأحجام](/ar/guide/functions/text/format/) — `SF.format`
- [لغة الصفحة](/ar/guide/functions/text/language/) — `SF.language`
- [النصوص الخاصة بالمكوّن](/ar/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [شيفرة HTML من مصدر خارجي](/ar/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [أقنعة الإدخال](/ar/guide/functions/text/mask/) — `SF.Mask`

## إجراءات الصفحة

انسخ النص أو أبلغ عن نتيجة إجراء أو بدل السمات.

- [نسخ النص](/ar/guide/functions/actions/copy-text/) — `SF.copyText`
- [نسخ الشيفرة المضمّنة في النص](/ar/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [الإشعارات](/ar/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [السمة](/ar/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## مساحة العرض والتمرير

تحقق من عرض منفذ العرض، أو حافظ على موضع القراءة في موجز، أو ضع لوحة بالنسبة إلى مرساة.

- [نقاط التوقّف](/ar/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [موضع القراءة](/ar/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [تحديد الموضع بالنسبة إلى مرساة](/ar/guide/functions/screen/position/) — `SF.Position`
- [تخطيط الجهاز ونوع المؤشّر](/ar/guide/functions/screen/device/) — `SF.device`
- [الضغط المطوّل](/ar/guide/functions/screen/long-press/) — `SF.longPress`

## تفضيلات المستخدم

تذكر طريقة العرض المفضلة للمستخدم أو دعه يختار أيقونة.

- [تفضيلات العرض](/ar/guide/functions/person/preferences/) — `SF.Preferences`
- [اختيار الأيقونات](/ar/guide/functions/person/icons/) — `SF.icons`

## وظائف مجموعة مكوّن

تعرض كل مجموعة مكوّنات (pro أو view أو chat أو mail أو editor أو effects أو chart) وظائفها من خلال [`SF.package('<set>')`](/ar/guide/functions/loading/package/). راجع وثائق المجموعة لوظائفها المتاحة.
