// chunk() で出力を追記します。出力ペインは最新の行までスクロールします。ダウンロードイベントをキャンセルすると、ページ独自のファイルを提供できます。
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `${count * 40} 件のファイルを圧縮しました。\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
