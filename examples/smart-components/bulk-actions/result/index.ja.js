const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-run');

  bar.addEventListener('sf-bulk-actions-action', async (event) => {
    const {id, count} = event.detail;
    // 短い処理を実行し、バーで進捗を示します。
    for (let done = 1; done <= count; done += 1) {
      bar.progress({done, total: count});
      await wait(150);
    }
    // 失敗した項目は選択したままにし、バーに「詳細」と「再試行」を表示します。
    bar.result({id, ok: count - 2, failed: [
      {id: 'p3', text: '在庫', reason: 'メインページが存在しません'},
      {id: 'p5', text: 'ブログ', reason: 'このセクションへのアクセス権限がありません。'},
    ]});
    bar.count = 2;
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // この例では行を選択したままにします
  });
};

start();
