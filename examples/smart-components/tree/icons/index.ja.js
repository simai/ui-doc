// タイプアイコンは、iconから始めて、kind、その後に名前の拡張子、そしてフォルダまたはファイルの順で決定されます。
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'ドキュメント', open: true, children: [
        {label: '契約.pdf'},
        {label: '見積もり.xlsx'},
        {label: 'ホーム', kind: 'page'},
      ]},
      {label: 'メディア', open: true, children: [
        {label: 'カバー.png'},
        {label: '動画.mp4'},
      ]},
      {label: 'テンプレート', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
