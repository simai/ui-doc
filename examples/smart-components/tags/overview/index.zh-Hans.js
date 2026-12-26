document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'zh-Hans', {
    "remove": "移除",
    "remove-named": "移除{label}",
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除"
  });
});

// 点击关闭按钮只会发出 close。由页面移除标签，并将焦点移到相邻标签，避免焦点跳回页面顶部。
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // 优先聚焦下一个带按钮的标签，否则聚焦上一个；静态标签无法获得焦点。
    const tags = [...values.querySelectorAll('sf-tag')];
    const index = tags.indexOf(tag);
    const target = [...tags.slice(index + 1), ...tags.slice(0, index).reverse()]
      .map((item) => item.querySelector('button'))
      .find(Boolean);
    tag.remove();
    target?.focus();
  });
};

initializeTagRemoval();
