// البطاقات تؤدي إلى صفحات مستندات حقيقية؛ في المثال الصحافة يبقى هنا. يتم إلغاء الطلب، كصفحة مع جهاز التوجيه الخاص به يلغي ذلك.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
