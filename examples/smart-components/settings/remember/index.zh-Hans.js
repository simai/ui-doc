// remember 通过 SF.Preferences 的 sf-settings/docs-example 键保存设置。“重新绘制”使用声明的初始值创建新元素，新元素随后显示已保存的值。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const place = document.querySelector('#settings-remember-place');
  const template = document.querySelector('#settings-remember-template');
  const stamp = async () => {
    place.replaceChildren(template.content.cloneNode(true));
    const fresh = place.querySelector('sf-settings');
    await fresh.whenRendered?.();
    return fresh;
  };
  await stamp();
  // sf-button 将 data-* 传给内部按钮，通过事件委托处理点击。
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('新元素，values', fresh.values);
  });
};

initialize();
