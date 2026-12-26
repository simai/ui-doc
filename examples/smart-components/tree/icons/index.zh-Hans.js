// 图标依次根据 icon、kind、文件扩展名以及文件夹或文件的默认类型决定。
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: '文档', open: true, children: [
        {label: '合同.pdf'},
        {label: '预算.xlsx'},
        {label: '首页', kind: 'page'},
      ]},
      {label: '媒体', open: true, children: [
        {label: '封面.png'},
        {label: '视频.mp4'},
      ]},
      {label: '模板', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
