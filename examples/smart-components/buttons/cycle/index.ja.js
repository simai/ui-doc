// ボタンを押すたびに次の値へ切り替え、change で新しい値を通知します。速度ボタンにはアイコンの隣に値を表示し、並べ替えボタンは値ごとにアイコンを切り替えます。
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
