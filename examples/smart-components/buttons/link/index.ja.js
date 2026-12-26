// href があるとボタンは <a> を描画します。この例はフレームから移動せず、各リンクの移動先を表示します。ftp: を指定したものは <button> のままです。
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', 'リンクではありません：スケマ ftp: 適切ではありません');
    }
  });
};

initialize();
