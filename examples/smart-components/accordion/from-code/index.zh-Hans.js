document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-accordion').then(() => {
  SF.language.register('sf-accordion', 'zh-Hans', {
    "expandAll": "展开全部",
    "collapseAll": "收起全部"
  });
});

// 在真实页面中，可用 history.replaceState(null, '', '#'+id) 更新当前分节的地址。在示例中仅显示地址。
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `分节地址：#${id} (${source})`;
};

const initialize = async () => {
  await customElements.whenDefined('sf-accordion');
  const faq = document.querySelector('#accordion-from-code');
  if (!faq || faq.dataset.exampleReady === 'true') return;
  faq.dataset.exampleReady = 'true';

  faq.addEventListener('sf-accordion-toggle', (event) => {
    if (event.detail.open) showAddress(event.detail.id, event.detail.source);
  });
  document.querySelector('#accordion-open-price').addEventListener('click', () => faq.open('price'));
  document.querySelector('#accordion-toggle-stock').addEventListener('click', () => faq.toggle('stock'));
};

initialize();
