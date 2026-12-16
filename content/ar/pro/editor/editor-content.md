---
title: "محرّر المحتوى"
description: "حلّ محرّر الكتل الموحّد sf-editor من مجموعة editor محلّ sf-editor-content من حزمة pro. توضّح هذه الصفحة كيفية الانتقال إليه."
---

# محرّر المحتوى

كان `<sf-editor-content>` في حزمة `pro` يتيح تحرير صفحات SIMAI كنصّ متّصل. وبموجب القرار الصادر في 2026-11-03 حلّ محلّه [محرّر الصفحة](/ar/sets/editor/editor/) `<sf-editor>` من مجموعة [`editor`](/ar/sets/editor/). يتيح محرّر الكتل الموحّد تعديل التخطيط والنص معًا. يفتح `<sf-editor>` مستندات المحرّر السابق (Composition Document بملف التعريف `structured-content`) مباشرة، لذا يكفي تغيير الوسم:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // مستند structured-content نفسه
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

كما في السابق، يتولّى التطبيق حفظ المستند. يرسل العنصر حدث `change` بعد كل تعديل، ويرفق به المستند المحدّث.

يبقى `<sf-editor-content>` متاحًا حتى 2027-03-01 في حزمة `pro` وحدها للمشاريع التي ثبّتت إصدارها (راجع [Pro](/ar/pro/)). لا يحمّل هذا الموقع حزمة `pro`، لذلك لا تعرض هذه الصفحة مثالًا حيًا.

## انظر أيضًا

- [محرّر الصفحة](/ar/sets/editor/editor/) للاطلاع على مثال ومرجع `<sf-editor>`.
- [الكتل المخصّصة](/ar/sets/editor/blocks/) لإضافة كتل التطبيق المضيف إلى فهرس المحرّر.
