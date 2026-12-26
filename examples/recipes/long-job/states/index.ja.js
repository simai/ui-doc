(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: '基地の充電', state: 'waiting'},
    {id: 'pack', title: 'ファイルパッケージ', state: 'waiting'},
    {id: 'send', title: '倉庫への送信', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: '追加', value: 9227},
    {id: 'updated', label: '更新されました', value: 2755},
    {id: 'errors', label: '{n} ミス|{n} ミス|{n} ミス', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: '行 218', key: 'TV-55-QL', text: '価格なし'},
    {where: '行 1 042', key: 'HD-200', text: '記事が繰り返される'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'サイトのアドレス', state: 'done', duration: 1200},
    {id: 'files', title: 'サイトファイル', state: 'failed', text: 'ディスクにスペースが足りない。'},
    {id: 'ssl', title: '証明書', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: '基地の充電', state: 'done', duration: 8200},
    {id: 'pack', title: 'ファイルパッケージ', state: 'done', duration: 61000},
    {id: 'send', title: '倉庫への送信', state: 'done', duration: 12400},
  ];
})();
