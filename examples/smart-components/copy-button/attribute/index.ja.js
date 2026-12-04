// データ属性を使用することで、非 sf-button-copy のボタンが属性経由で複製されます。`data-sf-copy` にはテキストを、`data-sf-copy-target` には複製する要素を指定します。フィードバックは同じです。ボタンは、`sf:copy-success` または `sf:copy-error` の結果を表示します（例：テキスト、方法）。
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
