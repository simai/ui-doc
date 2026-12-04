---
title: "تحرير النصّ في موضعه"
description: "تحرير العناوين والفقرات مباشرة على الصفحة."
---

# تحرير النصّ في موضعه

يمكن للمؤلفين تحرير العناوين والفقرات في مكانها. يستخدم المحرر المضمن نفس [نموذج نص منظم](/ar/guide/layouts/content-and-data/structured-text/) مثل المستند. يعيد **مجموعة `content` array** التي يمكن للتطبيق كتابتها مباشرة إلى العقدة.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // application model
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'فقرة'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

لتحميل المحرر:

- تضمين `<sf-editor-inline>` على صفحة المحرر. يستخدم Loader هذه العلامة لتحميل رمز التحرير.
- انتظر المكوّن قبل الاتصال بـ `startInlineEdit`. الاتصال به قبل تحميله يلقي `inline_editor_not_loaded`.

يدعم المحرر هذه الإجراءات:

- اضغط على Ctrl — B أو Ctrl — I أو Ctrl — E للرمز الغامق أو المائل أو الكود. اضغط على Ctrl — K لإضافة رابط مع التحقق من صحة URL. على macOS استخدم Cmd بدلاً من Ctrl.
- كل [مكوّن مضمن](/ar/guide/layouts/content-and-data/structured-text/#مكوّنات-مضمنة) (`badge` أو `kbd` أو `icon` أو `button`) يحتل موضع مؤشر واحد. مفاتيح الأسهم خطوة فوقه، Backspace وحذف إزالته كوحدة، ونسخ ولصق الحفاظ عليه.
- يقوم المحرر بإرجاع الإدخالات غير المعروفة دون تغيير.
- التعديلات المضمنة لها تاريخ التراجع الخاص بها.
- اضغط Enter أو انقل التركيز بعيدًا للحفظ. اضغط Escape لإلغاء الترميز الأصلي واستعادة الترميز الأصلي.
- عند اللصق من Word أو صفحة ويب، يحتفظ المحرر بالتنسيق المدعوم والروابط الآمنة فقط.

بعد الحفظ أو الإلغاء، تعود اللوحة إلى HTML التي يقدمها التطبيق.
