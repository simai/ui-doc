(() => {
  const messages = {
    "sf-mail-library": {
      "add-text": "إضافة",
      "addText": "إضافة",
      "all-text": "الكل",
      "allText": "الكل",
      "category-label": "الفئة",
      "categoryLabel": "الفئة",
      "change-variant-text": "تغيير التنويعة:",
      "changeVariantText": "تغيير التنويعة:",
      "current-text": "مستخدمة في الرسالة",
      "currentText": "مستخدمة في الرسالة",
      "nothing-found-heading": "لا توجد نتائج",
      "nothingFoundHeading": "لا توجد نتائج",
      "nothing-found-text": "جرّب كلمة أخرى. يشمل البحث اسم الكتلة والغرض منها.",
      "nothingFoundText": "جرّب كلمة أخرى. يشمل البحث اسم الكتلة والغرض منها.",
      "search-label": "ابحث عن كتلة",
      "searchLabel": "ابحث عن كتلة"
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
  const register = () => SF.language.registerAll("ar", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
