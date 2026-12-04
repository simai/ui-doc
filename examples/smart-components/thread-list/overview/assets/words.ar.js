// نصوص قائمة المحادثات وأدواتها بالعربية.
(() => {
  const messages = {
    "sf-chat-threads": {
      "activity-done": "مكتمل",
      "activity-failed": "تعذّر التنفيذ",
      "activity-running": "قيد التنفيذ",
      "activity-stopped": "متوقّف",
      "activity-waiting": "بانتظار ردّك",
      "archive-empty-text": "أرشيف المحادثات فارغ.",
      "archive-text": "أرشفة",
      "archive-view": "الأرشيف",
      "back-text": "العودة إلى المحادثات",
      "create-text": "محادثة جديدة",
      "empty-text": "لم تبدأ أي محادثة بعد",
      "label": "المحادثات",
      "unarchive-text": "استعادة من الأرشيف"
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
      "untitled-text": "بلا عنوان",
      "pinned": "المثبّتة",
      "today": "اليوم",
      "yesterday": "أمس",
      "earlier": "سابقًا"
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
    "sf-dropdown": {
      "inherited": "موروث",
      "reset": "استعادة القيمة الموروثة",
      "described": "القيمة الموروثة: {value}",
      "search": "بحث",
      "empty": "لا يوجد اختيار",
      "value-missing": "اختر خيارًا",
      "help": "مزيد من المعلومات: {label}",
      "nothing-found": "لا توجد نتائج"
    }
  };
  const register = () => SF.language.registerAll('ar', messages);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
