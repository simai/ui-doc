// ファイルを削除する前に行内で確認します。ごみ箱を押すと質問に切り替わります。「削除」でサーバー処理を待ち、結果を表示して行を取り除きます。「キャンセル」は元の行を戻し、「ファイルを復元」は例を初期化します。
const initialize = () => {
  const body = document.querySelector('#confirm-files');
  const reset = document.querySelector('#confirm-files-reset');
  const prompt = document.querySelector('#confirm-files-prompt');
  if (!body || !prompt || body.dataset.exampleReady === 'true') return;
  body.dataset.exampleReady = 'true';
  const rows = body.innerHTML;

  const ask = (row) => {
    const saved = row.innerHTML;
    const cell = document.createElement('td');
    cell.colSpan = 3;
    const confirm = prompt.content.firstElementChild.cloneNode(true);
    confirm.setAttribute('question', `ファイルを削除します «${row.dataset.name}»? 全員の画面から削除されます.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    cell.append(confirm);
    row.replaceChildren(cell);
    confirm.addEventListener('sf-confirm-answer', (event) => {
      docara.example.log('sf-confirm-answer', event.detail);
      if (!event.detail.accepted) {
        confirm.state = 'declined';
        setTimeout(() => {
          row.innerHTML = saved;
          row.querySelector('sf-button-icon')?.focus();
        }, 1200);
        return;
      }
      // 質問は、ページ側でファイルの削除が終わるのを待ちます。
      setTimeout(() => {
        confirm.state = 'accepted';
        docara.example.log('state', 'accepted');
        setTimeout(() => row.remove(), 1500);
      }, 1200);
    });
  };

  body.addEventListener('click', (event) => {
    const bin = event.target.closest('sf-button-icon');
    const row = bin?.closest('tr[data-file]');
    if (row) ask(row);
  });
  reset?.addEventListener('click', () => {
    body.innerHTML = rows;
    docara.example.log('example', 'files restored');
  });
};

initialize();
