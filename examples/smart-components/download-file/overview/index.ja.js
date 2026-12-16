// 最初の2件はリンク先からダウンロードします。3件目はボタンを押したときに生成し、サイズとURLを設定して準備完了を通知します。
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = '日付;書類;金額（円）\n2026/11/01;請求書1042;440000\n2026/11/05;支払い;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // アプリケーションは自身が構築した要素のサイズを認識しています。ファイルサイズを設定した場合、要素はそのアドレスを問い合わせません。
      act.setAttribute('file-size', `${file.size} バイト`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
