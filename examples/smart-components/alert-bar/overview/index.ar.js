// لا يخزن الشريط أي شيء: تسمع الصفحة ما فعله الشخص وتحتفظ به. يعرض المثال log أسفل الإطار كل حدث ؛ الصفحة هنا تلغي الرابط فقط ، وبالتالي يبقى المثال على الصفحة.
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
