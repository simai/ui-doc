// 二色を並べて「選択した色」と「継承した色」の違いを示します。一つ目は値を持ち、二つ目は値が空のまま、実際に適用される色を表示します。
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // 空の値に戻すと継承色が適用されます。同じ色を明示的に設定した場合と違い、テーマの変更にも追随します。
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: 継承されます`;
    });
  }
};

initializeColourExample();
