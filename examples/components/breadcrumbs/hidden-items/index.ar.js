const result = document.querySelector('#breadcrumbs-hidden');

// تكشف علامة الحذف أسماء المستويات المخفية، ثم يُفتح المسار.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `المستويات المخفية: ${hidden.join(', ')}`;
});
