(() => {
  const messages = {
    "sf-chat-interlocutor": {
      "assistant-text": "المساعد",
      "button-label": "المساعد: {title}",
      "change-text": "يؤدي تغيير المساعد إلى بدء محادثة جديدة.",
      "group-knowledge-text": "مساعدو قواعد المعرفة",
      "group-own-text": "المساعدون الشخصيون",
      "menu-label": "اختيار المساعد",
      "search-empty-text": "لا توجد نتائج",
      "search-placeholder": "ابحث عن مساعد"
    },
    "sf-menu-context": {
      "close": "إغلاق",
      "back": "رجوع",
      "on": "مفعّل",
      "off": "غير مفعّل",
      "selected": "عدد العناصر المحدّدة: {count}"
    },
    "sf-dropdown": {
      "inherited": "موروث",
      "reset": "استعادة القيمة الموروثة",
      "described": "القيمة الموروثة: {value}",
      "search": "بحث",
      "empty": "لم يُحدَّد",
      "value-missing": "اختر أحد الخيارات",
      "help": "معرفة المزيد: {label}",
      "nothing-found": "لا توجد نتائج"
    }
  };
  const register = () => SF.language.registerAll("ar", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
