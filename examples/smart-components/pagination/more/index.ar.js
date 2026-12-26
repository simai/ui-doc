// تضيف كل ضغطة جزءًا ؛ تقوم الصفحة بتحميلها ويقوم العنصر بحساب الأجزاء.
document.querySelectorAll('[data-pagination-more-demo]').forEach((pagination) => {
  pagination.addEventListener('sf-pagination-load-more', () => {
    pagination.setAttribute('show-more-busy', '');
    setTimeout(() => pagination.removeAttribute('show-more-busy'), 600);
  });
});
