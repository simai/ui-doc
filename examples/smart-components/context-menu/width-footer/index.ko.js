// 사이트 메뉴는 버튼과 너비가 같고 필터에는 하단 영역이 있습니다.
document.querySelectorAll('[data-context-menu-demo="width-footer"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const site = demo.querySelector('[data-menu="site"]');
  site.entries = [
    {id: 'shop', text: '온라인 상점', caption: 'shop.example', current: true},
    {id: 'blog', text: '회사 블로그, 긴 이름의 섹션', caption: 'blog.example'},
    {id: 'all', text: '모든 웹사이트', icon: 'apps'},
  ];
  demo.querySelectorAll('[data-menu-anchor]').forEach((anchor) => {
    const menu = demo.querySelector(`[data-menu="${anchor.dataset.menuAnchor}"]`);
    anchor.addEventListener('click', () => menu.toggleFor({anchor}));
    menu.querySelectorAll('[data-menu-close]').forEach((button) => button.addEventListener('click', () => menu.close()));
  });
});
