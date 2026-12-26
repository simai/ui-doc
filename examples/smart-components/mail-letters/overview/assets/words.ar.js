(() => {
  const messages = {
    "sf-mail-letters": {
      "actions-label": "إجراءات الرسالة: {title}",
      "actionsLabel": "إجراءات الرسالة: {title}",
      "copy-text": "نسخ",
      "copyText": "نسخ",
      "create-text": "رسالة جديدة",
      "createText": "رسالة جديدة",
      "current-text": "مفتوحة الآن",
      "currentText": "مفتوحة الآن",
      "delete-text": "حذف",
      "deleteText": "حذف",
      "empty-heading": "لا توجد رسائل بعد",
      "emptyHeading": "لا توجد رسائل بعد",
      "empty-text": "أنشئ رسالة أو افتح مشروعًا من ملف.",
      "emptyText": "أنشئ رسالة أو افتح مشروعًا من ملف.",
      "nothing-found-heading": "لا توجد نتائج",
      "nothingFoundHeading": "لا توجد نتائج",
      "nothing-found-text": "لا توجد رسائل بهذا العنوان.",
      "nothingFoundText": "لا توجد رسائل بهذا العنوان.",
      "open-text": "فتح",
      "openText": "فتح",
      "order-changed-text": "الأحدث تعديلًا",
      "orderChangedText": "الأحدث تعديلًا",
      "order-label": "الترتيب",
      "orderLabel": "الترتيب",
      "order-title-text": "حسب العنوان",
      "orderTitleText": "حسب العنوان",
      "rename-text": "إعادة تسمية",
      "renameText": "إعادة تسمية",
      "search-label": "بحث بالعنوان",
      "searchLabel": "بحث بالعنوان",
      "blocks-text": {
        "zero": "لا توجد كتل",
        "one": "كتلة واحدة",
        "two": "كتلتان",
        "few": "{n} كتل",
        "many": "{n} كتلة",
        "other": "{n} كتلة"
      }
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
    },
    "sf-menu-context": {
      "close": "إغلاق",
      "back": "رجوع",
      "on": "مفعّل",
      "off": "غير مفعّل",
      "selected": "عدد العناصر المحدّدة: {count}"
    }
  };
  const register = () => SF.language.registerAll("ar", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
