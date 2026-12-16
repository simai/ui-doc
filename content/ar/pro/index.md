---
title: "Pro"
description: "كانت حزمة pro تجمع مكوّنات SIMAI Pro في حزمة واحدة. يظل عنوانها متاحًا حتى 2027-03-01 للمشاريع التي ثبّتت إصدارها. تتوفر المكوّنات الآن في مجموعات."
---

# Pro

> كانت حزمة `pro` تتيح تحميل مكوّنات SIMAI Pro دفعة واحدة فوق SIMAI Framework. يمكن للمشاريع التي ثبّتت إصدار الحزمة مواصلة استخدامه حتى 2027-03-01. تستخدم الصفحات الجديدة [مجموعات المكوّنات](/ar/sets/). يعرض هذا الموقع أمثلة حيّة من تلك المجموعات فقط.

## أين تجد مكوّنات الحزمة الآن؟

| المكوّن السابق في `pro` | موقعه الحالي |
|:---|:---|
| `sf-view`، `sf-view-table`، `sf-view-properties` | مجموعة [عرض البيانات](/ar/sets/view/) (`view`) |
| `sf-chat-window`، `sf-chat-message`، `sf-chat-composer`، `sf-chat-interlocutor`، `sf-chat-threads` | مجموعة [الدردشة](/ar/sets/chat/) (`chat`) |
| `sf-mail-letters`، `sf-mail-library`، `sf-mail-structure`، `sf-mail-canvas`، `sf-mail-inspector` | مجموعة [البريد](/ar/sets/mail/) (`mail`) |
| `sf-editor-content` | يفتح [محرّر الصفحة](/ar/sets/editor/editor/) `sf-editor` من مجموعة `editor` مستندات المحرّر السابق أيضًا. راجع [محرّر المحتوى](/ar/pro/editor/editor-content/). |
| `sf-message-log` | [موجز الرسائل](/ar/smart/content/list-feed/) `sf-list-feed` في SIMAI Framework. راجع [سجلّ الرسائل](/ar/pro/chat/message-log/). |

حمّل في الصفحة إما حزمة `pro` وإما المجموعات التي توفّر مكوّناتها. عند تحميل الاثنين معًا يسجّل Loader خطأً في وحدة التحكّم. للانتقال إلى المجموعات، راجع [تحميل مجموعة](/ar/sets/connect/).

## الدردشة

يوضّح الرابط التالي الاسم السابق لموجز الرسائل. مكوّنات الدردشة متاحة في مجموعة [الدردشة](/ar/sets/chat/).

- [سجلّ الرسائل](/ar/pro/chat/message-log/)

## محرّر الصفحات

يوضّح الرابط التالي طريقة الانتقال من محرّر المحتوى السابق. ستجد محرّر الكتل الموحّد `<sf-editor>` في مجموعة [محرّر الصفحات](/ar/sets/editor/).

- [محرّر المحتوى](/ar/pro/editor/editor-content/)

## الترخيص

يُوزَّع SIMAI Framework بموجب ترخيص Apache-2.0. تتاح مكوّنات Pro مجانًا للشركات الصغيرة بموجب PolyForm Small Business 1.0.0 وللاستخدام غير التجاري بموجب PolyForm Noncommercial 1.0.0. تتطلّب الاستخدامات الأخرى ترخيصًا تجاريًا من SIMAI يمكن طلبه منها. وعند استخدام المكوّنات ضمن Larena يسري عليها ترخيص Larena. تسري الشروط نفسها على مجموعات Pro. راجع [ترخيص المجموعات](/ar/sets/licence/).

## تحميل الحزمة في مشروع ثبّت إصدارها

تُبنى حزمة `pro` من مستودع `simai/ui-pro` على إصدار واحد من SIMAI Framework. ينشر المستودع الحزمة وقيمة التحقّق منها معًا ضمن الإصدار. إذا كان مشروعك قد ثبّت إصدار الحزمة، فعرّفها قبل تحميل Core واستبدل `<package-commit>` بمعرّف الالتزام الذي ثبّتّه:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {pro: {base: '/assets/pro/<package-commit>/smart'}}};
</script>
```

للتفاصيل، راجع [إضافة مكوّن إلى صفحة](/ar/guide/smart-components/page/#إضافة-مكوّن-إلى-صفحة).
