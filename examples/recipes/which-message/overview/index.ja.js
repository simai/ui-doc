(async () => {
  // 表示されたときに、隠された要素が読み込まれる：それらのデータは、表示後に与えられる。
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'ディスクが満たされている 98 %: サイトはファイルやベースを保存するのをやめる.', source: 'サーバー', action: {label: '場所を解放', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: '備品コピー shop.example.ru 準備ができています', supporting: 'サーバー · 03:10'},
        {id: 'n2', icon: 'person_add', text: '安娜・コトーヴァが編集者に追加されました', supporting: 'ユーザー · 10:42'},
        {id: 'n3', icon: 'warning', text: '証明書 demo.example.ru 経由で終了 6 日々', supporting: 'サイト · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: '新しい注文 № 48 215 背景 12 400 円', supporting: 'ショップ · 12:30'},
      ];
    },
  };
  // sf-button は、自身のボタンに data 属性をコピーします。データはボタンから読み取ります。
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: '記録保存', text: '「秋の売り上げ」サイトに掲載.', action: {label: 'キャンセルする', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: '保存されていない: 接続なし', text: '変更は形に残る。.', duration: 0, action: {label: '再試行', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
