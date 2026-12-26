// 「記憶」は設定値をプリファレンス（SF.Preferences key sf-settings/docs-example）として保持します。「再描画」は、宣言された値を持つ新しい要素を旧要素の場所に配置し、保持された値を表示します。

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
  // sf-button は data-* を内部のボタンに渡します。押下は委任によって読み取られます。
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('新しい要素, values', fresh.values);
  });
};

initialize();
