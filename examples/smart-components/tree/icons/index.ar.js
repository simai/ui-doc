// يأتي رمز النوع من الأيقونة ، ثم اكتب ، ثم امتداد name ، ثم المجلد أو الملف.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'المستندات', open: true, children: [
        {label: 'العقد.pdf'},
        {label: 'تقديرات.xlsx'},
        {label: 'الرئيسية', kind: 'page'},
      ]},
      {label: 'وسائط الإعلام', open: true, children: [
        {label: 'الغلاف.png'},
        {label: 'فيديو.mp4'},
      ]},
      {label: 'قوالب قوالب', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
