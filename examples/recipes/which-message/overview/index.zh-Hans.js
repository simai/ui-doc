(async () => {
  // 隐藏的部分在显示时加载，显示后再传入数据。
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: '磁盘已使用 98%，网站即将无法保存文件和数据库。', source: '服务器', action: {label: '释放空间', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'shop.example 的备份已就绪', supporting: '服务器 · 03:10'},
        {id: 'n2', icon: 'person_add', text: '林安已成为编辑', supporting: '用户 · 10:42'},
        {id: 'n3', icon: 'warning', text: 'demo.example 的证书将在 6 天后到期', supporting: '网站 · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: '新订单 48215，金额为 12,400 元', supporting: '商店 · 12:30'},
      ];
    },
  };
  // sf-button 会将 data 属性传给内部按钮，从该按钮读取显示位置。
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: '记录已保存', text: '“秋季促销”已发布到网站。', action: {label: '撤销', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: '未保存：网络连接中断', text: '更改仍保留在表单中。', duration: 0, action: {label: '重试', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
