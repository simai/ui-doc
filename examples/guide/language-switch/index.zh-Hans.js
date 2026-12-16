const initializeLanguageSwitch = async () => {
  const root = document.querySelector('[data-language-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await Promise.all(['sf-pagination', 'sf-tag'].map(tag => customElements.whenDefined(tag)));
  root.dataset.exampleReady = 'true';

  // 页面可以覆盖特定词条；简体中文沿用框架自带的词典。
  SF.language.register('sf-pagination', 'ar', {'pages-label': 'الصفحات:'});
  const pageLabels = {'zh-Hans': '订单分页', en: 'Order pages', ar: 'صفحات الطلبات'};
  const pagination = root.querySelector('sf-pagination');
  const tag = root.querySelector('sf-tag');
  const result = root.querySelector('[data-language-result]');
  const report = () => {
    const label = tag.querySelector('button[aria-label]')?.getAttribute('aria-label');
    result.textContent = `当前语言：${root.lang}；移除标签按钮的名称：“${tag.isConnected && label ? label : '—'}”`;
  };
  new MutationObserver(report).observe(tag, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label'],
  });

  const switchLanguage = (code, direction) => {
    SF.language.use(code);
    // 页面的属性优先于词典，因此切换语言时也要更新分页区域的名称。
    pagination.setAttribute('aria-label', pageLabels[code]);
    document.documentElement.lang = root.lang = code;
    document.documentElement.dir = root.dir = direction;
    root.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === code));
    });
    requestAnimationFrame(report);
  };
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-language]');
    if (button) switchLanguage(button.dataset.language, button.dataset.direction);
  });
  tag.addEventListener('sf-tag-close', () => {
    tag.remove();
    report();
  });
  switchLanguage('zh-Hans', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
