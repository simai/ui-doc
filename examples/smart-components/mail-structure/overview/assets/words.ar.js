// نصوص بنية الرسالة وأدواتها بالعربية.
(() => {
  const messages = {
    "sf-mail-structure": {
      "actions-label": "إجراءات الكتلة: {title}",
      "actionsLabel": "إجراءات الكتلة: {title}",
      "add-text": "إضافة كتلة",
      "addText": "إضافة كتلة",
      "delete-text": "حذف",
      "deleteText": "حذف",
      "down-text": "نقل إلى أسفل",
      "downText": "نقل إلى أسفل",
      "duplicate-text": "تكرار",
      "duplicateText": "تكرار",
      "empty-heading": "أضف الكتلة الأولى",
      "emptyHeading": "أضف الكتلة الأولى",
      "empty-text": "تحتوي المكتبة على العناوين والنصوص والأزرار والمنتجات وغيرها.",
      "emptyText": "تحتوي المكتبة على العناوين والنصوص والأزرار والمنتجات وغيرها.",
      "list-label": "الرسالة",
      "listLabel": "الرسالة",
      "pinned-text": "الترويسة والتذييل مثبتان. يمكنك تغيير شكلهما.",
      "pinnedText": "الترويسة والتذييل مثبتان. يمكنك تغيير شكلهما.",
      "replace-text": "تغيير الشكل…",
      "replaceText": "تغيير الشكل…",
      "settings-text": "إعدادات الرسالة",
      "settingsText": "إعدادات الرسالة",
      "up-text": "نقل إلى أعلى",
      "upText": "نقل إلى أعلى"
    },
    "sf-list": {
      "actions-label": "إجراءات: {text}",
      "count-label": {
        "zero": "عدد العناصر غير المقروءة: {n}",
        "one": "عدد العناصر غير المقروءة: {n}",
        "two": "عدد العناصر غير المقروءة: {n}",
        "few": "عدد العناصر غير المقروءة: {n}",
        "many": "عدد العناصر غير المقروءة: {n}",
        "other": "عدد العناصر غير المقروءة: {n}"
      },
      "empty-text": "لا يوجد شيء حتى الآن",
      "files-drop-text": "أفلِت للرفع إلى «{target}»",
      "label": "قائمة",
      "loading-more-text": "جارٍ التحميل…",
      "loading-text": "جارٍ تحميل القائمة",
      "more-text": "عرض المزيد",
      "pick-label": "اختيار {text}",
      "pinned-text": "مثبّت",
      "rename-label": "الاسم الجديد",
      "rename-text": "إعادة تسمية",
      "undated-text": "بلا تاريخ",
      "ungrouped-text": "أخرى",
      "unread-text": "غير مقروء",
      "untitled-text": "بلا عنوان"
    },
    "sf-empty-state": {
      "create": "إنشاء",
      "error-text": "إعادة المحاولة",
      "error-title": "تعذّر التحميل",
      "first-use-text": "أنشئ السجلّ الأول ليظهر هنا",
      "first-use-title": "لا يوجد شيء حتى الآن",
      "no-access-text": "اطلب صلاحية الوصول من المسؤول",
      "no-access-title": "لا توجد صلاحية وصول",
      "no-data-text": "ستظهر هنا عند إضافتها",
      "no-data-title": "لا توجد سجلات بعد",
      "nothing-found-text": "جرّب نص بحث أو عوامل تصفية أخرى",
      "nothing-found-title": "لا توجد نتائج",
      "offline-text": "تحقّق من اتصالك. سنعيد المحاولة عند استعادته.",
      "offline-title": "لا يوجد اتصال",
      "processing-share": "اكتمل",
      "processing-text": "قد يستغرق ذلك بضع دقائق. ستظهر النتيجة هنا ويمكنك إغلاق الصفحة.",
      "processing-title": "جارٍ التجهيز",
      "retry": "إعادة المحاولة"
    }
  };
  const register = () => SF.language.registerAll('ar', messages);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
