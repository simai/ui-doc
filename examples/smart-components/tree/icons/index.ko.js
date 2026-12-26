// 유형 아이콘은 icon, kind, 파일 확장자, 폴더 또는 파일 순으로 결정합니다.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: '문서', open: true, children: [
        {label: '계약서.pdf'},
        {label: '견적서.xlsx'},
        {label: '홈', kind: 'page'},
      ]},
      {label: '미디어', open: true, children: [
        {label: '표지.png'},
        {label: '영상.mp4'},
      ]},
      {label: '템플릿', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
